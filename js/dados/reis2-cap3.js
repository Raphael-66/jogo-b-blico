/* 2 Reis capítulo por capítulo, lote 2: Judá sozinho (2Rs 18 – 25) e a revisão dos reis. */
window.CAPS = window.CAPS || [];
(function(){
const EZEQ = {id:'ezequias', nm:'Ezequias', r:'laB'}, ISAIAS = {id:'isaias', nm:'Isaías', k:'old', r:'laA'}, JOSIAS = {id:'josias', nm:'Josias', r:'laC'};
const POVO = [{id:'povo',nm:'Judeu',r:'laC',x:110},{id:'povo',nm:'Judeu',k:'woman',r:'laE',x:170},{id:'povo',nm:'Judeu',r:'laA',x:230},{id:'povo',nm:'Judeu',k:'old',r:'laD',x:290}];
const ERA = {era:'juda', eraName:'Judá sozinho: de Ezequias à queda de Jerusalém'};

/* ===================== 2Rs 18–19 ===================== */
CAPS.push({...ERA, id:'r2-13', title:'2 Reis 18–19: Ezequias e Senaqueribe', ref:'2Rs 18–19',
 scenes:[
  {place:'No Senhor confiou', ref:'2Rs 18:1-12', bg:'templo', cue:'alianca', flags:{gente:[{...EZEQ, x:200}]},
   hot:[{n:'neusta',x:300,y:240,label:'Neustã'}], beats:[
    {nar:'Ezequias tirou os altos, quebrou as estátuas e fez em pedaços a serpente de metal que Moisés fizera, porque até aquele dia os filhos de Israel lhe queimavam incenso.', ref:'2Rs 18:4'},
    {nar:'No Senhor, Deus de Israel, confiou, de maneira que depois dele não houve semelhante entre todos os reis de Judá, nem entre os que foram antes dele.', ref:'2Rs 18:5'},
    {game:'lacuna', w:'confiou', ops:['lutou','reinou']},
    {game:'texto', q:'Por que Ezequias quebrou a serpente de bronze de Moisés?', ops:['O povo tinha feito dela um ídolo','Estava velha','Moisés mandou'], ref:'2Rs 18:4; Nm 21:8-9', tip:'Até coisas boas viram ídolos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Que confiança é essa?', ref:'2Rs 18:13-37', bg:'portas', cue:'luto', flags:{aberto:true, gente:[{id:'rabsaque',nm:'Rabsaqué',r:'laE',x:160},...POVO.slice(1,3).map(p => ({...p, x:p.x + 70}))]},
   hot:[{n:'rabsaque',x:300,y:240,label:'Junto ao aqueduto'}], beats:[
    {nar:'Senaqueribe, rei da Assíria, tomou as cidades fortes de Judá e mandou o Rabsaqué com um grande exército a Jerusalém.', ref:'2Rs 18:13,17'},
    {who:'Rabsaqué', t:'Que confiança é essa em que te estribas? Não vos engane Ezequias, dizendo: O Senhor certamente nos livrará.', ref:'2Rs 18:19,30'},
    {game:'lacuna', w:'confiança', ops:['cidade','riqueza']},
    {nar:'Mas o povo se calou e não lhe respondeu palavra, porque havia mandado do rei, dizendo: não lhe respondereis.', ref:'2Rs 18:36'},
    {game:'texto', q:'O que o povo fez diante das ameaças?', ops:['Ficou calado, por ordem do rei','Abriu as portas','Atacou o Rabsaqué'], ref:'2Rs 18:36', tip:'Há horas de não discutir com o inimigo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Estendeu as cartas perante o Senhor', ref:'2Rs 19', bg:'templo', cue:'alianca', flags:{gloria:true, gente:[{...EZEQ, x:200}]},
   hot:[{n:'oracao2',x:300,y:240,label:'Naquela mesma noite'}], beats:[
    {nar:'Ezequias recebeu as cartas, subiu à Casa do Senhor e as estendeu perante o Senhor.', ref:'2Rs 19:14'},
    {who:'Ezequias', t:'Agora, pois, ó Senhor, nosso Deus, sê servido de nos livrar da sua mão; e, assim, saberão todos os reinos da terra que só tu és o Senhor Deus.', ref:'2Rs 19:19'},
    {game:'lacuna', w:'reinos', ops:['muros','rios']},
    {nar:'Isaías respondeu: eu ampararei a esta cidade, para a livrar, por amor de mim e por amor do meu servo Davi. Naquela mesma noite, saiu o Anjo do Senhor e feriu o arraial dos assírios; e Senaqueribe voltou para Nínive.', kid:'Isaías respondeu que Deus defenderia Jerusalém por amor do seu nome e de Davi. Naquela mesma noite, o Anjo do Senhor derrotou o exército assírio, e Senaqueribe voltou para Nínive.', ref:'2Rs 19:34-36'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Ezequias quebra a serpente de bronze','Senaqueribe toma as cidades de Judá','Que confiança é essa?','O povo se cala','Ezequias estende as cartas perante o Senhor','O Anjo do Senhor livra a cidade'], ref:'2Rs 18–19', done:'Quando todos zombaram da confiança de Ezequias, Deus mostrou a todos os reinos que só ele é o Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Saberão todos os reinos da terra que só tu és o Senhor Deus', ref:'2Rs 19:19'}
  ]}
 ],
 notes:{
  neusta:{tipo:'teo', t:'Neustã', p:['A serpente de bronze tinha sido um meio de cura no deserto (Nm 21:8-9). Séculos depois, o povo lhe queimava incenso, e Ezequias a chamou Neustã, "coisa de bronze" (2Rs 18:4).','Jesus usou a mesma serpente para falar da cruz: como Moisés levantou a serpente, importa que o Filho do Homem seja levantado (Jo 3:14-15). O sinal apontava para Cristo; adorado no lugar dele, virou ídolo.'], src:'Nm 21:4-9; 2Rs 18:1-8; Jo 3:14-15.'},
  rabsaque:{tipo:'hist', t:'Junto ao aqueduto', p:['Em 701 a.C., Senaqueribe tomou 46 cidades de Judá, como ele mesmo conta no Prisma de Senaqueribe; diz que prendeu Ezequias em Jerusalém "como um pássaro na gaiola", mas não diz que tomou a cidade. Os relevos do cerco de Laquis estão no seu palácio em Nínive.','Henry observa que o Rabsaqué tentou convencer os judeus de que não adiantava resistir, e que o silêncio deles o deixou ainda mais orgulhoso e seguro. Ele zombou do Senhor como se fosse igual aos deuses das nações (2Rs 18:33-35).'], src:'2Rs 18:13-37; 2Cr 32:1-19; Is 36; Prisma de Senaqueribe; Matthew Henry, Comentário sobre 2 Reis 18.'},
  oracao2:{tipo:'teo', t:'Naquela mesma noite', p:['Ezequias levou as cartas ao templo e orou pela glória de Deus: que todos os reinos saibam que só tu és o Senhor (2Rs 19:14-19). Henry descreve o crente que abre o coração diante do trono da graça e espalha ali a sua causa, como Ezequias.','A resposta veio por Isaías, e o livramento, naquela noite (2Rs 19:20-35). Henry diz que, na noite que seguiu à mensagem, o grosso do exército foi destruído. Senaqueribe voltou a Nínive e foi morto pelos próprios filhos no templo do seu deus (2Rs 19:37).'], src:'2Rs 19; Is 37; Sl 46; Fp 4:6-7; Matthew Henry, Comentário sobre 2 Reis 19.'}
 },
 endTitle:'Só tu és o Senhor', endText:'Ezequias confiou no Senhor como nenhum outro rei de Judá; tirou os ídolos e quebrou até a serpente de bronze, que o povo adorava. Senaqueribe, rei da Assíria, tomou as cidades de Judá e mandou o Rabsaqué zombar: que confiança é essa? O Senhor não vos livrará. O povo ficou calado. Ezequias levou a carta de ameaça ao templo, estendeu-a diante do Senhor e orou: livra-nos, para que todos saibam que só tu és Deus. Naquela mesma noite, o Anjo do Senhor livrou Jerusalém, e Senaqueribe voltou para Nínive.',
 events:[['A serpente de bronze quebrada','2Rs 18:4'],['No Senhor confiou','2Rs 18:5'],['Senaqueribe toma as cidades','2Rs 18:13'],['Que confiança é essa?','2Rs 18:19'],['As cartas estendidas perante o Senhor','2Rs 19:14'],['Naquela mesma noite','2Rs 19:35']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, como Moisés levantou a serpente no deserto, assim importa que o Filho do Homem seja levantado.','Jo 3:14'],['Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus.','Fp 4:6'],['Se Deus é por nós, quem será contra nós?','Rm 8:31']]},
 promessa:{t:'Deus ampara os que confiam nele', ref:'2Rs 19:34'},
 versiculo:{v:'Saberão todos os reinos da terra que só tu és o Senhor Deus', ref:'2Rs 19:19'},
 conversa:['O que Ezequias quebrou? (2Rs 18:4)','O que o Rabsaqué perguntou? (2Rs 18:19)','O que Ezequias fez com as cartas? (2Rs 19:14)'],
 read:'Leiam 2 Reis 19:14-19 e Filipenses 4:6-7. Perguntem: que "carta de ameaça" eu preciso estender diante do Senhor hoje?',
 estudo:{
  leitura:'Números 21:4-9; 2 Reis 18–19; 2 Crônicas 32:1-23; Isaías 36–37; Salmo 46; João 3:14-15; Filipenses 4:6-7',
  interpretar:[
   {q:'O que tornava Ezequias diferente dos outros reis?',
    ops:['Confiou no Senhor e tirou até os ídolos "bons"','Aumentou o ouro do templo e fez as pazes com a Assíria','Reinou sobre as doze tribos e reconstruiu Samaria'],
    com:'No Senhor, Deus de Israel, confiou (2Rs 18:5). Quebrou até a serpente de Moisés (2Rs 18:4).', refs:'2Rs 18:3-7'},
   {q:'Qual era a estratégia do Rabsaqué?',
    com:'Fazer o povo duvidar de Deus e do rei: que confiança é essa? Henry: ele tentou convencer os judeus de que resistir não adiantava (2Rs 18:19-35).', refs:'2Rs 18:19-35'},
   {q:'Qual foi o centro da oração de Ezequias?',
    ops:['A glória de Deus diante de todos os reinos','O pedido de um exército maior do que o assírio','A lembrança de tudo o que ele tinha feito de bom'],
    com:'Saberão todos os reinos da terra que só tu és o Senhor Deus (2Rs 19:19).', refs:'2Rs 19:15-19'}
  ],
  comparar:{t:'a oração no aperto', passagens:[
    {ref:'2Rs 19:14', t:'Subiu à Casa do Senhor, e as estendeu Ezequias perante o Senhor.'},
    {ref:'Sl 46:1', t:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.'},
    {ref:'Fp 4:6', t:'As vossas petições sejam em tudo conhecidas diante de Deus.'}],
   q:'O que essas passagens mostram?',
   com:'O lugar certo para levar a ameaça é diante de Deus, em oração.'},
  cristo:'Ezequias quebrou a serpente de bronze porque o povo a adorava no lugar de Deus. Jesus explicou o que ela significava: o Filho do Homem seria levantado na cruz, para que todo o que nele crê tenha a vida eterna (Jo 3:14-15). E o livramento de Jerusalém naquela noite antecipa a vitória maior: em Cristo, o último inimigo, a morte, é vencido (1Co 15:26,57).',
  aplicar:['Escreva num papel o que está ameaçando você e "estenda diante do Senhor" em oração.','Há algo bom na sua vida que virou ídolo, como a serpente de bronze?']
 }});

/* ===================== 2Rs 20 ===================== */
CAPS.push({...ERA, id:'r2-14', title:'2 Reis 20: a doença de Ezequias e os mensageiros da Babilônia', ref:'2Rs 20',
 scenes:[
  {place:'Vi as tuas lágrimas', ref:'2Rs 20:1-7', bg:'palacio', cue:'luto', flags:{trono:false, gente:[{...EZEQ, x:160, ex:'chora'},{...ISAIAS, x:240}]},
   hot:[{n:'doenca',x:300,y:240,label:'Quinze anos'}], beats:[
    {who:'Isaías', t:'Assim diz o Senhor: Põe em ordem a tua casa, porque morrerás e não viverás.', ref:'2Rs 20:1'},
    {who:'Ezequias', t:'Ah! Senhor, sê servido de te lembrar de que andei diante de ti em verdade e com coração perfeito e fiz o que era bom aos teus olhos.', ref:'2Rs 20:3'},
    {nar:'E chorou Ezequias muitíssimo. Antes que Isaías saísse do meio do pátio, o Senhor lhe disse: volta e dize a Ezequias: ouvi a tua oração e vi as tuas lágrimas; eis que eu te sararei; e acrescentarei aos teus dias quinze anos.', ref:'2Rs 20:3-6'},
    {game:'lacuna', w:'lágrimas', ops:['ofertas','vitórias']},
    {game:'texto', q:'Quantos anos Deus acrescentou à vida de Ezequias?', ops:['Quinze','Cinco','Quarenta'], ref:'2Rs 20:6', tip:'Junto com a promessa de livrar a cidade.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A sombra voltou dez graus', ref:'2Rs 20:8-11', bg:'portas', cue:'alianca', flags:{gente:[{...EZEQ, x:170},{...ISAIAS, x:240}]},
   hot:[{n:'sombra',x:300,y:240,label:'O relógio de Acaz'}], beats:[
    {nar:'Ezequias pediu um sinal. Isaías perguntou: andará a sombra dez graus para frente, ou voltará dez graus para trás? Ezequias escolheu que voltasse.', ref:'2Rs 20:8-10'},
    {nar:'Então, o profeta Isaías clamou ao Senhor; e fez voltar a sombra dez graus atrás, pelos graus que já tinha descido no relógio de Acaz.', ref:'2Rs 20:11'},
    {game:'lacuna', w:'sombra', ops:['chuva','nuvem']},
    {game:'texto', q:'Por que Ezequias escolheu que a sombra voltasse?', ops:['Avançar seria comum; voltar só Deus faria','Porque gostava da noite','Porque o relógio estava quebrado'], ref:'2Rs 20:10', tip:'Um sinal que ninguém poderia fingir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Tudo quanto há em minha casa viram', ref:'2Rs 20:12-21', bg:'palacio', cue:'luto', flags:{tesouro:true, gente:[{...EZEQ, x:140},{id:'mensageiro',nm:'Mensageiro babilônio',r:'laE',x:210},{...ISAIAS, x:280}]},
   hot:[{n:'babilonia2',x:300,y:240,label:'Merodaque-Baladã'}], beats:[
    {nar:'Merodaque-Baladã, rei de Babilônia, mandou cartas e um presente a Ezequias. Ezequias mostrou aos mensageiros toda a casa do seu tesouro, a prata, o ouro, as especiarias e o arsenal.', ref:'2Rs 20:12-13'},
    {who:'Ezequias', t:'Tudo quanto há em minha casa viram; coisa nenhuma há nos meus tesouros que eu lhes não mostrasse.', ref:'2Rs 20:15'},
    {game:'lacuna', w:'tesouros', ops:['templos','campos']},
    {who:'Isaías', t:'Eis que vêm dias em que tudo quanto houver em tua casa, e o que entesouraram teus pais até ao dia de hoje, será levado a Babilônia.', ref:'2Rs 20:17'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Põe em ordem a tua casa','Ezequias chora e ora','Vi as tuas lágrimas','A sombra volta dez graus','Os mensageiros de Babilônia','Tudo será levado a Babilônia'], ref:'2Rs 20', done:'Deus ouviu as lágrimas e deu vida; mas o orgulho de mostrar os tesouros abriu a porta para o futuro exílio.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ouvi a tua oração e vi as tuas lágrimas; eis que eu te sararei', ref:'2Rs 20:5'}
  ]}
 ],
 notes:{
  doenca:{tipo:'teo', t:'Quinze anos', p:['Henry observa que Ezequias ficou doente para morrer no mesmo ano em que o rei da Assíria cercou Jerusalém. Ele virou o rosto para a parede e orou (2Rs 20:2).','Deus respondeu antes que Isaías saísse do pátio: ouvi, vi as tuas lágrimas, eu te sararei (2Rs 20:4-5). Mandou uma pasta de figos sobre a úlcera: Deus usa meios simples (2Rs 20:7). O cântico de Ezequias curado está em Isaías 38.'], src:'2Rs 20:1-7; Is 38; Tg 5:15-16; Matthew Henry, Comentário sobre 2 Reis 20.'},
  sombra:{tipo:'hist', t:'O relógio de Acaz', p:['O "relógio de Acaz" era provavelmente uma escada em que a sombra do sol descia degrau por degrau (Is 38:8). A sombra voltar era impossível pela natureza.','Acaz tinha recusado um sinal de Deus (Is 7:12); o filho dele pediu e recebeu um, nos degraus que o pai construíra. O Deus que criou o sol governa até a sua sombra.'], src:'2Rs 20:8-11; Is 7:10-14; 38:7-8; Js 10:12-13.'},
  babilonia2:{tipo:'teo', t:'Merodaque-Baladã', p:['Merodaque-Baladã lutava pela independência de Babilônia contra a Assíria e procurava aliados; os textos assírios também o citam. A visita parecia elogio, mas era política (2Rs 20:12).','Henry nota que Ezequias mostrou os tesouros, o arsenal e outras provas da sua riqueza e poder. Crônicas diz que Deus o deixou para provar o que havia no seu coração (2Cr 32:31). Isaías anunciou que tudo iria para Babilônia, mais de cem anos antes de acontecer (2Rs 20:17; 24:13).'], src:'2Rs 20:12-19; 24:13; 2Cr 32:24-31; Is 39; Matthew Henry, Comentário sobre 2 Reis 20.'}
 },
 endTitle:'Lágrimas, sombra e tesouros', endText:'Ezequias ficou doente para morrer, e Isaías disse: põe em ordem a tua casa. Ezequias virou o rosto para a parede, orou e chorou muito. Antes que Isaías saísse do pátio, Deus mandou dizer: ouvi a tua oração e vi as tuas lágrimas; vou acrescentar quinze anos à tua vida. Como sinal, a sombra voltou dez degraus no relógio de Acaz. Depois, mensageiros de Babilônia vieram visitar o rei, e Ezequias mostrou todos os seus tesouros. Isaías avisou: tudo isso um dia será levado a Babilônia.',
 events:[['Põe em ordem a tua casa','2Rs 20:1'],['Ezequias chora e ora','2Rs 20:3'],['Vi as tuas lágrimas','2Rs 20:5'],['A sombra volta dez graus','2Rs 20:11'],['Os mensageiros de Babilônia','2Rs 20:12'],['Tudo será levado a Babilônia','2Rs 20:17']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A oração da fé salvará o doente, e o Senhor o levantará.','Tg 5:15'],['Não ajunteis tesouros na terra, onde a traça e a ferrugem tudo consomem.','Mt 6:19'],['Deus resiste aos soberbos, dá, porém, graça aos humildes.','Tg 4:6']]},
 promessa:{t:'Deus vê as lágrimas e ouve a oração', ref:'2Rs 20:5'},
 versiculo:{v:'Ouvi a tua oração e vi as tuas lágrimas; eis que eu te sararei', ref:'2Rs 20:5'},
 conversa:['O que Isaías disse a Ezequias doente? (2Rs 20:1)','O que Deus viu e ouviu? (2Rs 20:5)','O que Ezequias mostrou aos mensageiros? (2Rs 20:13)'],
 read:'Leiam 2 Reis 20:1-6 e Tiago 5:13-16. Perguntem: eu levo as minhas lágrimas a Deus?',
 estudo:{
  leitura:'2 Reis 20; 2 Crônicas 32:24-33; Isaías 38–39; Salmo 56:8; Mateus 6:19-21; Tiago 4:6; 5:13-16',
  interpretar:[
   {q:'O que Deus fez com a oração e as lágrimas de Ezequias?',
    ops:['Ouviu, viu e acrescentou quinze anos','Ouviu, mas disse que já era tarde','Não respondeu até que Isaías orasse'],
    com:'Ouvi a tua oração e vi as tuas lágrimas; eis que eu te sararei (2Rs 20:5).', refs:'2Rs 20:1-6; Sl 56:8'},
   {q:'Por que o sinal da sombra era especial?',
    com:'Avançar seria comum; voltar era contra a natureza, só Deus faria (2Rs 20:10). O filho de Acaz recebeu o sinal que o pai recusou.', refs:'2Rs 20:8-11; Is 7:12'},
   {q:'O que estava errado em mostrar os tesouros?',
    ops:['Orgulho: Ezequias exibiu a sua glória, não a de Deus','Imprudência: os tesouros eram do Egito, não de Ezequias','Mentira: as salas estavam vazias, e ele fingiu ser rico'],
    com:'Deus o desamparou, para tentá-lo, para saber tudo o que havia no seu coração (2Cr 32:31).', refs:'2Rs 20:12-19; 2Cr 32:25-31'}
  ],
  comparar:{t:'as lágrimas diante de Deus', passagens:[
    {ref:'2Rs 20:5', t:'Ouvi a tua oração e vi as tuas lágrimas.'},
    {ref:'Sl 56:8', t:'Põe as minhas lágrimas no teu odre.'},
    {ref:'Ap 21:4', t:'E Deus limpará de seus olhos toda lágrima.'}],
   q:'O que essas passagens mostram?',
   com:'Deus vê e guarda as lágrimas do seu povo, e um dia as enxugará todas.'},
  cristo:'Deus ouviu as lágrimas de Ezequias e deu-lhe mais quinze anos, mas ele acabou morrendo. Jesus, nos dias da sua carne, orou com forte clamor e lágrimas (Hb 5:7), venceu a morte e dá vida eterna. Ezequias mostrou os seus tesouros a Babilônia; em Cristo temos um tesouro que não se perde nem é levado por ninguém (Mt 6:20; 1Pe 1:4).',
  aplicar:['Leve a Deus uma dor de hoje com sinceridade, como Ezequias fez.','Antes de "mostrar os seus tesouros", pergunte: estou buscando a minha glória ou a de Deus?']
 }});

/* ===================== 2Rs 21 ===================== */
CAPS.push({...ERA, id:'r2-15', title:'2 Reis 21: Manassés', ref:'2Rs 21',
 scenes:[
  {place:'Conforme as abominações', ref:'2Rs 21:1-9', bg:'mispe', cue:'luto', flags:{altares:true, noite:true, gente:[{id:'manasses',nm:'Manassés',r:'laB',x:200}]},
   hot:[{n:'manasses',x:300,y:240,label:'Cinquenta e cinco anos'}], beats:[
    {nar:'Manassés tinha doze anos quando começou a reinar e reinou cinquenta e cinco anos em Jerusalém. E fez o que era mau aos olhos do Senhor, conforme as abominações das nações.', ref:'2Rs 21:1-2'},
    {game:'lacuna', w:'abominações', ops:['batalhas','riquezas']},
    {nar:'Reedificou os altos que Ezequias destruíra, levantou altares a Baal, adorou todo o exército dos céus e até pôs uma imagem de Aserá na Casa do Senhor; fez passar o filho pelo fogo e consultou adivinhos.', kid:'Ele reconstruiu os altares dos ídolos que o pai tinha derrubado, adorou as estrelas, pôs um ídolo dentro do templo e seguiu os costumes cruéis e a feitiçaria dos povos pagãos.', ref:'2Rs 21:3-7'},
    {game:'texto', q:'O que Manassés desfez?', ops:['A reforma de Ezequias, seu pai','O muro de Jerusalém','O palácio de Salomão'], ref:'2Rs 21:3', tip:'O filho do rei mais fiel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como quem limpa uma tigela', ref:'2Rs 21:10-18', bg:'templo', cue:'luto', flags:{gente:[{id:'profeta',nm:'Profeta',k:'old',r:'laA',x:200}]},
   hot:[{n:'tigela',x:300,y:240,label:'Sangue inocente'}], beats:[
    {nar:'O Senhor falou pelos profetas: farei vir tal mal sobre Jerusalém e Judá, que qualquer que o ouvir lhe ficarão retinindo ambos os ouvidos. Limparei Jerusalém como quem limpa uma tigela.', ref:'2Rs 21:10-13'},
    {game:'lacuna', w:'tigela', ops:['casa','espada']},
    {nar:'Manassés também derramou muitíssimo sangue inocente, até que encheu Jerusalém de um ao outro extremo.', ref:'2Rs 21:16'},
    {game:'texto', q:'Que imagem Deus usou para o juízo de Jerusalém?', ops:['Uma tigela limpa e virada de boca para baixo','Um fogo pequeno','Uma árvore florida'], ref:'2Rs 21:13', tip:'Nada ficaria dentro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Então conheceu Manassés', ref:'2Cr 33:10-20; 2Rs 21:19-26', bg:'prisao', cue:'alianca', flags:{gente:[{id:'manasses',nm:'Manassés',r:'laB',x:200,ex:'chora'}]},
   hot:[{n:'arrependimento',x:300,y:240,label:'Até o pior dos reis'}], beats:[
    {nar:'Crônicas conta que os assírios levaram Manassés preso com ganchos para Babilônia. Na angústia, ele orou e se humilhou muito perante o Deus de seus pais; Deus ouviu a sua súplica e o trouxe de volta a Jerusalém. Então, conheceu Manassés que o Senhor era Deus.', ref:'2Cr 33:11-13'},
    {game:'lacuna', w:'humilhou', ops:['vingou','escondeu']},
    {nar:'Depois dele, o filho Amom fez o mal como o pai e foi morto pelos seus servos; e o povo fez rei a Josias, filho de Amom.', ref:'2Rs 21:19-24'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Manassés começa a reinar aos 12 anos','Reconstrói os altares dos ídolos','Os profetas anunciam o juízo','Sangue inocente em Jerusalém','Manassés é levado preso e se humilha','Josias se torna rei'], ref:'2Rs 21; 2Cr 33', done:'O reinado mais longo foi o mais escuro, mas nem Manassés estava longe demais para a graça de Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Então, conheceu Manassés que o Senhor era Deus', ref:'2Cr 33:13'}
  ]}
 ],
 notes:{
  manasses:{tipo:'hist', t:'Cinquenta e cinco anos', p:['Manassés reinou cerca de 55 anos (c. 697–642 a.C.), o reinado mais longo de Judá, como vassalo da Assíria; o seu nome aparece nas listas de reis que pagavam tributo a Esar-Hadom e Assurbanipal.','Henry diz que Manassés fez muita maldade aos olhos do Senhor, como se fosse de propósito para provocá-lo. Reconstruiu tudo o que Ezequias tinha derrubado e pôs um ídolo no próprio templo (2Rs 21:3-7).'], src:'2Rs 21:1-9; 2Cr 33:1-9; Matthew Henry, Comentário sobre 2 Reis 21.'},
  tigela:{tipo:'teo', t:'Sangue inocente', p:['A tradição judaica diz que Isaías foi morto no tempo de Manassés; Hebreus fala de fiéis serrados ao meio (Hb 11:37). O texto diz que ele encheu Jerusalém de sangue inocente (2Rs 21:16).','Por causa de Manassés, o juízo sobre Judá ficou decidido, mesmo depois da reforma de Josias (2Rs 23:26; 24:3-4). O pecado de um líder pesa sobre gerações.'], src:'2Rs 21:10-18; 23:26; 24:3-4; Jr 15:4; Hb 11:37.'},
  arrependimento:{tipo:'teo', t:'Até o pior dos reis', p:['Reis não conta o arrependimento, mas Crônicas sim: preso em Babilônia, Manassés se humilhou, orou, foi ouvido e voltou; tirou os ídolos do templo e restaurou o altar do Senhor (2Cr 33:11-16). Henry nota que ele foi de mal a pior até ser levado cativo a Babilônia.','A graça de Deus alcançou o rei mais perverso de Judá. Paulo diria: Cristo veio salvar os pecadores, dos quais eu sou o principal (1Tm 1:15).'], src:'2Rs 21:17-26; 2Cr 33:10-20; Lc 15:20-24; 1Tm 1:15-16; Matthew Henry, Comentário sobre 2 Reis 21.'}
 },
 endTitle:'Nem o pior está longe demais', endText:'Manassés tinha doze anos quando começou a reinar, e reinou 55 anos. Foi o pior rei de Judá: reconstruiu os altares dos ídolos que o pai, Ezequias, tinha derrubado, pôs um ídolo dentro do templo, praticou feitiçaria e derramou muito sangue inocente. Deus avisou pelos profetas que limparia Jerusalém como quem limpa uma tigela. Mas Crônicas conta que, levado preso a Babilônia, Manassés se humilhou e orou, e Deus o ouviu e o trouxe de volta. Então Manassés conheceu que o Senhor é Deus.',
 events:[['Rei aos doze anos','2Rs 21:1'],['Os altares reconstruídos','2Rs 21:3'],['Um ídolo no templo','2Rs 21:7'],['Como quem limpa uma tigela','2Rs 21:13'],['Sangue inocente','2Rs 21:16'],['Manassés se humilha','2Cr 33:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo Jesus veio ao mundo para salvar os pecadores, dos quais eu sou o principal.','1Tm 1:15'],['Haverá alegria no céu por um pecador que se arrepende.','Lc 15:7'],['Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar.','1Jo 1:9']]},
 promessa:{t:'Deus ouve quem se humilha', ref:'2Cr 33:12-13'},
 versiculo:{v:'Então, conheceu Manassés que o Senhor era Deus', ref:'2Cr 33:13'},
 conversa:['Quantos anos Manassés tinha quando começou a reinar? (2Rs 21:1)','O que ele pôs no templo? (2Rs 21:7)','O que aconteceu quando ele se humilhou? (2Cr 33:12-13)'],
 read:'Leiam 2 Crônicas 33:10-16 e 1 Timóteo 1:15-16. Perguntem: existe alguém que eu acho "longe demais" de Deus?',
 estudo:{
  leitura:'2 Reis 21; 23:26; 24:3-4; 2 Crônicas 33; Jeremias 15:4; Lucas 15:11-24; 1 Timóteo 1:12-16',
  interpretar:[
   {q:'Por que Manassés foi o pior rei de Judá?',
    ops:['Desfez a reforma do pai e encheu Jerusalém de ídolos e sangue','Perdeu a guerra contra a Assíria e entregou o templo ao inimigo','Dividiu o reino em dois e fugiu com o ouro para o Egito'],
    com:'Henry: fez muita maldade, como se fosse de propósito para provocar o Senhor (2Rs 21:2-16).', refs:'2Rs 21:2-16'},
   {q:'Que consequência o pecado dele trouxe?',
    com:'O juízo sobre Jerusalém ficou decidido; mesmo a reforma de Josias não o anulou (2Rs 23:26; 24:3-4).', refs:'2Rs 21:10-15; 23:26; 24:3-4'},
   {q:'O que o arrependimento de Manassés ensina?',
    ops:['Que ninguém está longe demais para a graça de Deus','Que o perdão apaga todas as consequências do pecado','Que só um rei pode ser perdoado de pecados tão grandes'],
    com:'Deus se aplacou para com ele, e ouviu a sua súplica (2Cr 33:13).', refs:'2Cr 33:10-16; 1Tm 1:15-16'}
  ],
  comparar:{t:'o pior dos pecadores', passagens:[
    {ref:'2Cr 33:12', t:'Humilhou-se muito perante o Deus de seus pais.'},
    {ref:'Lc 15:20', t:'Correndo, lançou-se-lhe ao pescoço, e o beijou.'},
    {ref:'1Tm 1:16', t:'Para que em mim, que sou o principal, Jesus Cristo mostrasse toda a sua longanimidade.'}],
   q:'O que essas passagens mostram?',
   com:'O Deus que recebeu Manassés é o Pai que corre para o filho pródigo e o Salvador que alcançou Paulo.'},
  cristo:'Manassés fez mais mal do que qualquer rei de Judá, e mesmo assim Deus o ouviu quando ele se humilhou. A cruz de Jesus mostra até onde vai essa graça: Cristo veio salvar pecadores, até o principal deles (1Tm 1:15). O sangue inocente que Manassés derramou trouxe juízo; o sangue inocente de Jesus traz perdão a quem se arrepende (Hb 12:24).',
  aplicar:['Ore por alguém que parece "longe demais" de Deus.','Se você carrega um pecado grande, leve-o hoje a Jesus: ele recebe quem se humilha.']
 }});

/* ===================== 2Rs 22–23 ===================== */
CAPS.push({...ERA, id:'r2-16', title:'2 Reis 22–23: Josias e o livro da lei achado', ref:'2Rs 22–23',
 scenes:[
  {place:'Achei o livro da Lei', ref:'2Rs 22:1-13', bg:'templo', cue:'alianca', flags:{construcao:true, gente:[{id:'hilquias',nm:'Hilquias',k:'old',r:'laA',x:160},{...JOSIAS, x:240}]},
   hot:[{n:'livro',x:300,y:240,label:'No décimo oitavo ano'}], beats:[
    {nar:'Josias tinha oito anos quando começou a reinar. E fez o que era reto aos olhos do Senhor e não se apartou dele nem para a direita nem para a esquerda. No décimo oitavo ano, mandou reparar a Casa do Senhor.', ref:'2Rs 22:1-3'},
    {who:'Hilquias', t:'Achei o livro da Lei na Casa do Senhor.', ref:'2Rs 22:8'},
    {game:'lacuna', w:'livro', ops:['ouro','altar']},
    {nar:'Safã leu o livro perante o rei. E sucedeu que, tendo o rei ouvido as palavras do livro da Lei, rasgou as suas vestes.', ref:'2Rs 22:10-11'},
    {game:'texto', q:'Como Josias reagiu ao ouvir a lei?', ops:['Rasgou as vestes, quebrantado','Mandou guardar o livro','Ficou com raiva de Hilquias'], ref:'2Rs 22:11', tip:'A Palavra tocou o coração do rei.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A profetisa Hulda', ref:'2Rs 22:14 – 23:3', bg:'templo', cue:'alianca', flags:{gente:[{id:'hulda',nm:'Hulda',k:'woman',r:'laE',x:160},{...JOSIAS, x:240}]},
   hot:[{n:'hulda',x:300,y:240,label:'Porquanto o teu coração se enterneceu'}], beats:[
    {who:'Hulda', t:'Porquanto o teu coração se enterneceu, e te humilhaste perante o Senhor... também eu te ouvi, diz o Senhor.', ref:'2Rs 22:19'},
    {game:'lacuna', w:'enterneceu', ops:['endureceu','alegrou']},
    {nar:'O rei subiu à Casa do Senhor com todo o povo, desde o menor até o maior, leu aos ouvidos deles todas as palavras do livro e fez aliança perante o Senhor, para andarem com o Senhor de todo o coração.', ref:'2Rs 23:2-3'},
    {game:'texto', q:'O que Josias fez com o livro depois de ouvir?', ops:['Leu para todo o povo e fez aliança','Escondeu no palácio','Mandou para Babilônia'], ref:'2Rs 23:2-3', tip:'A Palavra foi para todos.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Com todo o seu coração', ref:'2Rs 23:4-30', bg:'bezerros', cue:'alianca', flags:{rachado:true, gente:[{...JOSIAS, x:200}]},
   hot:[{n:'reforma',x:300,y:240,label:'A Páscoa e Megido'}], beats:[
    {nar:'Josias tirou do templo os objetos de Baal, derrubou os altos, profanou Tofete e foi até Betel, onde derrubou o altar de Jeroboão, conforme a palavra que o homem de Deus anunciara. E celebrou uma Páscoa como não se fizera desde os juízes.', ref:'2Rs 23:4-22'},
    {nar:'E, antes dele, não houve rei semelhante, que se convertesse ao Senhor com todo o seu coração, e com toda a sua alma, e com todas as suas forças, conforme toda a Lei de Moisés.', ref:'2Rs 23:25'},
    {game:'lacuna', w:'coração', ops:['exército','tesouro']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Josias reina aos oito anos','O templo é reparado','Achei o livro da Lei','O rei rasga as vestes','A aliança com todo o povo','A Páscoa e a reforma até Betel'], ref:'2Rs 22–23', done:'Quando a Palavra foi achada e ouvida, um rei se converteu de todo o coração e o povo voltou ao Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Se convertesse ao Senhor com todo o seu coração, e com toda a sua alma', ref:'2Rs 23:25'}
  ]}
 ],
 notes:{
  livro:{tipo:'teo', t:'No décimo oitavo ano', p:['Josias começou a buscar a Deus jovem (2Cr 34:3) e, aos 26 anos, mandou reparar o templo (2Rs 22:3). Henry diz que, ao reparar o templo, o livro da lei foi achado e levado ao rei. Muitos pensam que era Deuteronômio, perdido durante os anos de Manassés.','Ao ouvir as maldições contra a idolatria, o rei rasgou as vestes (2Rs 22:11; Dt 28). A Palavra ficou esquecida dentro da própria casa de Deus.'], src:'Dt 28; 31:24-26; 2Rs 22:1-13; 2Cr 34:3,14-19; Matthew Henry, Comentário sobre 2 Reis 22.'},
  hulda:{tipo:'hist', t:'Porquanto o teu coração se enterneceu', p:['Hulda morava em Jerusalém, na segunda parte da cidade; o rei mandou consultar a ela, mesmo com Jeremias e Sofonias vivos (2Rs 22:14; Jr 1:2; Sf 1:1).','Ela confirmou o juízo sobre Jerusalém, mas disse que Josias seria poupado de vê-lo, porque se humilhou (2Rs 22:15-20). O rei leu o livro a todo o povo e renovou a aliança (2Rs 23:1-3).'], src:'2Rs 22:14 – 23:3; 2Cr 34:22-33; Jr 1:2; Sf 1:1.'},
  reforma:{tipo:'teo', t:'A Páscoa e Megido', p:['Em Betel, Josias queimou ossos sobre o altar de Jeroboão, cumprindo ao pé da letra a profecia do homem de Deus, cerca de 300 anos antes, que tinha anunciado o seu nome (1Rs 13:2; 2Rs 23:15-16).','Mesmo com a melhor reforma, o juízo não foi anulado, por causa de Manassés (2Rs 23:26). Josias morreu em Megido, enfrentando Faraó Neco (2Rs 23:29). Jeremias lamentou por ele (2Cr 35:25).'], src:'1Rs 13:2; 2Rs 23; 2Cr 35; Jr 22:15-16.'}
 },
 endTitle:'A Palavra achada', endText:'Josias começou a reinar aos oito anos e andou no caminho do Senhor sem se desviar. Quando mandou reparar o templo, o sacerdote Hilquias achou o livro da Lei, esquecido ali. Ao ouvir a leitura, o rei rasgou as vestes. A profetisa Hulda disse que Deus o ouvira porque o seu coração se quebrantou. Josias leu o livro a todo o povo e fez aliança com o Senhor. Tirou os ídolos do templo, derrubou o altar de Betel, como o homem de Deus anunciara, e celebrou uma grande Páscoa. Nenhum rei se converteu ao Senhor de todo o coração como ele.',
 events:[['Rei aos oito anos','2Rs 22:1'],['O templo é reparado','2Rs 22:5'],['Achei o livro da Lei','2Rs 22:8'],['O rei rasga as vestes','2Rs 22:11'],['A aliança com o povo','2Rs 23:3'],['A Páscoa de Josias','2Rs 23:22']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Toda Escritura divinamente inspirada é proveitosa para ensinar, para redarguir, para corrigir.','2Tm 3:16'],['Porque a palavra de Deus é viva, e eficaz, e mais penetrante do que qualquer espada.','Hb 4:12'],['Amarás o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu pensamento.','Mt 22:37']]},
 promessa:{t:'Deus ouve o coração que se quebranta diante da sua Palavra', ref:'2Rs 22:19'},
 versiculo:{v:'Se convertesse ao Senhor com todo o seu coração, e com toda a sua alma', ref:'2Rs 23:25'},
 conversa:['O que Hilquias achou no templo? (2Rs 22:8)','O que o rei fez ao ouvir o livro? (2Rs 22:11)','Como Josias se converteu ao Senhor? (2Rs 23:25)'],
 read:'Leiam 2 Reis 22:8-13 e 23:1-3. Perguntem: a Bíblia está "esquecida" em algum canto da minha vida?',
 estudo:{
  leitura:'Deuteronômio 6:4-9; 28; 1 Reis 13:1-3; 2 Reis 22–23; 2 Crônicas 34–35; Neemias 8:1-12; 2 Timóteo 3:14-17; Hebreus 4:12',
  interpretar:[
   {q:'Por que o livro da lei estava perdido?',
    ops:['Foi esquecido nos anos de idolatria de Manassés e Amom','Foi levado para a Babilônia no tempo do rei Ezequias','Foi escondido por Salomão numa parede secreta do templo'],
    com:'Henry: ao reparar o templo, o livro da lei foi achado e levado ao rei (2Rs 22:8).', refs:'2Rs 21; 22:8'},
   {q:'O que a reação de Josias ensina sobre ouvir a Palavra?',
    com:'Ele não só ouviu: rasgou as vestes, buscou a Deus, leu para o povo e obedeceu (2Rs 22:11-13; 23:1-3).', refs:'2Rs 22:11-20; 23:1-3; Tg 1:22'},
   {q:'Por que, mesmo assim, o juízo sobre Judá não foi anulado?',
    ops:['Por causa das provocações de Manassés','Porque Josias parou a reforma pela metade','Porque a Babilônia já tinha partido'],
    com:'Contudo, o Senhor se não demoveu do ardor da sua grande ira... por todas as provocações de Manassés (2Rs 23:26).', refs:'2Rs 23:26-27'}
  ],
  comparar:{t:'a Palavra lida ao povo', passagens:[
    {ref:'2Rs 23:2', t:'E leu aos ouvidos deles todas as palavras do livro do concerto.'},
    {ref:'Ne 8:8', t:'E leram o livro, na Lei de Deus, e declarando e explicando o sentido.'},
    {ref:'Lc 4:21', t:'Hoje, se cumpriu esta Escritura em vossos ouvidos.'}],
   q:'O que essas passagens mostram?',
   com:'Nos grandes recomeços do povo de Deus, a Palavra é lida e obedecida; em Jesus, ela se cumpre.'},
  cristo:'Josias amou ao Senhor de todo o coração, alma e forças, mais que qualquer rei, mas morreu, e o juízo veio. Jesus cumpriu o grande mandamento perfeitamente (Mt 22:37) e levou sobre si o juízo que a lei anunciava (Gl 3:13). Ele é a Palavra viva que não se perde (Jo 1:14), e no caminho de Emaús abriu as Escrituras mostrando que tudo falava dele (Lc 24:27).',
  aplicar:['"Ache o livro": separe um horário fixo para ler a Bíblia esta semana.','Quando a Palavra mostrar um pecado, responda como Josias: com quebrantamento e mudança.']
 }});

/* ===================== 2Rs 24:1 – 25:26 ===================== */
CAPS.push({...ERA, id:'r2-17', title:'2 Reis 24–25: a queda de Jerusalém', ref:'2Rs 24:1 – 25:26',
 scenes:[
  {place:'Por mandado do Senhor', ref:'2Rs 24', bg:'estrada', cue:'luto', flags:{gente:POVO},
   hot:[{n:'deportacoes',x:300,y:240,label:'605, 597 e 586 a.C.'}], beats:[
    {nar:'Nos dias de Jeoaquim, subiu Nabucodonosor, rei de Babilônia. E, certamente, conforme o mandado do Senhor, assim sucedeu a Judá, para o afastar de diante da sua face, por causa dos pecados de Manassés.', ref:'2Rs 24:1-3'},
    {nar:'Depois, Nabucodonosor levou a Babilônia o rei Joaquim, os príncipes, os valentes e todos os artífices, e os tesouros da Casa do Senhor, como Isaías anunciara a Ezequias. E fez rei a Zedequias.', ref:'2Rs 24:12-17'},
    {game:'lacuna', w:'Babilônia', ops:['Assíria','Egito']},
    {game:'texto', q:'Segundo o texto, por que Judá caiu?', ops:['Por mandado do Senhor, por causa dos pecados de Manassés','Porque Babilônia era mais forte que Deus','Por acaso'], ref:'2Rs 24:3-4', tip:'O texto dá a causa.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Queimou a Casa do Senhor', ref:'2Rs 25:1-21', bg:'luto', cue:'luto', flags:{gente:[{id:'zedequias',nm:'Zedequias',r:'laB',x:200}]},
   hot:[{n:'queda2',x:300,y:240,label:'Nove de Abe'}], beats:[
    {nar:'Nabucodonosor cercou Jerusalém. A fome apertou, e o muro foi rompido. Zedequias fugiu, foi alcançado nas campinas de Jericó e levado a Ribla; mataram os seus filhos diante dele, vazaram-lhe os olhos e o levaram a Babilônia.', kid:'Nabucodonosor cercou Jerusalém, e houve muita fome. O muro foi derrubado. O rei Zedequias fugiu, mas foi preso e levado cego para Babilônia.', ref:'2Rs 25:1-7'},
    {nar:'Nebuzaradã queimou a Casa do Senhor, e a casa do rei, e todas as casas de Jerusalém, e derrubou os muros. Assim, Judá foi levado preso para fora da sua terra.', ref:'2Rs 25:9-10,21'},
    {game:'lacuna', w:'preso', ops:['rico','livre']},
    {game:'rota', map:'crescente', at:'canaa', stops:['damasco','babel'], prompt:'Siga o caminho dos exilados de Judá: de Jerusalém para o norte, passando por Ribla, perto de Damasco, e descendo pelo Eufrates até Babilônia.', ref:'2Rs 25:6-7,20-21',
     legs:['Pela rota do Crescente Fértil, ao longo do Eufrates.'], refs:['2Rs 25:6,20','2Rs 25:7,21'], tips:['Ribla ficava ao norte de Damasco, no vale do Orontes.','A cidade de Nabucodonosor.'],
     done:'O caminho de Abraão, que saiu de Ur para a terra prometida, foi refeito ao contrário: o povo voltou para a Mesopotâmia como cativo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Gedalias em Mispa', ref:'2Rs 25:22-26', bg:'mispe', cue:'luto', flags:{gente:[{id:'gedalias',nm:'Gedalias',r:'laC',x:200}]},
   hot:[{n:'gedalias',x:300,y:240,label:'Os pobres da terra'}], beats:[
    {nar:'Nabucodonosor deixou os mais pobres da terra como vinhateiros e lavradores e pôs sobre eles Gedalias, em Mispa. Gedalias disse: não temais, habitai na terra, servi ao rei de Babilônia, e bem vos irá. Mas Ismael o matou, e o povo fugiu para o Egito.', ref:'2Rs 25:12,22-26'},
    {game:'lacuna', w:'Egito', ops:['Moabe','Edom']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Nabucodonosor sobe contra Judá','Joaquim é levado a Babilônia','Zedequias se rebela','O muro de Jerusalém é rompido','O templo é queimado','Gedalias governa em Mispa'], ref:'2Rs 24–25', done:'Tudo o que os profetas avisaram aconteceu. Mas o livro ainda não terminou.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Assim, Judá foi levado preso para fora da sua terra', ref:'2Rs 25:21'}
  ]}
 ],
 notes:{
  deportacoes:{tipo:'hist', t:'605, 597 e 586 a.C.', p:['Babilônia levou Judá em três etapas: em 605 a.C. (com Daniel), em 597 a.C. (com o rei Joaquim e Ezequiel) e em 586 a.C., quando Jerusalém foi destruída (Dn 1:1-6; 2Rs 24:14-16; 25:8-11; Ez 1:2).','As Crônicas Babilônicas registram que Nabucodonosor tomou "a cidade de Judá" no mês de adar de 597 a.C. e pôs um rei da sua escolha, como 2 Reis conta.'], src:'2Rs 24; Dn 1:1-6; Ez 1:2; Jr 52:28-30; Crônicas Babilônicas.'},
  queda2:{tipo:'teo', t:'Nove de Abe', p:['Henry observa que a cidade e o templo foram queimados, e provavelmente a arca dentro dele. Os objetos de bronze, as colunas Jaquim e Boaz e o mar de fundição foram quebrados e levados (2Rs 25:13-17).','A data da destruição ainda é lembrada pelos judeus com jejum (Tishá Beav). Lamentações chora a cidade: como está sentada solitária (Lm 1:1). Jeremias tinha avisado por quarenta anos (Jr 25:3-11).'], src:'2Rs 25:1-21; Jr 25:3-11; 39; 52; Lm 1:1; Matthew Henry, Comentário sobre 2 Reis 25.'},
  gedalias:{tipo:'hist', t:'Os pobres da terra', p:['Gedalias era neto de Safã, o escrivão de Josias (2Rs 22:3; 25:22). Uma bula de barro com o nome "Gedalias, que está sobre a casa" foi achada em Laquis.','O assassinato de Gedalias levou os que ficaram a fugir para o Egito, levando Jeremias contra a vontade dele (2Rs 25:25-26; Jr 41–43). Parecia o fim de tudo.'], src:'2Rs 22:3; 25:22-26; Jr 40–43.'}
 },
 endTitle:'Para fora da sua terra', endText:'Nabucodonosor, rei de Babilônia, subiu contra Judá, e a Bíblia diz que isso aconteceu por mandado do Senhor, por causa dos pecados de Manassés. Ele levou o rei Joaquim, os príncipes e os tesouros do templo, como Isaías avisara. Depois, Zedequias se rebelou, e Jerusalém foi cercada. Veio a fome, o muro foi rompido, Zedequias foi preso, e o templo, o palácio e as casas foram queimados. Judá foi levado cativo para Babilônia. Gedalias governou os pobres que ficaram, mas foi morto, e o povo fugiu para o Egito.',
 events:[['Nabucodonosor sobe','2Rs 24:1'],['Joaquim levado a Babilônia','2Rs 24:15'],['Zedequias se rebela','2Rs 24:20'],['O muro é rompido','2Rs 25:4'],['O templo é queimado','2Rs 25:9'],['Judá vai para o exílio','2Rs 25:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Jerusalém, Jerusalém, que matas os profetas... quantas vezes quis eu ajuntar os teus filhos.','Mt 23:37'],['Não ficará aqui pedra sobre pedra que não seja derribada.','Mt 24:2'],['Derribai este templo, e em três dias o levantarei.','Jo 2:19']]},
 promessa:{t:'A palavra de Deus se cumpre, no juízo e na esperança', ref:'2Rs 24:2; Jr 29:10-11'},
 versiculo:{v:'Assim, Judá foi levado preso para fora da sua terra', ref:'2Rs 25:21'},
 conversa:['Quem destruiu Jerusalém? (2Rs 25:8-9)','O que aconteceu com o templo? (2Rs 25:9)','Para onde o povo foi levado? (2Rs 25:21)'],
 read:'Leiam 2 Reis 25:8-12 e Lamentações 3:21-24. Perguntem: onde está a esperança quando tudo parece perdido?',
 estudo:{
  leitura:'2 Reis 24–25; 2 Crônicas 36; Jeremias 25:8-11; 29:10-14; 39; 52; Lamentações 1; 3:19-33; Mateus 23:37 – 24:2',
  interpretar:[
   {q:'Por que Jerusalém caiu?',
    ops:['Por mandado do Senhor, por causa dos pecados acumulados','Por falta de água e de soldados para vigiar os seus muros','Por uma traição do rei do Egito, que era aliado de Judá'],
    com:'Conforme o mandado do Senhor, assim sucedeu a Judá... por causa dos pecados de Manassés (2Rs 24:3).', refs:'2Rs 24:2-4,20; 2Cr 36:15-16'},
   {q:'O que foi perdido em 586 a.C.?',
    com:'O templo, o palácio, os muros, o rei, a terra e os objetos sagrados; Henry pensa que provavelmente até a arca (2Rs 25:9-17).', refs:'2Rs 25:8-21'},
   {q:'A promessa a Davi acabou ali?',
    ops:['Não: o livro ainda termina com Joaquim vivo','Sim: o último rei morreu sem deixar filhos','Sim: Deus deu o trono à casa de Saul'],
    com:'O livro não termina no incêndio, mas com Joaquim tirado da prisão (2Rs 25:27-30).', refs:'2Sm 7:16; 2Rs 25:27-30'}
  ],
  comparar:{t:'a cidade chorada', passagens:[
    {ref:'2Rs 25:9', t:'E queimou a Casa do Senhor, e a casa do rei.'},
    {ref:'Lm 3:22', t:'As misericórdias do Senhor são a causa de não sermos consumidos.'},
    {ref:'Lc 19:41', t:'E, quando ia chegando, vendo a cidade, chorou sobre ela.'}],
   q:'O que essas passagens mostram?',
   com:'Deus julgou Jerusalém, mas as suas misericórdias não acabaram, e Jesus chorou pela cidade.'},
  cristo:'O templo de Salomão foi queimado e o povo saiu da terra. Jesus chorou sobre Jerusalém e anunciou outra destruição (Lc 19:41-44). Mas disse também: derribai este templo, e em três dias o levantarei, falando do seu corpo (Jo 2:19-21). Ele levou o exílio por nós, fora da porta da cidade (Hb 13:12), para nos trazer de volta para Deus.',
  aplicar:['Quando Deus avisa, ouça cedo: Judá teve séculos de avisos.','Leia Lamentações 3:22-23 e agradeça porque as misericórdias de Deus se renovam a cada manhã.']
 }});

/* ===================== 2Rs 25:27-30 ===================== */
CAPS.push({...ERA, id:'r2-18', title:'2 Reis 25: Joaquim liberto, a lâmpada não se apagou', ref:'2Rs 25:27-30',
 scenes:[
  {place:'Trinta e sete anos', ref:'2Rs 25:27', bg:'prisao', cue:'luto', flags:{gente:[{id:'joaquim',nm:'Joaquim',k:'old',r:'laB',x:200}]},
   hot:[{n:'prisao2',x:300,y:240,label:'Evil-Merodaque'}], beats:[
    {nar:'No ano trinta e sete do cativeiro de Joaquim, rei de Judá, Evil-Merodaque, rei de Babilônia, no ano em que começou a reinar, levantou a cabeça de Joaquim, rei de Judá, tirando-o da casa da prisão.', ref:'2Rs 25:27'},
    {game:'lacuna', w:'prisão', ops:['torre','cidade']},
    {game:'texto', q:'Quanto tempo Joaquim ficou preso?', ops:['Trinta e sete anos','Sete anos','Setenta anos'], ref:'2Rs 25:27', tip:'Quase uma vida inteira.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À mesa do rei', ref:'2Rs 25:28-30', bg:'palacio', cue:'alianca', flags:{gente:[{id:'joaquim',nm:'Joaquim',k:'old',r:'laB',x:170},{id:'evil',nm:'Evil-Merodaque',r:'laE',x:240}]},
   hot:[{n:'mesa',x:300,y:240,label:'As tabuinhas de Babilônia'}], beats:[
    {nar:'E lhe falou benignamente e pôs o seu trono acima do trono dos reis que estavam com ele em Babilônia. E lhe fez mudar as vestes da sua prisão, e ele comia pão sempre na sua presença todos os dias da sua vida.', ref:'2Rs 25:28-29'},
    {game:'lacuna', w:'benignamente', ops:['duramente','pouco']},
    {game:'texto', q:'Por que esse final pequeno é tão importante?', ops:['Mostra que a linhagem de Davi continuava viva','Mostra que Babilônia era boa','Mostra que o exílio acabou'], ref:'2Sm 7:16; 2Rs 25:27-30', tip:'Lembra a lâmpada de Davi?'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A lâmpada de Davi', ref:'2Sm 7:16; Mt 1:11-12', bg:'ceu', cue:'alianca', flags:{gente:[{id:'joaquim',nm:'Joaquim',k:'old',r:'laB',x:200}]},
   hot:[{n:'lampada2',x:300,y:240,label:'De Jeconias a Jesus'}], beats:[
    {nar:'Mateus lista Jeconias, que é Joaquim, entre os antepassados de Jesus: e, depois da deportação para a Babilônia, Jeconias gerou a Salatiel, e Salatiel gerou a Zorobabel, que voltaria para reconstruir o templo.', ref:'Mt 1:12; Ed 3:2'},
    {game:'lacuna', w:'Zorobabel', ops:['Zedequias','Gedalias']},
    {nar:'O trono parecia perdido, mas Deus tinha prometido a Davi: a tua casa e o teu reino serão firmados para sempre diante de ti.', ref:'2Sm 7:16'},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Davi recebe a promessa da casa eterna','Joaquim é levado a Babilônia','O templo é queimado','Joaquim fica 37 anos preso','Evil-Merodaque o tira da prisão','Zorobabel, neto de Joaquim, volta a Jerusalém'], ref:'2Sm 7; 2Rs 24–25; Ed 3', done:'No escuro do exílio, Deus deixou uma luz acesa: um filho de Davi à mesa do rei, à espera do Rei verdadeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Levantou a cabeça de Joaquim, rei de Judá, tirando-o da casa da prisão', ref:'2Rs 25:27'}
  ]}
 ],
 notes:{
  prisao2:{tipo:'hist', t:'Evil-Merodaque', p:['Evil-Merodaque (Amel-Marduque), filho de Nabucodonosor, reinou em Babilônia c. 562–560 a.C. Henry observa que Joaquim saiu da prisão, onde tinha ficado 37 anos.','Joaquim tinha reinado só três meses aos dezoito anos, antes de ser levado (2Rs 24:8,15). Tinha passado quase toda a vida preso.'], src:'2Rs 24:8-15; 25:27; Jr 52:31-34; Matthew Henry, Comentário sobre 2 Reis 25.'},
  mesa:{tipo:'hist', t:'As tabuinhas de Babilônia', p:['Tabuinhas achadas em Babilônia, do tempo de Nabucodonosor, registram rações de azeite para "Ia-u-kinu, rei da terra de Iaudu" e os seus cinco filhos: é Joaquim, rei de Judá, recebendo comida do palácio.','A cena lembra Mefibosete, que comia sempre à mesa de Davi (2Sm 9:13). Um rei cativo recebeu graça e lugar de honra.'], src:'2Sm 9:13; 2Rs 25:28-30; tabuinhas de rações de Babilônia (Museu de Berlim).'},
  lampada2:{tipo:'teo', t:'De Jeconias a Jesus', p:['Jeremias disse que nenhum descendente de Joaquim (Conias) se assentaria no trono de Davi (Jr 22:30), e de fato nenhum reinou. Mesmo assim, a linhagem continuou: Salatiel, Zorobabel (Mt 1:12).','O livro de Reis termina sem final feliz completo, mas com uma porta aberta: o filho de Davi está vivo. Mateus mostra que essa linha chega a "Jesus, chamado o Cristo" (Mt 1:16).'], src:'2Sm 7:16; Jr 22:30; Ag 2:23; Mt 1:11-16; Lc 1:32-33.'}
 },
 endTitle:'A lâmpada não se apagou', endText:'Joaquim, rei de Judá, ficou preso em Babilônia por 37 anos. Quando Evil-Merodaque começou a reinar, tirou Joaquim da prisão, falou com ele com bondade, deu a ele um lugar de honra acima dos outros reis cativos, trocou as suas roupas de preso, e Joaquim comeu à mesa do rei todos os dias da sua vida. O livro termina assim, com um filho de Davi vivo e honrado no exílio. Do neto dele, Zorobabel, viria quem reconstruiria o templo, e da sua linhagem viria Jesus.',
 events:[['37 anos de prisão','2Rs 25:27'],['Evil-Merodaque reina','2Rs 25:27'],['Levantou a cabeça de Joaquim','2Rs 25:27'],['Lhe falou benignamente','2Rs 25:28'],['Vestes trocadas','2Rs 25:29'],['À mesa do rei todos os dias','2Rs 25:29']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E, depois da deportação para a Babilônia, Jeconias gerou a Salatiel, e Salatiel gerou a Zorobabel.','Mt 1:12'],['E Jacó gerou a José, marido de Maria, da qual nasceu Jesus, que se chama o Cristo.','Mt 1:16'],['Bem-aventurados os que são chamados à ceia das bodas do Cordeiro.','Ap 19:9']]},
 promessa:{t:'A casa de Davi será firmada para sempre', ref:'2Sm 7:16; 2Rs 25:27-30'},
 versiculo:{v:'Levantou a cabeça de Joaquim, rei de Judá, tirando-o da casa da prisão', ref:'2Rs 25:27'},
 conversa:['Quanto tempo Joaquim ficou preso? (2Rs 25:27)','O que Evil-Merodaque fez por ele? (2Rs 25:28-29)','Quem da família de Joaquim voltou para reconstruir o templo? (Mt 1:12; Ed 3:2)'],
 read:'Leiam 2 Reis 25:27-30 e Mateus 1:11-16. Perguntem: como Deus mantém a sua promessa mesmo quando tudo parece perdido?',
 estudo:{
  leitura:'2 Samuel 7:12-16; 9:7-13; 2 Reis 25:27-30; Jeremias 22:24-30; 52:31-34; Ageu 2:20-23; Mateus 1:11-16; Lucas 15:22-24',
  interpretar:[
   {q:'Por que o livro termina com Joaquim e não com o incêndio?',
    ops:['Para mostrar que a promessa a Davi continuava viva','Para mostrar que a Babilônia era um lugar melhor','Porque o autor não sabia o que houve com o templo'],
    com:'Levantou a cabeça de Joaquim... e ele comia pão sempre na sua presença (2Rs 25:27-29).', refs:'2Sm 7:16; 2Rs 25:27-30'},
   {q:'O que a troca de roupas e a mesa do rei lembram?',
    com:'A graça dada a Mefibosete (2Sm 9:13) e ao filho pródigo, que recebeu a melhor roupa e um banquete (Lc 15:22-24).', refs:'2Sm 9:7-13; Lc 15:22-24'},
   {q:'Como a linhagem de Joaquim chegou a Jesus?',
    ops:['Por Salatiel e Zorobabel, até José, marido de Maria','Por Absalão e Roboão, até Zacarias, pai de João Batista','Por Zedequias e Gedalias, até José, governador do Egito'],
    com:'Jeconias gerou a Salatiel, e Salatiel gerou a Zorobabel... José, marido de Maria, da qual nasceu Jesus (Mt 1:12-16).', refs:'Mt 1:11-16'}
  ],
  comparar:{t:'a mesa do rei', passagens:[
    {ref:'2Sm 9:13', t:'Mefibosete... comia sempre à mesa do rei.'},
    {ref:'2Rs 25:29', t:'Comia pão sempre na sua presença todos os dias da sua vida.'},
    {ref:'Ap 19:9', t:'Bem-aventurados os que são chamados à ceia das bodas do Cordeiro.'}],
   q:'O que essas passagens mostram?',
   com:'De Mefibosete a Joaquim, Deus mostra a graça de pôr à mesa quem não merecia; o banquete final é a ceia do Cordeiro.'},
  cristo:'2 Reis termina com um filho de Davi saindo da prisão, trocando as roupas e comendo à mesa do rei. É uma pequena luz no exílio que aponta para Jesus, o Filho de Davi, que veio anunciar liberdade aos cativos (Lc 4:18). Ele nos tira da prisão do pecado, troca as nossas vestes e nos chama à sua mesa para sempre (Is 61:10; Ap 19:9).',
  aplicar:['Agradeça a Jesus porque ele "levantou a sua cabeça" e chamou você à mesa dele.','Lembre de uma promessa de Deus que parece demorar e confie que ele é fiel.']
 }});

/* ===================== Revisão: os reis ===================== */
CAPS.push({...ERA, id:'r2-revisao', title:'Revisão: os reis, de Salomão ao exílio', ref:'1Rs 1 – 2Rs 25',
 scenes:[
  {place:'Dois reinos', ref:'1Rs 12 – 2Rs 17', bg:'bezerros', cue:'sonho', flags:{gente:[{id:'eliseu',nm:'Eliseu',r:'laC',x:200}]},
   hot:[{n:'rev-dois',x:300,y:240,label:'Israel e Judá'}], beats:[
    {nar:'Depois de Salomão, o reino se dividiu. Israel, ao norte, seguiu os bezerros de Jeroboão e teve reis que caíam por golpes; Deus mandou Elias e Eliseu, mas o povo não ouviu, e Samaria caiu em 722 a.C.', ref:'1Rs 12:16,28; 2Rs 17:6-14'},
    {game:'classificar', prompt:'Rei de Israel (norte) ou de Judá (sul)?', cats:['Israel (norte)','Judá (sul)'], ref:'1–2 Reis', done:'Israel teve muitas dinastias e caiu primeiro; Judá manteve a casa de Davi até o exílio.', items:[
      {t:'Acabe', c:'Israel (norte)', ref:'1Rs 16:29'},
      {t:'Jeú', c:'Israel (norte)', ref:'2Rs 9:6'},
      {t:'Jeroboão II', c:'Israel (norte)', ref:'2Rs 14:23'},
      {t:'Josafá', c:'Judá (sul)', ref:'1Rs 22:41'},
      {t:'Ezequias', c:'Judá (sul)', ref:'2Rs 18:1'},
      {t:'Josias', c:'Judá (sul)', ref:'2Rs 22:1'}]},
    {nar:'Em Judá, a casa de Davi continuou. Houve reis fiéis, como Ezequias e Josias, e reis maus, como Acaz e Manassés.', ref:'2Rs 18:5; 21:2; 23:25'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O exílio e a lâmpada', ref:'2Rs 18 – 25', bg:'prisao', cue:'alianca', flags:{gente:[{id:'joaquim',nm:'Joaquim',k:'old',r:'laB',x:200}]},
   hot:[{n:'rev-exilio',x:300,y:240,label:'A lâmpada de Davi'}], beats:[
    {nar:'Judá também não ouviu os profetas, e Jerusalém caiu em 586 a.C. Mas o livro termina com Joaquim, filho de Davi, tirado da prisão e posto à mesa do rei.', ref:'2Rs 25:9,27-30'},
    {game:'quem', ops:['Elias','Eliseu','Ezequias','Josias'], ref:'1–2 Reis', done:'Dois profetas de fogo e dois reis que confiaram no Senhor.', items:[
      {t:'Até quando coxeareis entre dois pensamentos?', who:'Elias', ref:'1Rs 18:21'},
      {t:'Mais são os que estão conosco do que os que estão com eles.', who:'Eliseu', ref:'2Rs 6:16'},
      {t:'Saberão todos os reinos da terra que só tu és o Senhor Deus.', who:'Ezequias', ref:'2Rs 19:19'},
      {t:'Grande é o furor do Senhor... porquanto nossos pais não deram ouvidos às palavras deste livro.', who:'Josias', ref:'2Rs 22:13'}]},
    {nar:'De Salomão ao exílio, a lição é a mesma: a bênção depende do coração inteiro para com Deus, e nenhuma palavra dele cai por terra.', ref:'1Rs 8:56; 9:4-7'},
    {game:'ordem', prompt:'Ponha a história em ordem.', items:['A glória enche o templo de Salomão','O reino se divide','O fogo no Carmelo','Samaria cai','Josias acha o livro da Lei','Jerusalém é destruída'], ref:'1Rs 8 – 2Rs 25', done:'Os reis falharam, os profetas avisaram, e a promessa a Davi continuou de pé, apontando para o Rei verdadeiro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Nem uma só palavra caiu de todas as suas boas palavras', ref:'1Rs 8:56'}
  ]}
 ],
 notes:{
  'rev-dois':{tipo:'teo', t:'Israel e Judá', p:['Israel, o reino do norte, teve cerca de vinte reis de várias famílias, todos medidos pelo "pecado de Jeroboão" (2Rs 17:21-22). Deus mandou Elias, Eliseu, Amós e Oseias, e esperou quase dois séculos.','Judá teve reis da casa de Davi. A Bíblia mede cada um pelo coração: fez o que era reto, como Davi, ou fez o que era mau (1Rs 15:11; 2Rs 18:3; 21:2).'], src:'1Rs 12; 15:11; 2Rs 17; 18:3; 21:2.'},
  'rev-exilio':{tipo:'teo', t:'A lâmpada de Davi', p:['Os livros de Reis explicam o exílio: não foi fraqueza de Deus, mas juízo pelo pecado, depois de muitos avisos (2Rs 17:13-14; 24:3-4).','Mas terminam com uma luz: Joaquim vivo e honrado (2Rs 25:27-30). A lâmpada prometida a Davi não se apagou (1Rs 11:36; 2Rs 8:19), e Mateus mostra que ela chegou a Jesus (Mt 1:12-16).'], src:'1Rs 11:36; 2Rs 8:19; 17:13-14; 24:3-4; 25:27-30; Mt 1:1-17.'}
 },
 endTitle:'De Salomão ao exílio', endText:'Os livros dos Reis começam com Salomão e a glória que encheu o templo e terminam com o templo queimado e o povo no exílio. O reino se dividiu: Israel seguiu os bezerros de Jeroboão e caiu em 722 a.C.; Judá teve reis fiéis, como Ezequias e Josias, e reis maus, como Manassés, e caiu em 586 a.C. Deus mandou profetas como Elias, Eliseu e Isaías, mas o povo não ouviu. Mesmo assim, o último quadro é de esperança: um filho de Davi saindo da prisão. A lâmpada não se apagou.',
 events:[['A glória enche o templo','1Rs 8:11'],['O reino se divide','1Rs 12:16'],['O Senhor é Deus!','1Rs 18:39'],['Samaria cai','2Rs 17:6'],['O livro da Lei achado','2Rs 22:8'],['Joaquim liberto','2Rs 25:27']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Livro da geração de Jesus Cristo, filho de Davi.','Mt 1:1'],['Eis que está aqui quem é mais do que Salomão.','Mt 12:42'],['O seu Reino não terá fim.','Lc 1:33']]},
 promessa:{t:'A lâmpada de Davi não se apaga', ref:'1Rs 11:36; 2Rs 8:19; 25:27-30'},
 versiculo:{v:'Nem uma só palavra caiu de todas as suas boas palavras', ref:'1Rs 8:56'},
 conversa:['Por que o reino se dividiu? (1Rs 12:14-16)','Por que Samaria e Jerusalém caíram? (2Rs 17:7; 24:3)','Como termina o livro de 2 Reis? (2Rs 25:27-30)'],
 read:'Leiam 2 Reis 17:13-14 e 25:27-30. Perguntem: o que os reis nos ensinam sobre ouvir a Deus?',
 estudo:{
  leitura:'1 Reis 8:56-61; 9:1-9; 11:36; 2 Reis 17:7-23; 18:5-7; 23:25-27; 25:27-30; Mateus 1:1-17; Lucas 1:30-33',
  interpretar:[
   {q:'Qual é a pergunta que os livros dos Reis fazem sobre cada rei?',
    ops:['Fez o que era reto ou mau aos olhos do Senhor?','Quantas batalhas venceu e quanto ouro deixou ao seu filho?','Era amado pelo povo e respeitado pelas outras nações?'],
    com:'Fez o que era reto aos olhos do Senhor, como Davi... (2Rs 18:3); fez o que era mau (2Rs 21:2).', refs:'1Rs 15:11; 2Rs 18:3; 21:2'},
   {q:'Por que Deus mandou o exílio?',
    com:'Porque o povo pecou e não ouviu os profetas, depois de muitos avisos (2Rs 17:13-14; 24:3-4).', refs:'2Rs 17:7-23; 24:3-4'},
   {q:'Onde está a esperança no fim?',
    ops:['Na promessa a Davi, que chega a Jesus','Na força do rei da Babilônia','Na volta das dez tribos do norte'],
    com:'A lâmpada de Davi (2Rs 8:19) continua em Joaquim liberto (2Rs 25:27-30) e chega a Jesus (Mt 1:12-16).', refs:'2Rs 8:19; 25:27-30; Mt 1:12-16'}
  ],
  comparar:{t:'o Rei que não falha', passagens:[
    {ref:'1Rs 11:4', t:'O seu coração não era perfeito para com o Senhor (Salomão).'},
    {ref:'2Rs 23:25', t:'Não houve rei semelhante, que se convertesse ao Senhor com todo o seu coração (Josias).'},
    {ref:'Hb 4:15', t:'Foi tentado em tudo, mas sem pecado (Jesus).'}],
   q:'O que essas passagens mostram?',
   com:'Até os melhores reis falharam ou morreram; só Jesus é o Rei sem pecado que reina para sempre.'},
  cristo:'Os livros dos Reis mostram que nenhum rei de Israel ou de Judá conseguiu ser o Rei que Deus prometeu: até Salomão se desviou e Josias morreu. Mas a lâmpada de Davi não se apagou. Ela chegou a Jesus, o Filho de Davi, mais do que Salomão, que reina para sempre (Mt 12:42; Lc 1:32-33). Ele é o Rei que tira o seu povo do exílio do pecado e o traz para casa.',
  aplicar:['Que rei de 1 e 2 Reis mais falou com você: como exemplo ou como aviso?','Peça a Deus um coração inteiro, como o de Josias, para ouvir e obedecer à Palavra.']
 }});

})();
