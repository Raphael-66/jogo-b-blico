/* Josué capítulo por capítulo, lote 4: Js 20 – 24. */
window.CAPS = window.CAPS || [];
(function(){
const JOS = {id:'josue', nm:'Josué', k:'old', r:'laB'}, ELEAZAR = {id:'eleazar', nm:'Eleazar', r:'laE'};
const FIN = {id:'fineias', nm:'Fineias', r:'laA'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200},{id:'hebreus',nm:'Hebreia',k:'woman',r:'laE',x:260}];
const ERA = {era:'terra', eraName:'A terra e os juízes'};

/* ===================== Js 20 ===================== */
CAPS.push({...ERA, id:'js-19', title:'Josué 20: as cidades de refúgio', ref:'Js 20',
 scenes:[
  {place:'Apartai cidades de refúgio', ref:'Js 20:1-3', bg:'estrada', cue:'alianca', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'refugio',x:300,y:240,label:'Quem matar sem querer'}], beats:[
    {who:'O Senhor', t:'Apartai para vós as cidades de refúgio, de que vos falei pelo ministério de Moisés, para que fuja para ali o homicida que matar alguma pessoa por erro, e não com intento.', ref:'Js 20:2-3'},
    {game:'lacuna', w:'refúgio', ops:['descanso','festa']},
    {game:'texto', q:'Para quem eram as cidades de refúgio?', ops:['Para quem matou alguém sem querer','Para todo criminoso','Para os estrangeiros ricos'], ref:'Js 20:3', tip:'Por erro, não com intento.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À porta da cidade', ref:'Js 20:4-6', bg:'portas', cue:'sonho', flags:{gente:[{id:'fugitivo',nm:'O que fugiu',r:'laC',x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240}]},
   hot:[{n:'porta',x:300,y:240,label:'Até a morte do sumo sacerdote'}], beats:[
    {nar:'O homicida fugirá para uma daquelas cidades, e pôr-se-á à porta da cidade, e proporá as suas palavras perante os ouvidos dos anciãos da tal cidade; e o tomarão consigo na cidade.', ref:'Js 20:4'},
    {game:'lacuna', w:'porta', ops:['praça','torre']},
    {nar:'E habitará na mesma cidade até que compareça em juízo perante a congregação, até que morra o sumo sacerdote que houver naqueles dias; então, tornará o homicida e virá à sua cidade.', ref:'Js 20:6'},
    {game:'texto', q:'Quando o refugiado podia voltar para casa?', ops:['Quando morresse o sumo sacerdote','Depois de sete anos','Nunca'], ref:'Js 20:6', tip:'Uma morte que libertava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Seis cidades', ref:'Js 20:7-9', bg:'campina', cue:'abraao', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'seis',x:300,y:240,label:'Três de cada lado'}], beats:[
    {nar:'E santificaram a Quedes, na Galileia, a Siquém, nas montanhas de Efraim, e a Quiriate-Arba, esta é Hebrom; e dalém do Jordão, a Bezer, a Ramote, em Gileade, e a Golã, em Basã.', ref:'Js 20:7-8'},
    {game:'lacuna', w:'Hebrom', ops:['Jericó','Gaza']},
    {game:'classificar', prompt:'De que lado do Jordão ficava a cidade?', cats:['Oeste do Jordão','Leste do Jordão'], ref:'Js 20:7-8', done:'Seis cidades, três de cada lado: nenhum israelita ficava longe de um refúgio.', items:[
      {t:'Quedes, na Galileia', c:'Oeste do Jordão', ref:'Js 20:7'},
      {t:'Siquém', c:'Oeste do Jordão', ref:'Js 20:7'},
      {t:'Hebrom', c:'Oeste do Jordão', ref:'Js 20:7'},
      {t:'Bezer', c:'Leste do Jordão', ref:'Js 20:8'},
      {t:'Ramote de Gileade', c:'Leste do Jordão', ref:'Js 20:8'},
      {t:'Golã, em Basã', c:'Leste do Jordão', ref:'Js 20:8'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Apartai para vós as cidades de refúgio', ref:'Js 20:2'}
  ]}
 ],
 notes:{
  refugio:{tipo:'hist', t:'Quem matar sem querer', p:['No antigo Oriente, o parente mais próximo do morto, o "vingador do sangue" (go\'el), tinha o dever de vingar a morte. Deus criou as cidades de refúgio para que quem matou sem querer não fosse morto sem julgamento (Nm 35:9-34; Dt 19:1-13).','O assassino de propósito não tinha proteção: era entregue (Dt 19:11-13). O refúgio separava o erro do crime e protegia a terra de derramar sangue inocente.'], src:'Nm 35:9-34; Dt 19:1-13; Js 20:1-3.'},
  porta:{tipo:'teo', t:'Até a morte do sumo sacerdote', p:['O fugitivo expunha o caso aos anciãos na porta e era acolhido; depois, a congregação julgava (Js 20:4-6). Ele ficava na cidade até a morte do sumo sacerdote, e então voltava livre.','A morte do sumo sacerdote libertava o refugiado. Os pais da igreja viram aqui uma figura de Cristo, o Sumo Sacerdote cuja morte nos liberta (Hb 9:11-15).'], src:'Nm 35:25-28; Js 20:4-6; Hb 6:18-20; 9:11-15.'},
  seis:{tipo:'teo', t:'Três de cada lado', p:['Seis cidades, três a oeste e três a leste do Jordão, espalhadas de norte a sul, para que todos tivessem uma perto (Js 20:7-8). Todas eram cidades levíticas (Js 21).','Henry diz que Deus é sempre um refúgio à mão, e nota que Quedes quer dizer "santo": o nosso refúgio é o santo Jesus. Hebreus fala de nós, que pomos o nosso refúgio em reter a esperança proposta (Hb 6:18).'], src:'Js 20:7-9; 21:13,21,27,32,36,38; Sl 46:1; Hb 6:18; Matthew Henry, Comentário sobre Josué 20.'}
 },
 endTitle:'Um refúgio à mão', endText:'Deus mandou separar cidades de refúgio, para que quem matasse alguém sem querer não fosse morto pelo vingador do sangue. O fugitivo contava o caso aos anciãos na porta, era acolhido, e ficava ali até a morte do sumo sacerdote; então voltava livre para casa. Foram seis cidades, três de cada lado do Jordão, de modo que ninguém ficasse longe de um refúgio.',
 events:[['Apartai cidades de refúgio','Js 20:2'],['Por erro, não com intento','Js 20:3'],['À porta, diante dos anciãos','Js 20:4'],['Não o entregarão ao vingador','Js 20:5'],['Até a morte do sumo sacerdote','Js 20:6'],['Seis cidades santificadas','Js 20:7-8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Nós, os que pomos o nosso refúgio em reter a esperança proposta.','Hb 6:18'],['Portanto, agora, nenhuma condenação há para os que estão em Cristo Jesus.','Rm 8:1'],['Por meio da morte... a remissão das transgressões.','Hb 9:15']]},
 promessa:{t:'Deus abre um refúgio para o culpado que foge para ele', ref:'Js 20:2-6; Hb 6:18'},
 versiculo:{v:'Apartai para vós as cidades de refúgio', ref:'Js 20:2'},
 conversa:['Para quem eram as cidades de refúgio? (Js 20:3)','Quando o refugiado voltava para casa? (Js 20:6)','Quantas cidades foram separadas? (Js 20:7-8)'],
 read:'Leiam Josué 20 e Hebreus 6:17-20. Perguntem: para onde eu corro quando a culpa me persegue?',
 estudo:{
  leitura:'Números 35:9-34; Deuteronômio 19:1-13; Josué 20; Salmo 46:1; Hebreus 6:17-20; 9:11-15',
  interpretar:[
   {q:'Por que as cidades de refúgio não protegiam o assassino de propósito?',
    ops:['Porque Deus separa o erro do crime e não acoberta a maldade','Porque os levitas tinham medo dos assassinos e não os deixavam entrar','Porque as cidades eram pequenas e só cabiam nelas poucas famílias'],
    com:'Por erro, e não com intento (Js 20:3). Quem matou de propósito era entregue (Dt 19:11-12). A justiça e a misericórdia andam juntas.', refs:'Js 20:3; Dt 19:11-13'},
   {q:'O que a morte do sumo sacerdote significava?',
    com:'Libertava o refugiado para voltar à sua herança (Js 20:6). Uma morte que trazia liberdade a outro.', refs:'Nm 35:25,28; Js 20:6'},
   {q:'Por que espalhar as cidades pela terra?',
    ops:['Para que todos tivessem um refúgio perto','Para que nenhuma tribo ficasse com inveja','Para que os levitas vigiassem as fronteiras'],
    com:'Três de cada lado do Jordão, de norte a sul (Js 20:7-8). Deus é socorro bem presente (Sl 46:1).', refs:'Js 20:7-9; Sl 46:1'}
  ],
  comparar:{t:'refúgio', passagens:[
    {ref:'Js 20:2', t:'Apartai para vós as cidades de refúgio.'},
    {ref:'Sl 46:1', t:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.'},
    {ref:'Hb 6:18', t:'Nós, os que pomos o nosso refúgio em reter a esperança proposta.'}],
   q:'O que essas passagens mostram?',
   com:'As cidades eram sombra; o próprio Deus, em Cristo, é o refúgio do culpado.'},
  cristo:'O culpado corria para a cidade e ficava a salvo até a morte do sumo sacerdote. Nós corremos para Cristo, e nele não há condenação (Rm 8:1). Ele é ao mesmo tempo o refúgio e o Sumo Sacerdote cuja morte nos liberta de uma vez para voltarmos à herança (Hb 9:12-15).',
  aplicar:['Que culpa você precisa levar a Cristo hoje, em vez de fugir dela sozinho?','Seja "refúgio" para alguém: ouça antes de julgar.']
 }});

/* ===================== Js 21 ===================== */
CAPS.push({...ERA, id:'js-20', title:'Josué 21: as cidades dos levitas e nenhuma palavra falhou', ref:'Js 21',
 scenes:[
  {place:'Os levitas pedem cidades', ref:'Js 21:1-3', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...ELEAZAR, x:130},{...JOS, x:200},{id:'levita',nm:'Levita',r:'laD',x:280}]},
   hot:[{n:'pedem',x:300,y:270,label:'Como o Senhor mandou'}], beats:[
    {who:'Os levitas', t:'O Senhor ordenou, pelo ministério de Moisés, que se nos dessem cidades para habitar, e os seus arrabaldes para os nossos animais.', ref:'Js 21:2'},
    {game:'lacuna', w:'cidades', ops:['ovelhas','tendas']},
    {nar:'E os filhos de Israel deram aos levitas, da sua herança, conforme o dito do Senhor, estas cidades e os seus arrabaldes.', ref:'Js 21:3'},
    {game:'texto', q:'O que os levitas pediram?', ops:['Cidades para morar, como Deus mandara','Um território próprio','Ouro do santuário'], ref:'Js 21:2', tip:'Eles lembraram a ordem dada a Moisés.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quarenta e oito cidades', ref:'Js 21:4-42', bg:'campina', cue:'abraao', flags:{gente:[{id:'levita',nm:'Levita',r:'laD',x:150},{id:'levita',nm:'Levita',r:'laA',x:230}]},
   hot:[{n:'espalhados',x:300,y:240,label:'No meio de todas as tribos'}], beats:[
    {nar:'Todas as cidades dos levitas, no meio da herança dos filhos de Israel, foram quarenta e oito cidades com os seus arrabaldes.', ref:'Js 21:41'},
    {game:'lacuna', w:'quarenta e oito', ops:['doze','sete']},
    {game:'ordem', prompt:'Ponha os clãs na ordem em que receberam.', items:['Os filhos de Arão, de Coate','Os demais coatitas','Os gersonitas','Os meraritas'], ref:'Js 21:4-7', done:'A primeira sorte foi dos sacerdotes, filhos de Arão, perto de onde seria Jerusalém.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Nenhuma palavra falhou', ref:'Js 21:43-45', bg:'campina', cue:'alianca', flags:{gente:HEB.map((h,i) => ({...h, x:130 + i*70}))},
   hot:[{n:'falhou',x:300,y:240,label:'Tudo se cumpriu'}], beats:[
    {nar:'Assim deu o Senhor a Israel toda a terra que jurara dar a seus pais; e a possuíram e habitaram nela. E o Senhor lhes deu repouso em redor.', ref:'Js 21:43-44'},
    {nar:'Palavra alguma falhou de todas as boas palavras que o Senhor falara à casa de Israel; tudo se cumpriu.', ref:'Js 21:45'},
    {game:'lacuna', w:'falhou', ops:['mudou','sobrou']},
    {game:'texto', q:'Qual é o resumo do livro em Js 21:45?', ops:['Nenhuma boa palavra de Deus falhou','Israel venceu sozinho','A terra ficou vazia'], ref:'Js 21:45', tip:'Tudo se cumpriu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Palavra alguma falhou de todas as boas palavras que o Senhor falara', ref:'Js 21:45'}
  ]}
 ],
 notes:{
  pedem:{tipo:'teo', t:'Como o Senhor mandou', p:['Os levitas não receberam território, mas tinham promessa de cidades com pastos (Nm 35:1-8). Eles foram a Siló e lembraram a ordem (Js 21:1-2), e Israel cumpriu.','Henry aplica: quem prega o evangelho deve viver do evangelho, e viver com dignidade. Paulo usa o mesmo princípio (1Co 9:13-14).'], src:'Nm 35:1-8; Js 21:1-3; 1Co 9:13-14; Matthew Henry, Comentário sobre Josué 21.'},
  espalhados:{tipo:'hist', t:'No meio de todas as tribos', p:['Quarenta e oito cidades, cerca de quatro por tribo, incluindo as seis de refúgio (Js 21:41; Nm 35:6-7). Os sacerdotes, filhos de Arão, ficaram em Judá, Simeão e Benjamim, perto de Jerusalém (Js 21:4,9-19).','Jacó dissera que Levi seria espalhado em Israel (Gn 49:7). O que era castigo virou bênção: os levitas espalhados ensinavam a lei em toda a terra (Dt 33:10; 2Cr 17:8-9).'], src:'Gn 49:5-7; Dt 33:8-11; Js 21:4-42; 2Cr 17:8-9.'},
  falhou:{tipo:'teo', t:'Tudo se cumpriu', p:['Js 21:43-45 é o resumo do livro: Deus deu a terra jurada aos pais, deu repouso e entregou os inimigos. Henry repete o versículo: não faltou nenhuma das boas coisas que o Senhor falara.','Ainda havia cananeus na terra (Js 13:1; 23:4-5), mas a fidelidade de Deus não falhou em nenhum ponto. O que faltasse seria por falta de fé de Israel, não de Deus (Js 23:12-13). Salomão repetiria essas palavras (1Rs 8:56).'], src:'Gn 15:18-21; Js 21:43-45; 23:14; 1Rs 8:56; 2Co 1:20; Matthew Henry, Comentário sobre Josué 21.'}
 },
 endTitle:'Nenhuma palavra falhou', endText:'Os levitas lembraram a ordem dada a Moisés e pediram cidades para morar. Israel lhes deu quarenta e oito cidades com pastos, espalhadas entre todas as tribos; a primeira sorte foi dos sacerdotes, filhos de Arão. Então o livro resume tudo: o Senhor deu a terra que jurou aos pais, deu repouso e entregou os inimigos. Nenhuma das boas palavras de Deus falhou; tudo se cumpriu.',
 events:[['Os levitas vão a Siló','Js 21:1'],['Como o Senhor ordenou','Js 21:2'],['A primeira sorte para Arão','Js 21:4'],['Quarenta e oito cidades','Js 21:41'],['Repouso em redor','Js 21:44'],['Nenhuma palavra falhou','Js 21:45']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque todas quantas promessas há de Deus são nele sim.','2Co 1:20'],['Assim ordenou também o Senhor aos que anunciam o evangelho, que vivam do evangelho.','1Co 9:14'],['O céu e a terra passarão, mas as minhas palavras não hão de passar.','Mt 24:35']]},
 promessa:{t:'Nenhuma boa palavra de Deus falha', ref:'Js 21:45'},
 versiculo:{v:'Palavra alguma falhou de todas as boas palavras que o Senhor falara', ref:'Js 21:45'},
 conversa:['O que os levitas pediram? (Js 21:2)','Quantas cidades receberam? (Js 21:41)','Que palavra de Deus falhou? (Js 21:45)'],
 read:'Leiam Josué 21:43-45 e 2 Coríntios 1:20. Perguntem: que promessa de Deus já vi cumprida na minha vida?',
 estudo:{
  leitura:'Gênesis 49:5-7; Números 35:1-8; Josué 21; 1 Reis 8:56; 2 Coríntios 1:18-22',
  interpretar:[
   {q:'Por que os levitas foram espalhados por todas as tribos?',
    ops:['Para ensinar a lei e servir em toda a terra','Para vigiar as tribos e contar tudo a Josué','Para castigar Levi por causa do bezerro de ouro'],
    com:'Ensinarão os teus juízos a Jacó (Dt 33:10). O espalhamento predito por Jacó virou missão.', refs:'Gn 49:7; Dt 33:10; Js 21:41'},
   {q:'Como Js 21:45 combina com os cananeus que ainda restavam?',
    com:'Deus cumpriu tudo o que prometeu; o que ficou por possuir dependia da fidelidade de Israel (Js 23:5,12-13). A falha nunca é de Deus.', refs:'Js 13:1; 21:45; 23:4-13'},
   {q:'O que o livro de Josué quer que o leitor guarde?',
    ops:['Que Deus é fiel a cada palavra','Que Israel venceu pela sua força','Que Josué nunca cometeu erros'],
    com:'Palavra alguma falhou... tudo se cumpriu (Js 21:45; 23:14).', refs:'Js 21:45; 23:14'}
  ],
  comparar:{t:'promessas cumpridas', passagens:[
    {ref:'Js 21:45', t:'Palavra alguma falhou de todas as boas palavras... tudo se cumpriu.'},
    {ref:'1Rs 8:56', t:'Nem uma só palavra caiu de todas as suas boas palavras.'},
    {ref:'2Co 1:20', t:'Todas quantas promessas há de Deus são nele sim.'}],
   q:'O que essas passagens mostram?',
   com:'De Josué a Salomão e a Paulo, a mesma confissão: Deus cumpre; e em Cristo cada promessa é "sim".'},
  cristo:'Josué viu nenhuma palavra de Deus falhar. Em Cristo, todas as promessas de Deus recebem o seu "sim" (2Co 1:20). Ele é o cumprimento da terra, do repouso e da vitória, e como os levitas espalhados, o seu povo leva a palavra a todas as nações.',
  aplicar:['Escreva uma promessa de Deus que você já viu cumprida e agradeça.','Apoie quem serve na palavra, como Israel sustentou os levitas.']
 }});

/* ===================== Js 22 ===================== */
CAPS.push({...ERA, id:'js-21', title:'Josué 22: o altar do testemunho junto ao Jordão', ref:'Js 22',
 scenes:[
  {place:'Voltai às vossas tendas', ref:'Js 22:1-9', bg:'jordao', cue:'alianca', flags:{gente:[{...JOS, x:140},...HEB.slice(0,2).map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'volta',x:300,y:240,label:'Guardastes tudo'}], beats:[
    {who:'Josué', t:'Tende cuidado de guardar com diligência o mandamento e a lei que Moisés vos mandou: que ameis ao Senhor, vosso Deus, e andeis em todos os seus caminhos, e o sirvais com todo o vosso coração.', ref:'Js 22:5'},
    {game:'lacuna', w:'coração', ops:['dinheiro','braço']},
    {game:'texto', q:'Por que Rúben, Gade e meia Manassés voltaram?', ops:['Cumpriram a promessa de lutar com os irmãos até o fim','Foram expulsos','Desistiram da guerra'], ref:'Js 22:1-4; Nm 32:20-22', tip:'Eles guardaram a palavra dada a Moisés.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Um altar grande à vista', ref:'Js 22:10-20', bg:'jordao', cue:'luto', flags:{pedras:true, gente:[{...FIN, x:150},{id:'principe',nm:'Príncipe',r:'laD',x:230}]},
   hot:[{n:'altar',x:300,y:240,label:'Que transgressão é esta?'}], beats:[
    {nar:'Chegando aos limites junto ao Jordão, os filhos de Rúben, de Gade e a meia tribo de Manassés edificaram ali um altar junto ao Jordão, um altar grande à vista. Toda a congregação se ajuntou em Siló para subir contra eles à peleja.', ref:'Js 22:10-12'},
    {game:'lacuna', w:'altar', ops:['muro','poço']},
    {who:'Fineias', t:'Que transgressão é esta, com que transgredistes contra o Deus de Israel, deixando hoje de seguir ao Senhor? Foi-nos pouco a iniquidade de Peor?', ref:'Js 22:16-17'},
    {game:'texto', q:'O que Israel fez antes de guerrear?', ops:['Mandou Fineias e dez príncipes perguntar','Atacou de surpresa','Ignorou o altar'], ref:'Js 22:13-14', tip:'Primeiro, ouvir.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Testemunha entre nós', ref:'Js 22:21-34', bg:'jordao', cue:'alianca', flags:{pedras:true, gente:[{id:'rubenita',nm:'Rubenita',r:'laC',x:130},{id:'gadita',nm:'Gadita',r:'laE',x:200},{...FIN, x:280}]},
   hot:[{n:'testemunho',x:300,y:240,label:'O Senhor é Deus'}], beats:[
    {who:'Os filhos de Rúben e de Gade', t:'O Deus dos deuses, o Senhor, ele o sabe. Não para holocausto, nem para sacrifício; mas para que seja testemunho entre nós e vós, e entre as nossas gerações depois de nós.', ref:'Js 22:22,26-27'},
    {game:'lacuna', w:'testemunho', ops:['templo','castigo']},
    {who:'Fineias', t:'Hoje, sabemos que o Senhor está no meio de nós, porquanto não cometestes transgressão contra o Senhor.', ref:'Js 22:31'},
    {game:'quem', ops:['Fineias','Os filhos de Rúben e de Gade'], ref:'Js 22', done:'Uma acusação grave, uma resposta humilde e uma reconciliação: o conflito terminou em louvor.', items:[
      {t:'Que transgressão é esta?', who:'Fineias', ref:'Js 22:16'},
      {t:'O Deus dos deuses, o Senhor, ele o sabe.', who:'Os filhos de Rúben e de Gade', ref:'Js 22:22'},
      {t:'Hoje, sabemos que o Senhor está no meio de nós.', who:'Fineias', ref:'Js 22:31'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Testemunho é entre nós que o Senhor é Deus', ref:'Js 22:34'}
  ]}
 ],
 notes:{
  volta:{tipo:'teo', t:'Guardastes tudo', p:['Por cerca de sete anos, os guerreiros de Rúben, Gade e meia Manassés lutaram com os irmãos a oeste, como prometeram a Moisés (Nm 32:20-22; Js 1:12-18). Josué os elogiou e os despediu com bênção e despojos (Js 22:1-8).','O conselho de despedida resume a lei: amar ao Senhor, andar nos seus caminhos, guardar, apegar-se e servir de todo o coração (Js 22:5; Dt 10:12).'], src:'Nm 32:20-22; Dt 10:12; Js 1:12-18; 22:1-9.'},
  altar:{tipo:'hist', t:'Que transgressão é esta?', p:['A lei mandava um só altar de sacrifício, no lugar que Deus escolhesse (Lv 17:8-9; Dt 12:5-14). Um altar grande junto ao Jordão parecia rebelião, e Israel se ajuntou para guerrear (Js 22:10-12).','Mas antes mandou Fineias, o zeloso de Baal-Peor (Nm 25:7-13), com dez príncipes, para perguntar. Ele lembrou Peor e Acã: o pecado de um atinge todos (Js 22:17-20). Henry observa que as corrupções na religião se tratam melhor logo no começo.'], src:'Lv 17:8-9; Nm 25:1-13; Dt 12:5-14; 13:12-15; Js 22:10-20; Matthew Henry, Comentário sobre Josué 22.'},
  testemunho:{tipo:'teo', t:'O Senhor é Deus', p:['A resposta começa com um juramento solene: "o Deus dos deuses, o Senhor, ele o sabe" (Js 22:22). Henry comenta que devemos falar de Deus com seriedade e mencionar o seu nome com reverência.','O altar era uma cópia, não para sacrifício, mas como testemunho de que as tribos do leste também pertenciam ao Senhor (Js 22:26-28). Fineias se alegrou, e o altar recebeu o nome "Testemunho" (Js 22:31-34). Zelo pela verdade e disposição para ouvir andaram juntos.'], src:'Js 22:21-34; Pv 18:13; Mt 18:15; Ef 4:3; Matthew Henry, Comentário sobre Josué 22.'}
 },
 endTitle:'Testemunho entre nós', endText:'Depois de anos lutando com os irmãos, Rúben, Gade e meia Manassés voltaram para o leste com a bênção de Josué: amai ao Senhor de todo o coração. Junto ao Jordão construíram um grande altar. Israel achou que era rebelião e se preparou para a guerra, mas antes mandou Fineias perguntar. Eles explicaram: não é para sacrifício, é um testemunho de que também somos do Senhor. Fineias se alegrou, e o altar foi chamado Testemunho.',
 events:[['Guardastes tudo','Js 22:2'],['Amai ao Senhor de todo o coração','Js 22:5'],['Um altar grande junto ao Jordão','Js 22:10'],['Israel se ajunta em Siló','Js 22:12'],['Fineias pergunta','Js 22:16'],['O altar Testemunho','Js 22:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Procurando guardar a unidade do Espírito pelo vínculo da paz.','Ef 4:3'],['Todo o homem seja pronto para ouvir, tardio para falar, tardio para se irar.','Tg 1:19'],['Se teu irmão pecar contra ti, vai e repreende-o entre ti e ele só.','Mt 18:15']]},
 promessa:{t:'O Senhor está no meio do povo que guarda a unidade na verdade', ref:'Js 22:31'},
 versiculo:{v:'Testemunho é entre nós que o Senhor é Deus', ref:'Js 22:34'},
 conversa:['O que Josué aconselhou? (Js 22:5)','Por que Israel quis guerrear? (Js 22:11-12)','Para que era o altar? (Js 22:26-27)'],
 read:'Leiam Josué 22:10-34 e Tiago 1:19. Perguntem: eu pergunto antes de acusar?',
 estudo:{
  leitura:'Números 32; Deuteronômio 12:5-14; Josué 22; Mateus 18:15; Efésios 4:1-6; Tiago 1:19',
  interpretar:[
   {q:'Por que um altar fora de Siló era tão grave?',
    ops:['A lei mandava um só altar de sacrifício, no lugar escolhido por Deus','A pedra usada ali tinha sido tirada de um templo dos cananeus da região','O altar era maior do que o de Siló e fazia as outras tribos sentirem inveja'],
    com:'Ao lugar que o Senhor escolher... ali oferecerás (Dt 12:5-14). Outro altar seria idolatria e divisão.', refs:'Lv 17:8-9; Dt 12:5-14; Js 22:16,19'},
   {q:'O que Israel fez certo?',
    com:'Levou o pecado a sério (não ignorou), mas mandou perguntar antes de atacar (Js 22:13-14). Zelo com escuta.', refs:'Dt 13:12-14; Js 22:13-20; Pv 18:13'},
   {q:'O que o altar Testemunho afirmava?',
    ops:['Que as tribos do leste também eram do Senhor','Que as tribos do leste já não precisavam ir a Siló','Que as tribos do leste tinham escolhido outro deus'],
    com:'Testemunho é entre nós que o Senhor é Deus (Js 22:34). O rio não separava o povo da aliança.', refs:'Js 22:24-28,34'}
  ],
  comparar:{t:'unidade e verdade', passagens:[
    {ref:'Js 22:31', t:'Hoje, sabemos que o Senhor está no meio de nós.'},
    {ref:'Sl 133:1', t:'Oh! Quão bom e quão suave é que os irmãos vivam em união!'},
    {ref:'Ef 4:3', t:'Procurando guardar a unidade do Espírito pelo vínculo da paz.'}],
   q:'O que essas passagens mostram?',
   com:'A unidade do povo de Deus é preciosa e se guarda com verdade, escuta e paz.'},
  cristo:'Um altar ameaçou dividir Israel, e um altar-testemunho os uniu. Em Cristo, a cruz derrubou a parede de separação e fez de dois povos um só (Ef 2:14-16). Há um só altar, um só sacrifício, e quem está nele, de qualquer lado do "rio", pertence ao mesmo Senhor.',
  aplicar:['Antes de acusar alguém hoje, pergunte e ouça.','Faça algo concreto para guardar a unidade na sua igreja ou família.']
 }});

/* ===================== Js 23 ===================== */
CAPS.push({...ERA, id:'js-22', title:'Josué 23: a despedida de Josué', ref:'Js 23',
 scenes:[
  {place:'Já sou velho', ref:'Js 23:1-5', bg:'arraial', cue:'luto', flags:{gente:[{...JOS, x:150},{id:'anciao',nm:'Ancião',k:'old',r:'laD',x:240}]},
   hot:[{n:'velho',x:300,y:240,label:'O Senhor pelejou por vós'}], beats:[
    {who:'Josué', t:'Já sou velho e entrado em dias. E vós já tendes visto tudo quanto o Senhor, vosso Deus, fez a todas estas nações por causa de vós; porque o Senhor, vosso Deus, é o que pelejou por vós.', ref:'Js 23:2-3'},
    {game:'lacuna', w:'pelejou', ops:['dormiu','perdeu']},
    {game:'texto', q:'A quem Josué deu o crédito pela conquista?', ops:['Ao Senhor, que pelejou por Israel','A si mesmo','Aos guerreiros de Judá'], ref:'Js 23:3', tip:'Não foi a espada de Israel.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Esforçai-vos', ref:'Js 23:6-11', bg:'arraial', cue:'alianca', flags:{gente:[{...JOS, x:150},...HEB.slice(0,2).map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'esforcai',x:300,y:240,label:'Um só perseguirá mil'}], beats:[
    {who:'Josué', t:'Esforçai-vos, pois, muito para guardardes e para fazerdes tudo quanto está escrito no livro da lei de Moisés; para que dele não vos aparteis, nem para a direita nem para a esquerda.', ref:'Js 23:6'},
    {game:'lacuna', w:'Esforçai-vos', ops:['Descansai','Escondei-vos']},
    {who:'Josué', t:'Um só homem dentre vós perseguirá a mil, pois é o mesmo Senhor, vosso Deus, o que peleja por vós. Portanto, guardai muito a vossa alma, para amardes ao Senhor, vosso Deus.', ref:'Js 23:10-11'},
    {game:'texto', q:'O que Josué mandou guardar acima de tudo?', ops:['A alma, para amar ao Senhor','As armas','O ouro de Jericó'], ref:'Js 23:11', tip:'O amor a Deus é o centro.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Laço e rede', ref:'Js 23:12-16', bg:'arraial', cue:'sonho', flags:{gente:[{...JOS, x:200}]},
   hot:[{n:'laco',x:300,y:240,label:'Nenhuma palavra caiu'}], beats:[
    {who:'Josué', t:'Se, de algum modo, vos apartardes e vos achegardes ao resto destas nações, sabei que vos serão por laço e rede, e açoite em vossas ilhargas, e espinhos em vossos olhos.', ref:'Js 23:12-13'},
    {game:'lacuna', w:'laço', ops:['ponte','escudo']},
    {who:'Josué', t:'Eis que vou hoje pelo caminho de toda a terra; e vós bem sabeis, com todo o vosso coração e com toda a vossa alma, que nem uma só palavra caiu de todas as boas palavras que falou de vós o Senhor.', ref:'Js 23:14'},
    {game:'ordem', prompt:'Ponha o discurso em ordem.', items:['O Senhor pelejou por vós','Esforçai-vos para guardar a lei','Não vos mistureis com as nações','Guardai a vossa alma para amar ao Senhor','Se vos apartardes, serão laço e rede','Nem uma palavra caiu'], ref:'Js 23', done:'Lembrar o que Deus fez, obedecer, amar, e saber que Deus cumpre tanto a bênção quanto o aviso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Guardai muito a vossa alma, para amardes ao Senhor, vosso Deus', ref:'Js 23:11'}
  ]}
 ],
 notes:{
  velho:{tipo:'hist', t:'O Senhor pelejou por vós', p:['Muitos dias depois do repouso, Josué, já velho, reuniu os anciãos, chefes, juízes e oficiais (Js 23:1-2). Ele tinha uns cento e dez anos (Js 24:29).','O discurso começa pela graça: vós vistes o que o Senhor fez; ele pelejou por vós (Js 23:3). A obediência que ele pediria nasce da lembrança do que Deus já fez.'], src:'Js 23:1-5; 24:29; Dt 1:30.'},
  esforcai:{tipo:'teo', t:'Um só perseguirá mil', p:['Josué repete a ordem que recebeu no início: esforçar-se e não se desviar da lei nem para a direita nem para a esquerda (Js 1:7; 23:6). O livro começa e termina com a palavra de Deus no centro.','Henry nota que a melhor maneira de tornar as pessoas melhores é tirar o melhor delas: Josué lembra que até então eles se apegaram ao Senhor (Js 23:8). O centro de tudo é amar a Deus (Js 23:11; Dt 6:5).'], src:'Lv 26:8; Dt 6:5; 32:30; Js 1:7-8; 23:6-11; Matthew Henry, Comentário sobre Josué 23.'},
  laco:{tipo:'teo', t:'Nenhuma palavra caiu', p:['Os povos que restavam seriam laço, rede, açoite e espinhos se Israel se misturasse com eles e com os seus deuses (Js 23:12-13; Nm 33:55). Juízes mostra que foi exatamente isso que aconteceu (Jz 2:1-3).','A mesma fidelidade que cumpriu toda boa palavra cumpriria também o aviso (Js 23:14-15). Henry exorta: vigiemos e oremos contra a tentação.'], src:'Nm 33:55; Js 23:12-16; Jz 2:1-3; Mt 26:41; Matthew Henry, Comentário sobre Josué 23.'}
 },
 endTitle:'Guardai a vossa alma', endText:'Já velho, Josué reuniu os líderes de Israel. Lembrou que tudo fora obra de Deus: o Senhor pelejou por vós. Pediu que se esforçassem para guardar a lei, sem se desviar, e acima de tudo que guardassem a alma para amar ao Senhor. Avisou que, se se misturassem com as nações e os seus deuses, elas seriam laço e espinho. E disse: vou pelo caminho de toda a terra; nem uma só palavra de Deus caiu.',
 events:[['Josué reúne os líderes','Js 23:2'],['O Senhor pelejou por vós','Js 23:3'],['Esforçai-vos para guardar a lei','Js 23:6'],['Um perseguirá mil','Js 23:10'],['Guardai a vossa alma','Js 23:11'],['Nem uma palavra caiu','Js 23:14']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Vigiai e orai, para que não entreis em tentação.','Mt 26:41'],['Não vos prendais a um jugo desigual com os infiéis.','2Co 6:14'],['Filhinhos, guardai-vos dos ídolos.','1Jo 5:21']]},
 promessa:{t:'O Senhor peleja pelo seu povo', ref:'Js 23:3,10'},
 versiculo:{v:'Guardai muito a vossa alma, para amardes ao Senhor, vosso Deus', ref:'Js 23:11'},
 conversa:['Quem pelejou por Israel? (Js 23:3)','O que guardar acima de tudo? (Js 23:11)','O que as nações seriam se Israel se misturasse? (Js 23:13)'],
 read:'Leiam Josué 23:6-14 e 1 João 5:21. Perguntem: que "laço" tem tentado me afastar do Senhor?',
 estudo:{
  leitura:'Deuteronômio 6:4-15; Josué 1:7-9; 23; Juízes 2:1-3; 2 Coríntios 6:14-18; 1 João 5:21',
  interpretar:[
   {q:'Por que Josué começa lembrando o que Deus fez?',
    ops:['Porque a obediência nasce da gratidão pela graça','Porque queria mostrar que o povo devia tudo a ele','Porque o povo não sabia por que tinha ido a Canaã'],
    com:'Vós já tendes visto tudo quanto o Senhor fez (Js 23:3). Primeiro a graça, depois o chamado.', refs:'Js 23:3-5; Dt 7:7-11'},
   {q:'Qual é o centro do discurso?',
    com:'Guardai muito a vossa alma, para amardes ao Senhor (Js 23:11). A lei toda pende do amor a Deus (Dt 6:5; Mt 22:37).', refs:'Dt 6:5; Js 23:11; Mt 22:37-38'},
   {q:'O que o aviso de Js 23:15 ensina sobre a fidelidade de Deus?',
    ops:['Deus cumpre tanto as promessas quanto os avisos','Deus cumpre as promessas, mas esquece os avisos que fez','Deus faz avisos só para assustar, sem intenção de agir'],
    com:'Assim como veio todo o bem, assim trará todo o mal anunciado, se o povo quebrar a aliança (Js 23:15-16).', refs:'Js 23:14-16; Jz 2:1-3'}
  ],
  comparar:{t:'despedidas', passagens:[
    {ref:'Js 23:14', t:'Eis que vou hoje pelo caminho de toda a terra.'},
    {ref:'1Rs 2:2', t:'Eu vou pelo caminho de toda a terra; esforça-te, pois, e sê homem.'},
    {ref:'2Tm 4:6-7', t:'O tempo da minha partida está próximo. Combati o bom combate.'}],
   q:'O que essas passagens mostram?',
   com:'Josué, Davi e Paulo terminaram apontando para a fidelidade de Deus e chamando os que ficam a perseverar.'},
  cristo:'Josué se despediu dizendo: o Senhor pelejou por vós. Jesus, antes de partir, disse: tende bom ânimo, eu venci o mundo (Jo 16:33). Ele guarda a nossa alma e nos manda guardar-nos dos ídolos (1Jo 5:21), porque nele nenhuma promessa falha.',
  aplicar:['Liste três coisas que Deus já fez por você antes de pedir algo hoje.','Identifique um "laço" (hábito, amizade, ídolo) e tome uma atitude concreta.']
 }});

/* ===================== Js 24 ===================== */
CAPS.push({...ERA, id:'js-23', title:'Josué 24: eu e a minha casa serviremos ao Senhor', ref:'Js 24',
 scenes:[
  {place:'Assembleia em Siquém', ref:'Js 24:1-13', bg:'siquem', cue:'abraao', flags:{altar:true, gente:[{...JOS, x:140},...HEB.slice(0,2).map((h,i) => ({...h, x:230 + i*60}))]},
   hot:[{n:'historia',x:300,y:240,label:'Eu vos dei a terra'}], beats:[
    {nar:'Depois, Josué ajuntou todas as tribos de Israel em Siquém. E disse: assim diz o Senhor, Deus de Israel: eu tomei a vosso pai Abraão dalém do rio, e o fiz andar por toda a terra de Canaã.', ref:'Js 24:1-3'},
    {game:'lacuna', w:'Abraão', ops:['Noé','Moisés']},
    {nar:'E eu vos dei a terra em que não trabalhastes, e cidades que não edificastes, e habitais nelas; e comeis das vinhas e dos olivais que não plantastes.', ref:'Js 24:13'},
    {game:'ordem', prompt:'Ponha a história que Deus contou em ordem.', items:['Abraão tirado dalém do rio','Jacó e seus filhos descem ao Egito','Moisés, Arão e as pragas','O mar Vermelho','Os amorreus e Balaão','O Jordão e Jericó'], ref:'Js 24:2-13', done:'Em todo o resumo, quem age é Deus: "eu tomei", "eu enviei", "eu vos dei".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Escolhei hoje', ref:'Js 24:14-24', bg:'siquem', cue:'alianca', flags:{altar:true, gente:[{...JOS, x:150},{id:'hebreus',nm:'O povo',r:'laC',x:240}]},
   hot:[{n:'escolhei',x:300,y:240,label:'Deitai fora os deuses'}], beats:[
    {who:'Josué', t:'Escolhei hoje a quem sirvais: se aos deuses a quem serviram vossos pais, ou aos deuses dos amorreus. Porém eu e a minha casa serviremos ao Senhor.', ref:'Js 24:15'},
    {game:'lacuna', w:'casa', ops:['tribo','cidade']},
    {who:'O povo', t:'Nunca nos aconteça que deixemos ao Senhor para servirmos a outros deuses. Serviremos ao Senhor, nosso Deus, e obedeceremos à sua voz.', ref:'Js 24:16,24'},
    {game:'quem', ops:['Josué','O povo'], ref:'Js 24', done:'Josué não aceitou uma resposta fácil: sem deixar os ídolos, não se serve ao Senhor.', items:[
      {t:'Eu e a minha casa serviremos ao Senhor.', who:'Josué', ref:'Js 24:15'},
      {t:'Nunca nos aconteça que deixemos ao Senhor.', who:'O povo', ref:'Js 24:16'},
      {t:'Deitai, pois, agora fora os deuses estranhos.', who:'Josué', ref:'Js 24:23'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A pedra e os três sepulcros', ref:'Js 24:25-33', bg:'siquem', cue:'luto', flags:{altar:true, gente:[{...JOS, x:200}]},
   hot:[{n:'pedra',x:300,y:240,label:'Debaixo do carvalho'}], beats:[
    {nar:'Josué escreveu estas palavras no livro da lei de Deus; e tomou uma grande pedra e a erigiu ali debaixo do carvalho que estava junto ao santuário do Senhor.', ref:'Js 24:26'},
    {game:'lacuna', w:'pedra', ops:['espada','coroa']},
    {nar:'Depois destas coisas, Josué, filho de Num, servo do Senhor, faleceu, sendo da idade de cento e dez anos. Os ossos de José, que os filhos de Israel trouxeram do Egito, enterraram em Siquém.', ref:'Js 24:29,32'},
    {game:'texto', q:'Que promessa antiga foi cumprida no enterro em Siquém?', ops:['Os ossos de José voltaram à terra, como ele pediu','Abraão foi enterrado ali','Moisés entrou na terra'], ref:'Js 24:32; Gn 50:25', tip:'José pediu isso no Egito.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Porém eu e a minha casa serviremos ao Senhor', ref:'Js 24:15'}
  ]}
 ],
 notes:{
  historia:{tipo:'hist', t:'Eu vos dei a terra', p:['Siquém era o lugar da primeira promessa a Abraão na terra (Gn 12:6-7) e do altar de Ebal (Js 8:30-35). Ali Josué renovou a aliança. A forma lembra os tratados do antigo Oriente: o rei se apresenta, conta o que fez, dá as cláusulas, chama testemunhas e registra por escrito.','O resumo começa com Terá, que servia outros deuses além do rio (Js 24:2). Israel não nasceu santo: foi chamado pela graça. E tudo o que tinham, terra, cidades, vinhas, foi dádiva (Js 24:13; Dt 6:10-12).'], src:'Gn 12:6-7; Dt 6:10-12; Js 8:30-35; 24:1-13.'},
  escolhei:{tipo:'teo', t:'Deitai fora os deuses', p:['Josué pôs a escolha diante deles e declarou a sua: eu e a minha casa serviremos ao Senhor (Js 24:15). Henry diz que quem vai para o céu deve estar disposto a nadar contra a corrente.','Quando o povo respondeu depressa, Josué advertiu: não podereis servir ao Senhor, porque é Deus santo e zeloso (Js 24:19). Não era desânimo, mas um chamado a levar a sério: deitai fora os deuses estranhos e inclinai o coração ao Senhor (Js 24:23).'], src:'Js 24:14-24; 1Rs 18:21; Mt 6:24; Matthew Henry, Comentário sobre Josué 24.'},
  pedra:{tipo:'teo', t:'Debaixo do carvalho', p:['Josué escreveu as palavras no livro da lei e levantou uma pedra como testemunha (Js 24:25-27). Uma grande pedra cultual e um templo foram achados em Siquém (Tell Balata), embora a ligação com este texto seja discutida.','O livro termina com três sepulcros: Josué, aos cento e dez anos, como José; os ossos de José, que voltaram como ele pedira (Gn 50:25; Êx 13:19); e Eleazar (Js 24:29-33). Henry lembra que nunca devemos achar que o nosso trabalho para Deus terminou antes de terminar a vida. Israel serviu ao Senhor todos os dias de Josué e dos anciãos (Js 24:31).'], src:'Gn 50:24-26; Êx 13:19; Js 24:25-33; Hb 11:22; Matthew Henry, Comentário sobre Josué 24.'}
 },
 endTitle:'Eu e a minha casa', endText:'Em Siquém, Josué reuniu todas as tribos e contou, na voz de Deus, a história de Abraão até a terra: eu vos tomei, eu vos tirei, eu vos dei. Então disse: escolhei hoje a quem servireis; eu e a minha casa serviremos ao Senhor. O povo prometeu servir, e Josué mandou deixar os deuses estranhos. Escreveu as palavras e levantou uma pedra como testemunha. Josué morreu aos cento e dez anos, e os ossos de José foram enterrados em Siquém.',
 events:[['Todas as tribos em Siquém','Js 24:1'],['Eu vos dei a terra','Js 24:13'],['Escolhei hoje a quem sirvais','Js 24:15'],['Deitai fora os deuses estranhos','Js 24:23'],['A pedra testemunha','Js 24:26'],['Morre Josué; os ossos de José','Js 24:29,32']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ninguém pode servir a dois senhores.','Mt 6:24'],['Crê no Senhor Jesus Cristo e serás salvo, tu e a tua casa.','At 16:31'],['Pela fé, José, próximo da morte... deu ordem acerca de seus ossos.','Hb 11:22']]},
 promessa:{t:'Deus dá o que não plantamos e chama a casa a servi-lo', ref:'Js 24:13,15'},
 versiculo:{v:'Porém eu e a minha casa serviremos ao Senhor', ref:'Js 24:15'},
 conversa:['Onde Josué reuniu o povo? (Js 24:1)','Qual foi a escolha de Josué? (Js 24:15)','De quem eram os ossos enterrados em Siquém? (Js 24:32)'],
 read:'Leiam Josué 24:14-28 e Atos 16:31. Perguntem em família: que "deuses estranhos" precisamos deixar para servir ao Senhor?',
 estudo:{
  leitura:'Gênesis 12:6-7; 50:24-26; Josué 24; 1 Reis 18:21; Mateus 6:24; Atos 16:31',
  interpretar:[
   {q:'Por que Deus conta a história antes de pedir a escolha?',
    ops:['Porque o serviço é resposta à graça que ele mostrou','Porque queria mostrar que o povo não tinha escolha alguma','Porque ninguém sabia de onde Abraão tinha vindo'],
    com:'Eu tomei, eu enviei, eu vos dei (Js 24:3-13). Só depois: agora, pois, temei ao Senhor (Js 24:14).', refs:'Js 24:2-14'},
   {q:'Por que Josué disse "não podereis servir ao Senhor"?',
    com:'Para que o povo não prometesse de modo leviano: Deus é santo e zeloso (Js 24:19). A resposta certa exigia deixar os ídolos (Js 24:23).', refs:'Js 24:19-24'},
   {q:'O que os ossos de José em Siquém mostram?',
    ops:['Que Deus cumpre promessas de séculos','Que José tinha sido rei em Canaã','Que o povo roubou os ossos do Egito'],
    com:'José pediu que levassem os seus ossos (Gn 50:25). Mais de quatro séculos depois, ele "chegou" à terra (Js 24:32).', refs:'Gn 50:24-25; Êx 13:19; Js 24:32; Hb 11:22'}
  ],
  comparar:{t:'a escolha', passagens:[
    {ref:'Js 24:15', t:'Escolhei hoje a quem sirvais... eu e a minha casa serviremos ao Senhor.'},
    {ref:'1Rs 18:21', t:'Até quando coxeareis entre dois pensamentos?'},
    {ref:'Mt 6:24', t:'Ninguém pode servir a dois senhores.'}],
   q:'O que essas passagens mostram?',
   com:'Josué, Elias e Jesus fazem o mesmo chamado: um só Senhor, sem divisão do coração.'},
  cristo:'Josué levou o povo à terra e o chamou a escolher o Senhor, mas a geração seguinte se desviou (Jz 2:10). Jesus, o verdadeiro Josué, nos leva ao descanso eterno e nos dá um coração novo para servi-lo (Hb 4:8-10; Ez 36:26). Nele a promessa se estende à casa: crê, e serás salvo, tu e a tua casa (At 16:31).',
  aplicar:['Diga em família, com palavras suas: "eu e a minha casa serviremos ao Senhor".','Que "deus estranho" (prioridade, medo, hábito) você vai deixar esta semana?']
 }});

})();
