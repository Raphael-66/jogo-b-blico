/* Juízes capítulo por capítulo, lote 3: Jz 11:29 – 16:31. */
window.CAPS = window.CAPS || [];
(function(){
const JEF = {id:'jefte', nm:'Jefté', r:'laA'}, FILHA = {id:'filhajefte', nm:'Filha de Jefté', k:'woman', r:'laE'};
const SAN = {id:'sansao', nm:'Sansão', r:'laA'}, MANOA = {id:'manoa', nm:'Manoá', k:'old', r:'laD'}, MAE = {id:'maesansao', nm:'Mulher de Manoá', k:'woman', r:'laC'};
const DAL = {id:'dalila', nm:'Dalila', k:'woman', r:'laE'};
const POVO = [{id:'povo',nm:'Israelita',r:'laC',x:120},{id:'povo',nm:'Israelita',r:'laA',x:200},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}];
const FIL = [{id:'filisteu',nm:'Filisteu',r:'laD',x:240},{id:'filisteu',nm:'Filisteu',r:'laB',x:300}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Jz 11:29-40 ===================== */
CAPS.push({...ERA, id:'jz-13', title:'Juízes 11:29-40: o voto de Jefté e a sua filha', ref:'Jz 11:29-40',
 scenes:[
  {place:'O voto', ref:'Jz 11:29-33', bg:'mispe', cue:'sonho', flags:{gente:[{...JEF, x:200}]},
   hot:[{n:'voto',x:300,y:240,label:'Aquilo que me sair ao encontro'}], beats:[
    {nar:'Então, o Espírito do Senhor veio sobre Jefté. E Jefté votou um voto ao Senhor:', ref:'Jz 11:29-30'},
    {who:'Jefté', t:'Se totalmente deres os filhos de Amom na minha mão, aquilo que, saindo da porta de minha casa, me sair ao encontro, voltando eu em paz, isso será do Senhor, e o oferecerei em holocausto.', ref:'Jz 11:30-31'},
    {game:'lacuna', w:'holocausto', ops:['tributo','banquete']},
    {nar:'E o Senhor os deu na sua mão; e os feriu com grande mortandade, e os filhos de Amom foram subjugados.', ref:'Jz 11:32-33'},
    {game:'texto', q:'O Espírito já tinha vindo sobre Jefté. Por que o voto?', ops:['O texto não diz que Deus pediu; foi iniciativa precipitada de Jefté','Deus exigiu o voto','Era costume obrigatório da lei'], ref:'Jz 11:29-31', tip:'A vitória já era de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A filha à porta', ref:'Jz 11:34-36', bg:'tendas', cue:'luto', flags:{gente:[{...JEF, x:150},{...FILHA, x:230}]},
   hot:[{n:'filha',x:300,y:240,label:'Era ela a única'}], beats:[
    {nar:'Vindo, pois, Jefté a Mispa, à sua casa, eis que a sua filha lhe saiu ao encontro com adufes e com danças; e era ela só, a única; não tinha ele outro filho nem filha.', ref:'Jz 11:34'},
    {who:'Jefté', t:'Ah! filha minha, muito me abateste! Porque eu abri a minha boca ao Senhor e não tornarei atrás.', ref:'Jz 11:35'},
    {game:'lacuna', w:'boca', ops:['casa','mão']},
    {who:'A filha de Jefté', t:'Pai meu, abriste tu a tua boca ao Senhor, faze de mim como saiu da tua boca, pois o Senhor te vingou dos teus inimigos.', ref:'Jz 11:36'},
    {game:'texto', q:'Como a filha respondeu?', ops:['Aceitou que o pai cumprisse a palavra dada ao Senhor','Fugiu de casa','Culpou o pai'], ref:'Jz 11:36', tip:'Ela pôs a honra do Senhor acima de si.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Pelos montes', ref:'Jz 11:37-40', bg:'mispe', cue:'luto', flags:{gente:[{...FILHA, x:160},{id:'amiga',nm:'Companheira',k:'woman',r:'laC',x:230}]},
   hot:[{n:'virgindade',x:300,y:240,label:'De ano em ano'}], beats:[
    {who:'A filha de Jefté', t:'Deixa-me por dois meses, que vá, e desça pelos montes, e chore a minha virgindade, eu e as minhas companheiras.', ref:'Jz 11:37'},
    {game:'lacuna', w:'virgindade', ops:['casa','infância']},
    {nar:'E sucedeu que, ao fim de dois meses, tornou ela para seu pai, o qual cumpriu nela o seu voto que tinha votado; e ela não conheceu varão. De ano em ano, as filhas de Israel iam lamentar a filha de Jefté quatro dias.', ref:'Jz 11:39-40'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O Espírito vem sobre Jefté','Jefté faz o voto','O Senhor entrega Amom','A filha sai com adufes','Dois meses pelos montes','As filhas de Israel lamentam todo ano'], ref:'Jz 11:29-40', done:'Uma vitória dada por Deus terminou em luto por causa de uma palavra precipitada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eu abri a minha boca ao Senhor e não tornarei atrás', ref:'Jz 11:35'}
  ]}
 ],
 notes:{
  voto:{tipo:'teo', t:'Aquilo que me sair ao encontro', p:['O Espírito do Senhor já estava sobre Jefté antes do voto (Jz 11:29). Deus não pediu promessa nenhuma: o voto foi iniciativa dele, talvez herança da mentalidade cananeia de "negociar" com a divindade.','Henry nota que pode haver restos de desconfiança e dúvida mesmo no coração de crentes verdadeiros e grandes. A vitória veio do Senhor, não do voto (Jz 11:32).'], src:'Lv 27:1-8; Dt 23:21-23; Jz 11:29-33; Ec 5:2-5; Matthew Henry, Comentário sobre Juízes 11.'},
  filha:{tipo:'teo', t:'Era ela a única', p:['As mulheres saíam com adufes e danças para receber os vitoriosos (Êx 15:20; 1Sm 18:6). A filha única de Jefté fez o que era costume, e o pai se desesperou (Jz 11:34-35).','Ela respondeu com uma fé admirável: o Senhor te vingou; faze de mim como prometeste (Jz 11:36). A Escritura guarda a dignidade dela, não o nome.'], src:'Êx 15:20; Jz 11:34-36; 1Sm 18:6.'},
  virgindade:{tipo:'hist', t:'De ano em ano', p:['Há duas leituras antigas. Uma entende que Jefté a sacrificou de fato, contra a lei de Deus, que proíbe sacrifício humano (Lv 18:21; Dt 12:31). Outra entende que ele a consagrou ao Senhor para servir sem casar, já que o texto insiste em "chore a minha virgindade" e "não conheceu varão" (Jz 11:37-39).','Seja qual for a leitura, o texto não aprova o voto. A lei permitia resgatar votos (Lv 27:1-8). Henry aconselha muito cuidado ao fazer votos, para não nos enredarmos. Hebreus lembra a fé de Jefté, não o seu voto (Hb 11:32).'], src:'Lv 18:21; 27:1-8; Dt 12:31; Jz 11:37-40; Hb 11:32; Matthew Henry, Comentário sobre Juízes 11.'}
 },
 endTitle:'Uma palavra precipitada', endText:'O Espírito do Senhor veio sobre Jefté, e mesmo assim ele fez um voto: se Deus lhe desse a vitória, ofereceria o que primeiro saísse da sua casa. O Senhor entregou Amom. Ao voltar a Mispa, quem saiu dançando foi a filha única. Jefté se desesperou, e ela disse: faze de mim como prometeste ao Senhor. Ela chorou dois meses pelos montes, o pai cumpriu o voto, e ela não conheceu varão. Todo ano as filhas de Israel a lamentavam.',
 events:[['O Espírito vem sobre Jefté','Jz 11:29'],['O voto','Jz 11:30'],['Amom subjugado','Jz 11:33'],['A filha sai com adufes','Jz 11:34'],['Não tornarei atrás','Jz 11:35'],['Lamentada de ano em ano','Jz 11:40']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Seja, porém, o vosso falar: Sim, sim; não, não.','Mt 5:37'],['E que diremos mais? Faltar-me-ia o tempo contando de Gideão, e de Baraque, e de Sansão, e de Jefté.','Hb 11:32'],['Sabendo que não foi com coisas corruptíveis... que fostes resgatados.','1Pe 1:18']]},
 promessa:{t:'A vitória vem do Senhor, não das nossas promessas', ref:'Jz 11:29,32'},
 versiculo:{v:'Eu abri a minha boca ao Senhor e não tornarei atrás', ref:'Jz 11:35'},
 conversa:['O que veio sobre Jefté antes do voto? (Jz 11:29)','Quem saiu ao encontro dele? (Jz 11:34)','O que a filha pediu? (Jz 11:37)'],
 read:'Leiam Juízes 11:29-40 e Eclesiastes 5:2-5. Perguntem: tenho feito promessas a Deus para "comprar" a ajuda dele?',
 estudo:{
  leitura:'Levítico 27:1-8; Deuteronômio 12:31; 23:21-23; Juízes 11:29-40; Eclesiastes 5:2-5; Mateus 5:33-37',
  interpretar:[
   {q:'Deus precisava do voto de Jefté para dar a vitória?',
    ops:['Não: o Espírito já estava sobre ele, e a vitória veio do Senhor','Sim: Deus só ajudou depois de receber a promessa de um sacrifício','Sim: sem o voto, o Espírito teria deixado Jefté sozinho na batalha'],
    com:'O Espírito do Senhor veio sobre Jefté (Jz 11:29), e o Senhor os deu na sua mão (Jz 11:32). O voto foi um acréscimo humano.', refs:'Jz 11:29-32'},
   {q:'O que a lei dizia sobre votos e sobre sacrifício humano?',
    com:'Votos deviam ser cumpridos (Dt 23:21), mas podiam ser resgatados (Lv 27:1-8); e sacrifício humano era abominação (Dt 12:31). Um voto contra a lei de Deus não obriga a pecar.', refs:'Lv 27:1-8; Dt 12:31; 23:21-23'},
   {q:'O que a filha de Jefté nos ensina?',
    ops:['A pôr a honra do Senhor acima de si mesma','A fugir dos deveres quando eles são difíceis','A fazer votos iguais aos que o seu pai fez'],
    com:'Pai meu... faze de mim como saiu da tua boca, pois o Senhor te vingou (Jz 11:36).', refs:'Jz 11:36-37'}
  ],
  comparar:{t:'falar diante de Deus', passagens:[
    {ref:'Jz 11:35', t:'Eu abri a minha boca ao Senhor e não tornarei atrás.'},
    {ref:'Ec 5:2', t:'Não te precipites com a tua boca, nem o teu coração se apresse a pronunciar palavra alguma diante de Deus.'},
    {ref:'Mt 5:37', t:'Seja, porém, o vosso falar: Sim, sim; não, não.'}],
   q:'O que essas passagens mostram?',
   com:'Deus não quer barganha, quer palavra simples e verdadeira.'},
  cristo:'Jefté fez uma promessa precipitada que custou a filha única. Deus, que não precisa de barganha, deu o seu Filho único por vontade própria e por amor (Jo 3:16). Não fomos resgatados com votos nem coisas corruptíveis, mas com o precioso sangue de Cristo (1Pe 1:18-19).',
  aplicar:['Há alguma "barganha" que você tem feito com Deus? Troque-a por confiança.','Antes de prometer algo esta semana, pare e ore.']
 }});

/* ===================== Jz 12:1-7 ===================== */
CAPS.push({...ERA, id:'jz-14', title:'Juízes 12:1-7: Chibolete, Efraim contra Jefté', ref:'Jz 12:1-7',
 scenes:[
  {place:'Por que nos não chamaste?', ref:'Jz 12:1-3', bg:'tendas', cue:'luto', flags:{gente:[{...JEF, x:140},{id:'efraimita',nm:'Efraimita',r:'laD',x:230},{id:'efraimita',nm:'Efraimita',r:'laB',x:290}]},
   hot:[{n:'orgulho',x:300,y:240,label:'Queimaremos a tua casa'}], beats:[
    {who:'Os efraimitas', t:'Por que passaste a combater contra os filhos de Amom e nos não chamaste a ir contigo? Queimaremos a fogo a tua casa contigo.', ref:'Jz 12:1'},
    {game:'lacuna', w:'chamaste', ops:['pagaste','ouviste']},
    {who:'Jefté', t:'Eu e o meu povo tivemos grande contenda com os filhos de Amom; e chamei-vos, e não me livrastes da sua mão. Pus a minha alma nas minhas mãos, e o Senhor mos deu na minha mão.', ref:'Jz 12:2-3'},
    {game:'texto', q:'Compare com Gideão (Jz 8:1-3). O que mudou?', ops:['Gideão respondeu com brandura; agora houve guerra entre irmãos','Efraim estava certo desta vez','Nada mudou'], ref:'Jz 8:1-3; 12:1-4', tip:'A mesma queixa, outro final.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os vaus do Jordão', ref:'Jz 12:4-6', bg:'jordao', cue:'luto', flags:{gente:[{id:'gileadita',nm:'Gileadita',r:'laC',x:150},{id:'efraimita',nm:'Efraimita',r:'laD',x:240}]},
   hot:[{n:'chibolete',x:300,y:240,label:'Sibolete'}], beats:[
    {nar:'Os gileaditas tomaram os vaus do Jordão. Quando algum fugitivo de Efraim dizia: deixai-me passar, perguntavam: és tu efraimita? Dize, pois, Chibolete; porém ele dizia: Sibolete, porque o não podia pronunciar bem.', ref:'Jz 12:5-6'},
    {game:'lacuna', w:'Chibolete', ops:['Siquém','Siló']},
    {nar:'Então, pegavam dele e o degolavam nos vaus do Jordão; e caíram de Efraim, naquele tempo, quarenta e dois mil.', ref:'Jz 12:6'},
    {game:'texto', q:'O que denunciava um efraimita?', ops:['O sotaque ao dizer Chibolete','A roupa','O tamanho da espada'], ref:'Jz 12:6', tip:'Uma única letra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Seis anos', ref:'Jz 12:7', bg:'mispe', cue:'sonho', flags:{gente:POVO},
   hot:[{n:'irmaos',x:300,y:240,label:'Irmãos contra irmãos'}], beats:[
    {nar:'E Jefté julgou a Israel seis anos; e Jefté, o gileadita, morreu e foi sepultado numa das cidades de Gileade.', ref:'Jz 12:7'},
    {game:'lacuna', w:'seis', ops:['quarenta','vinte']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Efraim ameaça queimar a casa de Jefté','Jefté responde que os chamou','Guerra entre Gileade e Efraim','Os gileaditas tomam os vaus','A prova do Chibolete','Jefté julga seis anos'], ref:'Jz 12:1-7', done:'O inimigo de fora foi vencido, e logo os irmãos se mataram entre si. O ciclo descia mais fundo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Pus a minha alma nas minhas mãos, e o Senhor mos deu na minha mão', ref:'Jz 12:3'}
  ]}
 ],
 notes:{
  orgulho:{tipo:'teo', t:'Queimaremos a tua casa', p:['Efraim, tribo grande e orgulhosa, repetiu a queixa que fizera a Gideão: por que não nos chamastes? (Jz 8:1; 12:1). Desta vez veio com ameaça de fogo.','Henry diz que o orgulho estava no fundo da briga, e só dele vem a contenda (Pv 13:10). Jefté afirmou que os tinha chamado e que a vitória era do Senhor (Jz 12:2-3).'], src:'Pv 13:10; Jz 8:1-3; 12:1-3; Matthew Henry, Comentário sobre Juízes 12.'},
  chibolete:{tipo:'hist', t:'Sibolete', p:['"Chibolete" quer dizer espiga ou correnteza. Os efraimitas pronunciavam "s" no lugar de "ch", e o sotaque os denunciava (Jz 12:6).','Quarenta e dois mil efraimitas morreram nos vaus (Jz 12:6). Henry observa que nenhuma contenda é tão amarga quanto a que acontece entre irmãos ou rivais por honra. A palavra virou, em várias línguas, sinônimo de senha que separa grupos.'], src:'Jz 12:4-6; Mt 26:73; Matthew Henry, Comentário sobre Juízes 12.'},
  irmaos:{tipo:'teo', t:'Irmãos contra irmãos', p:['Juízes mostra uma descida: com Gideão, Efraim foi acalmado (Jz 8:3); com Jefté, houve guerra civil (Jz 12:4); no fim do livro, todas as tribos lutarão contra Benjamim (Jz 20).','Jefté julgou só seis anos. Logo depois o livro lista Ibsã, Elom e Abdom (Jz 12:8-15), juízes de paz e família grande, mas sem grande livramento.'], src:'Jz 8:1-3; 12:4-15; 20:12-48; Sl 133:1.'}
 },
 endTitle:'Chibolete', endText:'Depois da vitória sobre Amom, Efraim veio armado contra Jefté: por que não nos chamaste? Queimaremos a tua casa. Jefté respondeu que os chamara e que o Senhor dera a vitória. Houve guerra entre irmãos. Os gileaditas tomaram os vaus do Jordão e mandavam cada fugitivo dizer "Chibolete"; quem dizia "Sibolete" era morto. Caíram quarenta e dois mil. Jefté julgou Israel seis anos.',
 events:[['Por que nos não chamaste?','Jz 12:1'],['Queimaremos a tua casa','Jz 12:1'],['O Senhor mos deu','Jz 12:3'],['Os vaus do Jordão','Jz 12:5'],['Chibolete','Jz 12:6'],['Jefté julga seis anos','Jz 12:7']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Mas, se vos mordeis e devorais uns aos outros, vede não vos consumais também uns aos outros.','Gl 5:15'],['Nada façais por contenda ou por vanglória.','Fp 2:3'],['Bem-aventurados os pacificadores.','Mt 5:9']]},
 promessa:{t:'Deus dá a vitória a quem põe a vida nas mãos dele', ref:'Jz 12:3'},
 versiculo:{v:'Pus a minha alma nas minhas mãos, e o Senhor mos deu na minha mão', ref:'Jz 12:3'},
 conversa:['O que Efraim ameaçou fazer? (Jz 12:1)','Que palavra separava os efraimitas? (Jz 12:6)','Quantos anos Jefté julgou? (Jz 12:7)'],
 read:'Leiam Juízes 12:1-6 e Gálatas 5:13-15. Perguntem: onde o orgulho tem me colocado contra irmãos?',
 estudo:{
  leitura:'Juízes 8:1-3; 12:1-15; Provérbios 13:10; 15:1; Gálatas 5:13-15; Filipenses 2:1-4',
  interpretar:[
   {q:'Qual era a raiz da queixa de Efraim?',
    ops:['Orgulho ferido por não ter a honra da vitória','Medo de que Amom voltasse a atacar as suas cidades','Zelo pela lei, que Jefté tinha quebrado no voto'],
    com:'Pela soberba só vem a contenda (Pv 13:10). Efraim queria a glória sem ter lutado.', refs:'Jz 12:1; Pv 13:10'},
   {q:'Por que a resposta de Gideão funcionou e a de Jefté não?',
    com:'Gideão foi brando e honrou Efraim (Jz 8:2-3). Jefté se defendeu, e ambos os lados partiram para a guerra (Jz 12:2-4). A brandura apaga o fogo (Pv 15:1).', refs:'Jz 8:1-3; 12:2-4; Pv 15:1'},
   {q:'O que o Chibolete revela sobre Israel nessa época?',
    ops:['As tribos se tratavam como inimigas, por um sotaque','As tribos falavam línguas totalmente diferentes','As tribos se uniam para vigiar o rio Jordão'],
    com:'Irmãos usaram uma diferença de pronúncia para matar irmãos (Jz 12:6). A unidade do povo estava quebrada.', refs:'Jz 12:4-6'}
  ],
  comparar:{t:'contenda entre irmãos', passagens:[
    {ref:'Jz 12:4', t:'E os homens de Gileade feriram a Efraim.'},
    {ref:'Sl 133:1', t:'Oh! Quão bom e quão suave é que os irmãos vivam em união!'},
    {ref:'Gl 5:15', t:'Se vos mordeis e devorais uns aos outros, vede não vos consumais.'}],
   q:'O que essas passagens mostram?',
   com:'A briga entre irmãos destrói mais que o inimigo de fora.'},
  cristo:'Uma palavra separou irmãos até a morte nos vaus do Jordão. Em Cristo, a cruz derruba as paredes: não há judeu nem grego, porque todos são um nele (Gl 3:28; Ef 2:14). Ele é o Pacificador que fez a paz pelo sangue da sua cruz (Cl 1:20).',
  aplicar:['Há um "Chibolete" (diferença pequena) que você usa para separar irmãos?','Procure fazer as pazes com alguém da sua igreja ou família esta semana.']
 }});

/* ===================== Jz 13 ===================== */
CAPS.push({...ERA, id:'jz-15', title:'Juízes 13: o Anjo anuncia Sansão, o nome Maravilhoso', ref:'Jz 13',
 scenes:[
  {place:'A mulher estéril de Zorá', ref:'Jz 13:1-7', bg:'cevada', cue:'sonho', flags:{gente:[{...MAE, x:200}]},
   hot:[{n:'nazireu',x:300,y:240,label:'Nazireu desde o ventre'}], beats:[
    {nar:'Os filhos de Israel tornaram a fazer o que era mau, e o Senhor os deu na mão dos filisteus por quarenta anos. E o Anjo do Senhor apareceu à mulher de Manoá, que era estéril.', ref:'Jz 13:1-3'},
    {who:'O Anjo do Senhor', t:'Conceberás e terás um filho, sobre cuja cabeça não passará navalha, porquanto o menino será nazireu de Deus desde o ventre; e ele começará a livrar a Israel da mão dos filisteus.', ref:'Jz 13:3,5'},
    {game:'lacuna', w:'nazireu', ops:['sacerdote','rei']},
    {game:'texto', q:'O que o menino começaria a fazer?', ops:['Livrar Israel dos filisteus','Construir o templo','Reinar sobre Israel'], ref:'Jz 13:5', tip:'"Começará": o livramento completo viria depois.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A oração de Manoá', ref:'Jz 13:8-18', bg:'cevada', cue:'alianca', flags:{gente:[{...MANOA, x:150},{...MAE, x:220}]},
   hot:[{n:'maravilhoso',x:300,y:240,label:'O nome é maravilhoso'}], beats:[
    {who:'Manoá', t:'Ah! Senhor meu, rogo-te que o homem de Deus que enviaste ainda venha para nós outra vez e nos ensine o que devemos fazer ao menino que há de nascer.', ref:'Jz 13:8'},
    {nar:'Deus ouviu a voz de Manoá, e o Anjo veio de novo. Manoá perguntou: qual é o teu nome?', ref:'Jz 13:9,17'},
    {who:'O Anjo do Senhor', t:'Por que perguntas assim pelo meu nome, visto que é maravilhoso?', ref:'Jz 13:18'},
    {game:'lacuna', w:'maravilhoso', ops:['secreto','antigo']},
    {game:'texto', q:'O que Manoá pediu em oração?', ops:['Que Deus os ensinasse a criar o menino','Riquezas para a família','Vitória imediata sobre os filisteus'], ref:'Jz 13:8', tip:'Pais pedindo sabedoria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Na chama do altar', ref:'Jz 13:19-25', bg:'siquem', cue:'alianca', flags:{altar:true, gente:[{...MANOA, x:150},{...MAE, x:220}]},
   hot:[{n:'chama',x:300,y:240,label:'Subiu na chama'}], beats:[
    {nar:'Manoá ofereceu um cabrito sobre uma penha ao Senhor. Subindo a chama do altar para o céu, o Anjo do Senhor subiu na chama do altar; e Manoá e sua mulher caíram em terra sobre seus rostos.', ref:'Jz 13:19-20'},
    {who:'A mulher de Manoá', t:'Se o Senhor nos quisera matar, não aceitaria da nossa mão o holocausto e a oferta de manjares.', ref:'Jz 13:23'},
    {game:'lacuna', w:'holocausto', ops:['cabrito','pão']},
    {nar:'E a mulher teve um filho e chamou o seu nome Sansão; e o menino cresceu, e o Senhor o abençoou. E o Espírito do Senhor o começou a impelir.', ref:'Jz 13:24-25'},
    {game:'quem', ops:['O Anjo do Senhor','Manoá','A mulher de Manoá'], ref:'Jz 13', done:'O Anjo anunciou, o pai orou e a mãe raciocinou com fé. Deus prepara a família antes do libertador.', items:[
      {t:'Visto que é maravilhoso.', who:'O Anjo do Senhor', ref:'Jz 13:18'},
      {t:'Nos ensine o que devemos fazer ao menino.', who:'Manoá', ref:'Jz 13:8'},
      {t:'Se o Senhor nos quisera matar, não aceitaria o holocausto.', who:'A mulher de Manoá', ref:'Jz 13:23'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O menino será nazireu de Deus desde o ventre', ref:'Jz 13:5'}
  ]}
 ],
 notes:{
  nazireu:{tipo:'teo', t:'Nazireu desde o ventre', p:['Os filisteus dominavam havia quarenta anos, e Israel nem clamou desta vez. Henry nota que foi nessa aflição que Sansão nasceu: a graça veio antes do pedido.','O voto de nazireu (Nm 6:1-8) era normalmente temporário e voluntário: sem vinho, sem tocar em mortos, sem cortar o cabelo. Sansão seria nazireu por toda a vida, desde o ventre, e até a mãe devia guardar o voto na gravidez (Jz 13:4-5).'], src:'Nm 6:1-8; Jz 13:1-7; 1Sm 1:11; Lc 1:15; Matthew Henry, Comentário sobre Juízes 13.'},
  maravilhoso:{tipo:'teo', t:'O nome é maravilhoso', p:['Manoá orou para que Deus os ensinasse a criar o menino (Jz 13:8). Henry diz que a oração é a subida da alma a Deus.','O Anjo disse que o seu nome é "maravilhoso" (Jz 13:18), a mesma palavra de Isaías 9:6 sobre o Menino que nasceria: o seu nome será Maravilhoso. Muitos entendem que aqui aparece o Filho de Deus antes da encarnação.'], src:'Gn 32:29; Jz 13:8-18; Is 9:6; Matthew Henry, Comentário sobre Juízes 13.'},
  chama:{tipo:'teo', t:'Subiu na chama', p:['O Anjo subiu na chama do altar (Jz 13:20). Manoá temeu morrer por ter visto a Deus (Jz 13:22), mas a mulher respondeu com lógica de fé: se Deus quisesse nos matar, não aceitaria a oferta nem nos faria essas promessas (Jz 13:23).','O menino cresceu abençoado, e o Espírito do Senhor começou a impeli-lo (Jz 13:24-25). Como Isaque, Samuel e João Batista, Sansão nasceu de uma mulher estéril por promessa de Deus.'], src:'Gn 18:9-14; Jz 13:19-25; 1Sm 1:20; Lc 1:13-17.'}
 },
 endTitle:'O nome Maravilhoso', endText:'Israel estava havia quarenta anos sob os filisteus. O Anjo do Senhor apareceu à mulher estéril de Manoá e anunciou um filho, nazireu desde o ventre, que começaria a livrar Israel. Manoá orou pedindo que Deus os ensinasse a criar o menino. O Anjo voltou e disse que o seu nome era maravilhoso; depois subiu na chama do altar. A mulher acalmou o marido com fé, e nasceu Sansão. O Senhor o abençoou, e o Espírito começou a impeli-lo.',
 events:[['Quarenta anos de filisteus','Jz 13:1'],['O Anjo aparece à mulher estéril','Jz 13:3'],['Nazireu desde o ventre','Jz 13:5'],['A oração de Manoá','Jz 13:8'],['O meu nome é maravilhoso','Jz 13:18'],['Nasce Sansão','Jz 13:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E o seu nome será Maravilhoso, Conselheiro, Deus Forte.','Is 9:6'],['Porque será grande diante do Senhor, e não beberá vinho.','Lc 1:15'],['E criai-os na doutrina e admoestação do Senhor.','Ef 6:4']]},
 promessa:{t:'Deus começa o livramento antes de o povo pedir', ref:'Jz 13:1-5'},
 versiculo:{v:'O menino será nazireu de Deus desde o ventre', ref:'Jz 13:5'},
 conversa:['Por quanto tempo os filisteus dominaram? (Jz 13:1)','O que Manoá pediu? (Jz 13:8)','Qual era o nome do Anjo? (Jz 13:18)'],
 read:'Leiam Juízes 13:8-23 e Isaías 9:6. Perguntem em família: temos pedido a Deus que nos ensine a criar os filhos?',
 estudo:{
  leitura:'Números 6:1-8; Juízes 13; Isaías 9:6; Lucas 1:5-17; Efésios 6:4',
  interpretar:[
   {q:'O que era um nazireu?',
    ops:['Alguém separado para Deus: sem vinho, sem tocar mortos, sem cortar o cabelo','Um sacerdote da tribo de Levi: servia no templo desde os trinta anos de idade','Um morador da cidade de Nazaré, conhecido por ser muito forte na guerra'],
    com:'Nazireu quer dizer "separado" (Nm 6:2-8). Sansão seria assim desde o ventre (Jz 13:5).', refs:'Nm 6:1-8; Jz 13:5'},
   {q:'O que a oração de Manoá ensina aos pais?',
    com:'Que precisamos de Deus para criar os filhos que ele dá: nos ensine o que devemos fazer ao menino (Jz 13:8).', refs:'Jz 13:8,12; Ef 6:4'},
   {q:'Quem é o Anjo de nome "maravilhoso"?',
    ops:['Muitos veem aqui o Filho de Deus antes da encarnação','Muitos veem aqui o profeta Elias antes do seu tempo','Muitos veem aqui um dos juízes anteriores a Sansão'],
    com:'Ele aceita adoração e sobe na chama (Jz 13:20); Manoá diz que viu a Deus (Jz 13:22). E Isaías chama o Messias de Maravilhoso (Is 9:6).', refs:'Jz 13:18-22; Is 9:6'}
  ],
  comparar:{t:'nascimentos anunciados', passagens:[
    {ref:'Jz 13:5', t:'Ele começará a livrar a Israel da mão dos filisteus.'},
    {ref:'Lc 1:15', t:'Será grande diante do Senhor, e não beberá vinho.'},
    {ref:'Mt 1:21', t:'Ele salvará o seu povo dos seus pecados.'}],
   q:'O que essas passagens mostram?',
   com:'Sansão começaria a livrar; João prepararia o caminho; Jesus salvaria por completo.'},
  cristo:'Sansão foi anunciado por um Anjo cujo nome é Maravilhoso, e ele só "começaria" a livrar Israel. Séculos depois, o anjo anunciou outro nascimento, e o Menino recebeu o nome Maravilhoso (Is 9:6). Jesus não começou apenas: ele salvou o seu povo dos seus pecados (Mt 1:21).',
  aplicar:['Se você é pai ou mãe, faça hoje a oração de Manoá.','Separe algo concreto da sua vida como "nazireu": dedicado só a Deus.']
 }});

/* ===================== Jz 14 ===================== */
CAPS.push({...ERA, id:'jz-16', title:'Juízes 14: Sansão, o leão e o enigma', ref:'Jz 14',
 scenes:[
  {place:'A moça de Timnate', ref:'Jz 14:1-4', bg:'cevada', cue:'sonho', flags:{gente:[{...SAN, x:150},{...MANOA, x:220},{id:'maesansao',nm:'Mãe de Sansão',k:'woman',r:'laC',x:280}]},
   hot:[{n:'timnate',x:300,y:240,label:'Isto vinha do Senhor'}], beats:[
    {who:'Sansão', t:'Vi uma mulher em Timnate, das filhas dos filisteus; agora, pois, tomai-ma por mulher.', ref:'Jz 14:2'},
    {nar:'Seus pais disseram: não há mulher entre as filhas de teus irmãos? Sansão respondeu: toma-me esta, porque ela agrada aos meus olhos.', ref:'Jz 14:3'},
    {game:'lacuna', w:'olhos', ops:['pais','irmãos']},
    {nar:'Mas seu pai e sua mãe não sabiam que isto vinha do Senhor, que buscava ocasião contra os filisteus.', ref:'Jz 14:4'},
    {game:'texto', q:'O que guiava a escolha de Sansão?', ops:['O que agradava aos seus olhos','O conselho dos pais','A lei de Moisés'], ref:'Jz 14:3', tip:'Mesmo assim, Deus usou a situação.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'As vinhas de Timnate', ref:'Jz 14:5-9', bg:'escol', cue:'abraao', flags:{cacho:true, gente:[{...SAN, x:200}]},
   hot:[{n:'leao',x:300,y:240,label:'Mel no corpo do leão'}], beats:[
    {nar:'Chegando às vinhas de Timnate, eis que um filho de leão, bramando, lhe saiu ao encontro. Então, o Espírito do Senhor se apossou dele, e o despedaçou, como quem despedaça um cabrito, sem ter nada na sua mão.', ref:'Jz 14:5-6'},
    {game:'lacuna', w:'leão', ops:['urso','lobo']},
    {nar:'Depois de alguns dias, voltou e achou no corpo do leão um enxame de abelhas com mel. Tomou-o nas mãos e foi andando e comendo; e deu também a seus pais, mas não lhes contou de onde tirara o mel.', ref:'Jz 14:8-9'},
    {game:'texto', q:'Que parte do voto de nazireu Sansão quebrou ao pegar o mel?', ops:['Tocar num corpo morto','Cortar o cabelo','Beber vinho'], ref:'Nm 6:6; Jz 14:8-9', tip:'O mel estava no cadáver.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O enigma no banquete', ref:'Jz 14:10-20', bg:'tendas', cue:'luto', flags:{gente:[{...SAN, x:140},...FIL]},
   hot:[{n:'enigma',x:300,y:240,label:'Do forte saiu doçura'}], beats:[
    {who:'Sansão', t:'Do comedor saiu comida, e do forte saiu doçura.', ref:'Jz 14:14'},
    {game:'lacuna', w:'doçura', ops:['fogo','força']},
    {nar:'A mulher chorou diante dele os sete dias, até que ele lhe declarou, e ela contou aos filhos do seu povo. Disseram: que coisa há mais doce do que o mel? E que coisa há mais forte do que o leão?', ref:'Jz 14:17-18'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Sansão vê a moça em Timnate','O leão nas vinhas','O mel no corpo do leão','O enigma no banquete','A mulher arranca a resposta','Sansão fere trinta homens em Ascalom'], ref:'Jz 14', done:'Os olhos, as vinhas, o cadáver, a mulher que chora: Sansão brincava com as fronteiras do seu voto.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Do comedor saiu comida, e do forte saiu doçura', ref:'Jz 14:14'}
  ]}
 ],
 notes:{
  timnate:{tipo:'teo', t:'Isto vinha do Senhor', p:['Sansão escolheu uma filisteia porque "agradava aos seus olhos" (Jz 14:3), contra a lei e o conselho dos pais (Dt 7:3). Henry diz que filhos não devem casar, nem caminhar para isso, sem o conselho e consentimento dos pais.','Ainda assim, o texto diz que isso vinha do Senhor, que buscava ocasião contra os filisteus (Jz 14:4). Deus não aprovou o pecado, mas o usou para os seus propósitos, como fez com os irmãos de José (Gn 50:20).'], src:'Gn 50:20; Dt 7:3; Jz 14:1-4; 21:25; Matthew Henry, Comentário sobre Juízes 14.'},
  leao:{tipo:'teo', t:'Mel no corpo do leão', p:['O nazireu devia evitar o vinho e tudo o que vem da videira (Nm 6:3-4). Sansão foi pelas vinhas. Henry comenta que os homens não consideram que leões se escondem nas vinhas.','O Espírito lhe deu força para matar o leão (Jz 14:6), mas depois ele tirou mel do cadáver, tocando no que era morto (Nm 6:6), e escondeu isso dos pais (Jz 14:9). A força era de Deus; as escolhas eram de Sansão.'], src:'Nm 6:3-6; Jz 14:5-9; Matthew Henry, Comentário sobre Juízes 14.'},
  enigma:{tipo:'hist', t:'Do forte saiu doçura', p:['O banquete de casamento durava sete dias, e enigmas eram passatempo comum (Jz 14:10-12). Trinta convidados filisteus ameaçaram queimar a noiva e a família dela se ela não descobrisse a resposta (Jz 14:15).','Ela chorou até arrancar o segredo (Jz 14:17). O padrão se repetiria com Dalila (Jz 16:15-17). O Espírito veio sobre Sansão, e ele pagou a aposta com a roupa de trinta filisteus de Ascalom (Jz 14:19).'], src:'Jz 14:10-20; 16:15-17.'}
 },
 endTitle:'Do forte saiu doçura', endText:'Sansão viu uma filisteia em Timnate e exigiu casar com ela, porque agradava aos seus olhos. Os pais não sabiam que Deus usaria isso contra os filisteus. Nas vinhas, o Espírito o encheu de força e ele despedaçou um leão. Depois tirou mel do cadáver, quebrando o voto, e escondeu dos pais. No banquete, propôs o enigma: do forte saiu doçura. A noiva chorou até arrancar a resposta, e Sansão, furioso, feriu trinta filisteus.',
 events:[['A moça de Timnate','Jz 14:1'],['Agrada aos meus olhos','Jz 14:3'],['O leão despedaçado','Jz 14:6'],['O mel no leão','Jz 14:8'],['O enigma','Jz 14:14'],['A noiva arranca a resposta','Jz 14:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A concupiscência dos olhos... não é do Pai, mas do mundo.','1Jo 2:16'],['O vosso adversário, o diabo, anda em derredor, bramando como leão.','1Pe 5:8'],['Filhos, obedecei a vossos pais no Senhor.','Ef 6:1']]},
 promessa:{t:'Deus cumpre os seus propósitos até por meio das falhas humanas', ref:'Jz 14:4'},
 versiculo:{v:'Do comedor saiu comida, e do forte saiu doçura', ref:'Jz 14:14'},
 conversa:['Por que Sansão escolheu a moça? (Jz 14:3)','O que ele achou no leão? (Jz 14:8)','Qual era o enigma? (Jz 14:14)'],
 read:'Leiam Juízes 14 e 1 João 2:15-17. Perguntem: o que tem "agradado aos meus olhos" mais do que a vontade de Deus?',
 estudo:{
  leitura:'Números 6:1-8; Deuteronômio 7:3-4; Juízes 14; 1 Pedro 5:8; 1 João 2:15-17',
  interpretar:[
   {q:'Como entender "isto vinha do Senhor" (Jz 14:4)?',
    ops:['Deus usou a escolha errada de Sansão para os seus propósitos, sem aprová-la','Deus mandou Sansão desobedecer aos pais e aprovou o casamento com a filisteia','Sansão mentiu aos pais, dizendo que Deus tinha escolhido aquela mulher'],
    com:'Deus é soberano até sobre as nossas falhas (Gn 50:20), mas a lei continuava proibindo esse casamento (Dt 7:3).', refs:'Gn 50:20; Dt 7:3; Jz 14:4'},
   {q:'Que fronteiras do voto Sansão foi ultrapassando?',
    com:'Foi às vinhas (Nm 6:3-4), tocou num cadáver (Nm 6:6) e, provavelmente, deu um banquete de bebida (Jz 14:10). Cada passo parecia pequeno.', refs:'Nm 6:3-6; Jz 14:5-10'},
   {q:'De onde vinha a força de Sansão?',
    ops:['Do Espírito do Senhor','Do mel que comeu no leão','Da comida pura dos nazireus'],
    com:'O Espírito do Senhor se apossou dele (Jz 14:6,19).', refs:'Jz 14:6,19; 15:14'}
  ],
  comparar:{t:'os olhos', passagens:[
    {ref:'Gn 3:6', t:'E viu a mulher que aquela árvore era... agradável aos olhos.'},
    {ref:'Jz 14:3', t:'Toma-me esta, porque ela agrada aos meus olhos.'},
    {ref:'1Jo 2:16', t:'A concupiscência da carne, a concupiscência dos olhos e a soberba da vida.'}],
   q:'O que essas passagens mostram?',
   com:'Do Éden a Sansão, o pecado entra muitas vezes pelos olhos.'},
  cristo:'Sansão matou um leão e tirou doçura dele, mas não venceu os próprios desejos. Jesus venceu o leão que anda bramando (1Pe 5:8) e, na cruz, tirou doçura do que era morte: da sua morte vem a vida (Jo 12:24). Ele é o Leão da tribo de Judá que venceu (Ap 5:5).',
  aplicar:['Que "vinha" (lugar de tentação) você precisa evitar, em vez de testar o seu limite?','Conte a alguém de confiança uma escolha que você tem escondido.']
 }});

/* ===================== Jz 15 ===================== */
CAPS.push({...ERA, id:'jz-17', title:'Juízes 15: as raposas e a queixada de jumento', ref:'Jz 15',
 scenes:[
  {place:'Trezentas raposas', ref:'Jz 15:1-8', bg:'cevada', cue:'luto', flags:{feixes:true, gente:[{...SAN, x:200}]},
   hot:[{n:'raposas',x:300,y:240,label:'Vingança contra vingança'}], beats:[
    {nar:'Sansão foi, e tomou trezentas raposas, e virou-as cauda a cauda, e pôs um tição no meio, entre duas caudas. E soltou-as nas searas dos filisteus, e abrasou assim os molhos como a seara em pé, e até as vinhas e os olivais.', ref:'Jz 15:4-5'},
    {game:'lacuna', w:'raposas', ops:['ovelhas','cabras']},
    {nar:'Os filisteus queimaram a mulher e o pai dela; e Sansão os feriu com grande ferida.', ref:'Jz 15:6-8'},
    {game:'texto', q:'Por que Sansão queimou as searas?', ops:['Por vingança pessoal, porque deram a sua mulher a outro','Por ordem de Deus','Para alimentar Israel'], ref:'Jz 15:1-3', tip:'Uma briga de família virou guerra.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Amarrado por Judá', ref:'Jz 15:9-16', bg:'campina', cue:'abraao', flags:{gente:[{...SAN, x:160},...FIL]},
   hot:[{n:'queixada',x:300,y:240,label:'Um montão, dois montões'}], beats:[
    {who:'Os homens de Judá', t:'Não sabias tu que os filisteus dominam sobre nós? Por que, pois, nos fizeste isto?', ref:'Jz 15:11'},
    {nar:'Amarraram Sansão com duas cordas novas e o entregaram. Então, o Espírito do Senhor poderosamente se apossou dele, e as cordas se tornaram como fios de linho queimados. E achou uma queixada fresca de um jumento, e feriu com ela mil homens.', ref:'Jz 15:13-15'},
    {game:'lacuna', w:'queixada', ops:['espada','lança']},
    {who:'Sansão', t:'Com uma queixada de um jumento, um montão, dois montões; com uma queixada de um jumento feri a mil homens.', ref:'Jz 15:16'},
    {game:'texto', q:'O que os homens de Judá fizeram com o libertador?', ops:['Amarraram e entregaram aos filisteus','Fizeram-no rei','Lutaram ao lado dele'], ref:'Jz 15:11-13', tip:'Preferiram a servidão tranquila.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A fonte do que clamou', ref:'Jz 15:17-20', bg:'deserto', cue:'alianca', flags:{poco:true, gente:[{...SAN, x:200}]},
   hot:[{n:'sede',x:300,y:240,label:'En-Hacoré'}], beats:[
    {who:'Sansão', t:'Pela mão do teu servo tu deste esta grande salvação; e agora morreria eu de sede e cairia na mão destes incircuncisos?', ref:'Jz 15:18'},
    {game:'lacuna', w:'sede', ops:['fome','frio']},
    {nar:'Então, Deus fendeu a cavidade que estava em Leí, e saiu dela água, e bebeu; e o seu espírito tornou, e reviveu. Por isso, chamou o seu nome En-Hacoré. E julgou a Israel, nos dias dos filisteus, vinte anos.', ref:'Jz 15:19-20'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Sansão perde a mulher','As raposas e o fogo','Os filisteus queimam a família dela','Judá amarra Sansão','A queixada e mil homens','A fonte de En-Hacoré'], ref:'Jz 15', done:'Depois de tanta força, a primeira oração de Sansão no livro é por um copo de água. E Deus respondeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Pela mão do teu servo tu deste esta grande salvação', ref:'Jz 15:18'}
  ]}
 ],
 notes:{
  raposas:{tipo:'hist', t:'Vingança contra vingança', p:['O sogro tinha dado a mulher de Sansão a outro (Jz 14:20; 15:1-2). Sansão respondeu queimando trigo, vinhas e olivais, a economia inteira da Sefelá filisteia (Jz 15:4-5). A palavra pode indicar raposas ou chacais.','Os filisteus queimaram a mulher e o pai dela: a mesma ameaça de Jz 14:15 se cumpriu. Sansão feriu-os de novo (Jz 15:6-8). É uma espiral de vingança pessoal, e Deus a usa contra o opressor.'], src:'Jz 14:15,20; 15:1-8; Rm 12:19.'},
  queixada:{tipo:'teo', t:'Um montão, dois montões', p:['Três mil homens de Judá foram prender Sansão para os filisteus: não sabias que os filisteus dominam sobre nós? (Jz 15:11). Israel tinha se acostumado com a servidão.','O Espírito do Senhor fez as cordas parecerem linho queimado, e com uma queixada fresca, impura para um nazireu, Sansão feriu mil homens (Jz 15:14-15). Henry registra que o lugar, por causa da queixada, se chamou Leí. A canção de Sansão fala dele mesmo, não do Senhor (Jz 15:16).'], src:'Jz 15:9-17; Jo 1:11; Matthew Henry, Comentário sobre Juízes 15.'},
  sede:{tipo:'teo', t:'En-Hacoré', p:['Exausto, Sansão orou pela primeira vez no livro e reconheceu: tu deste esta grande salvação (Jz 15:18). Deus abriu uma fonte na rocha, como fizera no deserto (Êx 17:6).','O lugar ficou com o nome En-Hacoré, "a fonte do que clamou" (Jz 15:19). Henry diz que seríamos mais gratos pela água se pensássemos em como mal podemos passar sem ela.'], src:'Êx 17:6; Jz 15:18-20; Jo 4:14; 7:37; Matthew Henry, Comentário sobre Juízes 15.'}
 },
 endTitle:'A fonte do que clamou', endText:'Quando o sogro deu a sua mulher a outro, Sansão soltou trezentas raposas com tochas nas searas, vinhas e olivais dos filisteus. Eles queimaram a mulher e o pai dela, e Sansão os feriu. Os homens de Judá, acostumados à servidão, amarraram-no e o entregaram. O Espírito do Senhor rompeu as cordas, e com uma queixada de jumento Sansão matou mil homens. Depois, quase morrendo de sede, clamou a Deus, e Deus abriu uma fonte na rocha.',
 events:[['Sansão perde a mulher','Jz 15:2'],['As trezentas raposas','Jz 15:4'],['Judá amarra Sansão','Jz 15:13'],['As cordas como linho queimado','Jz 15:14'],['A queixada e mil homens','Jz 15:15'],['A fonte de En-Hacoré','Jz 15:19']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não vos vingueis a vós mesmos, amados.','Rm 12:19'],['Se alguém tem sede, que venha a mim e beba.','Jo 7:37'],['Veio para o que era seu, e os seus não o receberam.','Jo 1:11']]},
 promessa:{t:'Deus responde a quem clama na sua fraqueza', ref:'Jz 15:18-19'},
 versiculo:{v:'Pela mão do teu servo tu deste esta grande salvação', ref:'Jz 15:18'},
 conversa:['O que Sansão fez com as raposas? (Jz 15:4)','Quem amarrou Sansão? (Jz 15:13)','O que Deus abriu em Leí? (Jz 15:19)'],
 read:'Leiam Juízes 15:9-20 e João 7:37-38. Perguntem: de que "sede" eu preciso clamar a Deus hoje?',
 estudo:{
  leitura:'Êxodo 17:1-7; Juízes 15; João 1:10-12; 4:13-14; 7:37-39; Romanos 12:17-21',
  interpretar:[
   {q:'O que motivou as ações de Sansão neste capítulo?',
    ops:['Vingança pessoal, que Deus usou contra os filisteus','Amor pelo seu povo, que o pediu como juiz e libertador','Obediência a uma ordem clara que Deus lhe deu antes'],
    com:'Assim como eles me fizeram a mim, eu lhes fiz a eles (Jz 15:11). Deus usou um homem falho para enfraquecer o opressor.', refs:'Jz 15:3,7,11'},
   {q:'O que a atitude de Judá revela?',
    com:'Que Israel preferia viver em paz debaixo dos filisteus a ser livre: entregaram o próprio libertador (Jz 15:11-13). Eles nem clamaram por livramento (Jz 13:1).', refs:'Jz 13:1; 15:9-13'},
   {q:'O que muda em Sansão na fonte de En-Hacoré?',
    ops:['Ele reconhece que a salvação veio de Deus e clama','Ele decide deixar de lutar e volta para a casa dos pais','Ele percebe que já não precisa da ajuda de ninguém'],
    com:'Tu deste esta grande salvação (Jz 15:18). A fraqueza o levou à oração.', refs:'Jz 15:16-19'}
  ],
  comparar:{t:'água na rocha', passagens:[
    {ref:'Êx 17:6', t:'Ferirás a rocha, e dela sairão águas, e o povo beberá.'},
    {ref:'Jz 15:19', t:'Deus fendeu a cavidade que estava em Leí, e saiu dela água.'},
    {ref:'1Co 10:4', t:'Porque bebiam da pedra espiritual que os seguia; e a pedra era Cristo.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que deu água no deserto e em Leí dá a água viva em Cristo.'},
  cristo:'Sansão foi entregue pelos próprios irmãos, amarrado, e venceu mil sozinho. Jesus também foi entregue pelo seu povo, amarrado e levado aos gentios, e na cruz venceu sozinho os inimigos (Jo 18:12; Cl 2:15). E é ele quem diz: se alguém tem sede, venha a mim e beba (Jo 7:37).',
  aplicar:['Há uma "vingança" que você precisa entregar a Deus (Rm 12:19)?','Clame a Deus hoje por uma necessidade simples, e agradeça como En-Hacoré.']
 }});

/* ===================== Jz 16 ===================== */
CAPS.push({...ERA, id:'jz-18', title:'Juízes 16: Dalila e a morte de Sansão em Gaza', ref:'Jz 16',
 scenes:[
  {place:'O vale de Soreque', ref:'Jz 16:1-17', bg:'tendas', cue:'sonho', flags:{gente:[{...SAN, x:150},{...DAL, x:230}]},
   hot:[{n:'dalila',x:300,y:240,label:'Mil e cem moedas'}], beats:[
    {nar:'Sansão amou uma mulher do vale de Soreque, cujo nome era Dalila. Os príncipes dos filisteus lhe prometeram mil e cem moedas de prata cada um, se ela descobrisse em que estava a grande força dele.', ref:'Jz 16:4-5'},
    {who:'Dalila', t:'Como dirás: tenho-te amor, não estando comigo o teu coração? Já três vezes zombaste de mim.', ref:'Jz 16:15'},
    {game:'lacuna', w:'coração', ops:['ouro','cabelo']},
    {who:'Sansão', t:'Nunca subiu navalha à minha cabeça, porque sou nazireu de Deus desde o ventre de minha mãe; se viesse a ser rapado, ir-se-ia de mim a minha força.', ref:'Jz 16:17'},
    {game:'texto', q:'Quantas vezes Dalila tentou antes de descobrir?', ops:['Três vezes, e na quarta ele contou','Uma vez','Nenhuma: ele contou logo'], ref:'Jz 16:6-17', tip:'Os sinais estavam claros.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O Senhor se tinha retirado', ref:'Jz 16:18-22', bg:'prisao', cue:'luto', flags:{gente:[{...SAN, x:200}]},
   hot:[{n:'retirado',x:300,y:240,label:'Ele não sabia'}], beats:[
    {nar:'Ela o fez dormir sobre os seus joelhos e rapou as sete tranças do seu cabelo. E disse: os filisteus vêm sobre ti, Sansão. Ele despertou e disse: sairei ainda esta vez como dantes. Porque ele não sabia que já o Senhor se tinha retirado dele.', ref:'Jz 16:19-20'},
    {game:'lacuna', w:'retirado', ops:['alegrado','calado']},
    {nar:'Então, os filisteus pegaram nele, e lhe arrancaram os olhos, e o fizeram descer a Gaza, e o amarraram com duas cadeias de bronze, e andava ele moendo no cárcere. E o cabelo da sua cabeça começou a crescer.', ref:'Jz 16:21-22'},
    {game:'texto', q:'O que Sansão não sabia ao acordar?', ops:['Que o Senhor tinha se retirado dele','Que estava em Gaza','Que Dalila o amava'], ref:'Jz 16:20', tip:'A tragédia de quem não percebe.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O templo de Dagom', ref:'Jz 16:23-31', bg:'dagom', cue:'alianca', flags:{caido:true, gente:[{...SAN, x:200}]},
   hot:[{n:'colunas',x:300,y:240,label:'Só esta vez'}], beats:[
    {who:'Sansão', t:'Senhor Jeová, peço-te que te lembres de mim e esforça-me agora só esta vez, ó Deus, para que de uma vez me vingue dos filisteus.', ref:'Jz 16:28'},
    {game:'lacuna', w:'lembres', ops:['esqueças','afastes']},
    {nar:'E disse Sansão: morra eu com os filisteus. E inclinou-se com força, e a casa caiu sobre os príncipes e sobre todo o povo; e foram mais os mortos que matou na sua morte do que os que matara na sua vida.', ref:'Jz 16:30'},
    {game:'ordem', prompt:'Ponha o fim de Sansão em ordem.', items:['Dalila é paga pelos príncipes','Três tentativas falham','Sansão revela o segredo','O cabelo é rapado','Olhos arrancados e moinho em Gaza','A oração e as colunas'], ref:'Jz 16', done:'Na fraqueza e na cegueira, Sansão fez a oração mais verdadeira da sua vida.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Peço-te que te lembres de mim e esforça-me agora só esta vez', ref:'Jz 16:28'}
  ]}
 ],
 notes:{
  dalila:{tipo:'hist', t:'Mil e cem moedas', p:['O vale de Soreque ficava entre Israel e a Filístia. Cinco príncipes filisteus ofereceram a Dalila mil e cem moedas de prata cada, uma fortuna (Jz 16:5); um levita da mesma época ganhava dez por ano (Jz 17:10).','Três vezes Sansão mentiu, e três vezes os filisteus apareceram (Jz 16:6-14). Os sinais eram claros, mas ele continuou ali. Na quarta vez, cansado da insistência, contou o segredo do seu voto (Jz 16:16-17).'], src:'Jz 16:1-17; 17:10; Pv 7:21-27.'},
  retirado:{tipo:'teo', t:'Ele não sabia', p:['A força não estava no cabelo em si, mas no Senhor; o cabelo era o sinal visível do voto, a última parte que restava (Nm 6:5). Quando o voto foi quebrado por inteiro, o Senhor se retirou, e Sansão nem percebeu (Jz 16:20).','O homem que seguia os olhos teve os olhos arrancados, e o libertador virou escravo no moinho (Jz 16:21). Mas o texto acrescenta uma frase de esperança: o cabelo começou a crescer (Jz 16:22).'], src:'Nm 6:5; Jz 16:18-22; Os 7:9.'},
  colunas:{tipo:'teo', t:'Só esta vez', p:['Os filisteus celebraram Dagom por ter vencido Sansão (Jz 16:23-24); era uma afronta ao Senhor. Sansão orou como nunca antes: lembra-te de mim, esforça-me só esta vez (Jz 16:28).','Henry diz que ele não buscava a própria morte, mas o livramento de Israel e a destruição dos inimigos, e que a casa caiu pelo poder de Deus, não pela força natural de Sansão. Henry acrescenta que Sansão morreu preso, como repreensão aos seus pecados, mas arrependido. Hebreus o lista entre os que da fraqueza tiraram forças (Hb 11:32-34).'], src:'Jz 16:23-31; 1Sm 5:1-5; Hb 11:32-34; Matthew Henry, Comentário sobre Juízes 16.'}
 },
 endTitle:'Lembra-te de mim', endText:'Sansão amou Dalila, que foi paga para descobrir o segredo da sua força. Três vezes ele mentiu; na quarta, contou: sou nazireu desde o ventre. Ela rapou o seu cabelo, e o Senhor se retirou dele, e ele nem percebeu. Os filisteus arrancaram os seus olhos e o puseram a moer em Gaza. Mas o cabelo começou a crescer. Na festa de Dagom, Sansão orou: lembra-te de mim, só esta vez. Derrubou as colunas e matou mais na morte do que em vida.',
 events:[['Dalila e os príncipes','Jz 16:5'],['Três tentativas','Jz 16:6-14'],['Sou nazireu desde o ventre','Jz 16:17'],['O Senhor se retirou','Jz 16:20'],['O cabelo começa a crescer','Jz 16:22'],['As colunas de Dagom','Jz 16:30']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Senhor, lembra-te de mim, quando entrares no teu Reino.','Lc 23:42'],['Da fraqueza tiraram forças.','Hb 11:34'],['Vigiai e orai, para que não entreis em tentação.','Mt 26:41']]},
 promessa:{t:'Deus ouve o clamor de quem volta para ele, mesmo no fim', ref:'Jz 16:22,28'},
 versiculo:{v:'Peço-te que te lembres de mim e esforça-me agora só esta vez', ref:'Jz 16:28'},
 conversa:['Quanto os príncipes ofereceram a Dalila? (Jz 16:5)','O que Sansão não sabia? (Jz 16:20)','O que Sansão pediu na oração final? (Jz 16:28)'],
 read:'Leiam Juízes 16:15-31 e Lucas 23:42-43. Perguntem: há algum sinal de que estou me afastando de Deus sem perceber?',
 estudo:{
  leitura:'Números 6:1-8; Juízes 16; Provérbios 7:21-27; Lucas 23:39-43; Hebreus 11:32-34',
  interpretar:[
   {q:'De onde vinha, de fato, a força de Sansão?',
    ops:['Do Senhor; o cabelo era sinal do voto','Do cabelo, que guardava uma força mágica','De Dalila, que lhe dava coragem para lutar'],
    com:'O Senhor se tinha retirado dele (Jz 16:20). Quando o voto se quebrou, o Senhor se retirou.', refs:'Jz 13:25; 14:6; 16:20'},
   {q:'Por que "ele não sabia" é a frase mais triste do capítulo?',
    com:'Porque é possível perder a presença de Deus aos poucos, sem perceber, por costume (Jz 16:20; Os 7:9). Sansão achou que seria "como dantes".', refs:'Jz 16:20; Os 7:9'},
   {q:'O que a oração final de Sansão mostra?',
    ops:['Que Deus ouve o arrependido mesmo depois de grandes quedas','Que Deus só ouve quem nunca quebrou os seus votos','Que Sansão morreu sem lembrar do nome do Senhor'],
    com:'Lembra-te de mim e esforça-me (Jz 16:28). E o cabelo começou a crescer (Jz 16:22): sinal da graça que recomeça.', refs:'Jz 16:22,28-30; Hb 11:32-34'}
  ],
  comparar:{t:'lembra-te de mim', passagens:[
    {ref:'Jz 16:28', t:'Peço-te que te lembres de mim.'},
    {ref:'Sl 25:7', t:'Não te lembres dos pecados da minha mocidade... lembra-te de mim.'},
    {ref:'Lc 23:42', t:'Senhor, lembra-te de mim, quando entrares no teu Reino.'}],
   q:'O que essas passagens mostram?',
   com:'Sansão, Davi e o ladrão na cruz: Deus ouve quem pede para ser lembrado.'},
  cristo:'Sansão morreu de braços abertos entre duas colunas, e na sua morte venceu mais do que em vida. Jesus, sem pecado, morreu de braços abertos na cruz e, pela sua morte, venceu de uma vez o pecado e a morte (Hb 2:14). E a oração "lembra-te de mim" foi respondida na cruz: hoje estarás comigo no Paraíso (Lc 23:43).',
  aplicar:['Examine-se: há algum sinal de que você tem perdido a sensibilidade a Deus?','Se você caiu, ore hoje a oração de Sansão: lembra-te de mim.']
 }});

})();
