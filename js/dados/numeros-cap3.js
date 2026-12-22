/* Números capítulo por capítulo, lote 3: Nm 13 – 17. */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laE'};
const JOS = {id:'josue', nm:'Josué', r:'laB'}, CAL = {id:'calebe', nm:'Calebe', r:'laD'};
const CORA = {id:'cora', nm:'Corá', r:'laC'};
const HEB = [{id:'hebreus',nm:'Hebreu',x:120},{id:'hebreus',nm:'Hebreu',r:'laC',x:200}];
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

/* ===================== Nm 13 ===================== */
CAPS.push({...ERA, id:'nm-12', title:'Números 13: os doze espias e o cacho de Escol', ref:'Nm 13',
 scenes:[
  {place:'Envia homens que espiem', ref:'Nm 13:1-20', bg:'deserto', cue:'alianca', flags:{gente:[{...MOI, x:120},{...JOS, x:200},{...CAL, x:270}]},
   hot:[{n:'doze',x:300,y:240,label:'Um de cada tribo'}], beats:[
    {who:'O Senhor', t:'Envia homens que espiem a terra de Canaã, que eu hei de dar aos filhos de Israel; de cada tribo de seus pais enviareis um homem, sendo cada um maioral entre eles.', ref:'Nm 13:2'},
    {game:'lacuna', w:'espiem', ops:['comprem','destruam']},
    {nar:'E Moisés chamou a Oseias, filho de Num, Josué.', ref:'Nm 13:16'},
    {game:'texto', q:'Quantos espias foram enviados?', ops:['Doze, um de cada tribo','Dois','Setenta'], ref:'Nm 13:2-16', tip:'Um maioral por tribo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O vale de Escol', ref:'Nm 13:21-27', bg:'escol', cue:'abraao', flags:{cacho:true, gente:[{...JOS, x:140},{...CAL, x:230}]},
   hot:[{n:'cacho',x:200,y:260,label:'Leite e mel'}], beats:[
    {nar:'Vieram até ao vale de Escol e dali cortaram um ramo de vide com um cacho de uvas, o qual trouxeram dois homens sobre uma vara.', ref:'Nm 13:23'},
    {game:'lacuna', w:'uvas', ops:['pedras','peixes']},
    {who:'Os espias', t:'Fomos à terra a que nos enviaste; e, verdadeiramente, mana leite e mel, e este é o seu fruto.', ref:'Nm 13:27'},
    {game:'texto', q:'Como os espias descreveram a terra?', ops:['Mana leite e mel','Seca e sem fruto','Cheia de neve'], ref:'Nm 13:27', tip:'O próprio cacho provava.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Como gafanhotos', ref:'Nm 13:28-33', bg:'arraial', cue:'luto', flags:{gente:[{...CAL, x:120},{id:'espia',nm:'Espia',r:'laE',x:210},...HEB.map((h,i) => ({...h, x:270 + i*50}))]},
   hot:[{n:'gafanhotos',x:300,y:240,label:'Vista ou fé'}], beats:[
    {who:'Calebe', t:'Subamos animosamente e possuamo-la em herança; porque certamente prevaleceremos contra ela.', ref:'Nm 13:30'},
    {game:'lacuna', w:'prevaleceremos', ops:['fugiremos','choraremos']},
    {who:'Os espias', t:'Não poderemos subir contra aquele povo, porque é mais forte do que nós. Éramos aos nossos olhos como gafanhotos.', ref:'Nm 13:31,33'},
    {game:'quem', ops:['Calebe','Os espias'], ref:'Nm 13:27-33', done:'Todos viram a mesma terra. Dez olharam para os gigantes; Calebe olhou para a promessa.', items:[
      {t:'Subamos animosamente e possuamo-la em herança.', who:'Calebe', ref:'Nm 13:30'},
      {t:'Não poderemos subir contra aquele povo.', who:'Os espias', ref:'Nm 13:31'},
      {t:'Éramos aos nossos olhos como gafanhotos.', who:'Os espias', ref:'Nm 13:33'}]},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Doze espias são enviados','Atravessam a terra por quarenta dias','Cortam o cacho de Escol','Dizem: mana leite e mel','Mas o povo é forte','Calebe: subamos!','Os dez: somos gafanhotos'], ref:'Nm 13', done:'O relatório começou com o fruto e terminou com o medo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Subamos animosamente e possuamo-la em herança', ref:'Nm 13:30'}
  ]}
 ],
 notes:{
  doze:{tipo:'hist', t:'Um de cada tribo', p:['Doze líderes, um por tribo, foram espiar Canaã a partir do deserto de Parã (Nm 13:2-3). Deuteronômio conta que a ideia partiu do povo e Deus a permitiu (Dt 1:22-23).','Moisés mudou o nome de Oseias ("salvação") para Josué ("o Senhor salva") (Nm 13:16). É o mesmo nome que, em grego, se diz Jesus (compare Hb 4:8).'], src:'Nm 13:1-20; Dt 1:19-25; Hb 4:8.'},
  cacho:{tipo:'hist', t:'Leite e mel', p:['Em quarenta dias os espias foram do sul até o norte (Nm 13:21-25). No vale de Escol ("cacho"), perto de Hebrom, cortaram um cacho tão grande que dois homens o levaram numa vara, além de romãs e figos.','Hebrom era a terra onde Abraão, Isaque e Jacó estavam sepultados (Gn 23:19; 50:13). A promessa estava ali, à vista. O fruto confirmava a palavra de Deus: mana leite e mel (Êx 3:8).'], src:'Gn 23:19; Êx 3:8; Nm 13:21-27; Dt 1:24-25.'},
  gafanhotos:{tipo:'teo', t:'Vista ou fé', p:['Dez espias olharam para as cidades muradas e os gigantes, os filhos de Enaque, e concluíram: éramos como gafanhotos (Nm 13:28,33). Henry resume o erro: andamos por vista, e não por fé.','Calebe viu os mesmos gigantes, mas contou com Deus (Nm 13:30). Henry diz que a coragem nessas circunstâncias só podia vir de uma fé forte, que só Calebe e Josué tinham. Paulo escreve: andamos por fé e não por vista (2Co 5:7).'], src:'Nm 13:28-33; 14:24; 2Co 5:7; Hb 3:19; Matthew Henry, Comentário sobre Números 13.'}
 },
 endTitle:'Subamos animosamente', endText:'Deus mandou espiar Canaã, um líder de cada tribo. Em quarenta dias eles atravessaram a terra e trouxeram de Escol um cacho tão grande que dois homens o levaram numa vara. Disseram: a terra mana leite e mel. Mas dez espias olharam para os gigantes e disseram: somos como gafanhotos. Calebe fez calar o povo e disse: subamos, porque certamente venceremos.',
 events:[['Doze espias enviados','Nm 13:2'],['Oseias vira Josué','Nm 13:16'],['O cacho de Escol','Nm 13:23'],['Mana leite e mel','Nm 13:27'],['Subamos animosamente','Nm 13:30'],['Como gafanhotos','Nm 13:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Porque andamos por fé e não por vista.','2Co 5:7'],['Se Deus é por nós, quem será contra nós?','Rm 8:31'],['E vemos que não puderam entrar por causa da sua incredulidade.','Hb 3:19']]},
 promessa:{t:'O que Deus promete, ele dá', ref:'Nm 13:2; Rm 8:31'},
 versiculo:{v:'Subamos animosamente e possuamo-la em herança', ref:'Nm 13:30'},
 conversa:['O que os espias trouxeram de Escol? (Nm 13:23)','O que os dez espias disseram? (Nm 13:31-33)','O que Calebe disse? (Nm 13:30)'],
 read:'Leiam Números 13:25-33 e Romanos 8:31. Perguntem: que "gigante" me faz esquecer a promessa de Deus?',
 estudo:{
  leitura:'Números 13; Deuteronômio 1:19-33; Romanos 8:31-39; 2 Coríntios 5:7; Hebreus 3:16-19',
  interpretar:[
   {q:'Onde estava o erro dos dez espias?',
    ops:['Olharam para os gigantes e esqueceram a promessa','Mentiram sobre os frutos e esconderam as uvas','Contaram menos cidades do que havia na terra'],
    com:'Eles confirmaram que a terra era boa (Nm 13:27), mas mediram a luta pela própria força: éramos como gafanhotos (Nm 13:33). Deus nem entrou na conta.', refs:'Nm 13:27-33; Hb 3:19'},
   {q:'O que deu coragem a Calebe?',
    com:'A promessa de Deus. A terra era aquela "que eu hei de dar" (Nm 13:2). Calebe tinha "outro espírito" e perseverou em seguir o Senhor (Nm 14:24).', refs:'Nm 13:2,30; 14:24'},
   {q:'Por que o nome de Josué é importante?',
    ops:['Significa "o Senhor salva", o mesmo nome de Jesus','Significa "homem de guerra", o mesmo nome de Calebe','Significa "filho de Num", o mesmo nome de Moisés'],
    com:'Moisés mudou Oseias para Josué (Nm 13:16). Josué levou o povo à terra; Jesus, o maior Josué, nos leva ao descanso de Deus (Hb 4:8-10).', refs:'Nm 13:16; Mt 1:21; Hb 4:8-10'}
  ],
  comparar:{t:'vista e fé', passagens:[
    {ref:'Nm 13:33', t:'Éramos aos nossos olhos como gafanhotos.'},
    {ref:'Nm 13:30', t:'Certamente prevaleceremos contra ela.'},
    {ref:'2Co 5:7', t:'Porque andamos por fé e não por vista.'}],
   q:'O que essas passagens mostram?',
   com:'Os mesmos fatos, dois olhares. A fé não nega os gigantes: conta com Deus.'},
  cristo:'Os espias viram a terra e o fruto, mas não confiaram. Josué, cujo nome significa "o Senhor salva", acreditou. Jesus é o verdadeiro Josué (Hb 4:8-10): ele venceu o gigante maior, a morte, e nos leva à herança prometida (1Pe 1:3-4).',
  aplicar:['Qual "gigante" está te fazendo sentir como gafanhoto? Leia Romanos 8:31 em voz alta.','Seja um "Calebe" para alguém desanimado nesta semana.']
 }});

/* ===================== Nm 14 ===================== */
CAPS.push({...ERA, id:'nm-13', title:'Números 14: a revolta e os quarenta anos', ref:'Nm 14',
 scenes:[
  {place:'Voltemos ao Egito', ref:'Nm 14:1-10', bg:'arraial', cue:'luto', flags:{gente:[{...JOS, x:110},{...CAL, x:180},...HEB.map((h,i) => ({...h, x:250 + i*50}))]},
   hot:[{n:'voltemos',x:300,y:240,label:'Não os temais'}], beats:[
    {who:'O povo', t:'Ah! Se morrêramos na terra do Egito! Ou, ah! Se morrêramos neste deserto! Levantemos um capitão e voltemos ao Egito.', ref:'Nm 14:2,4'},
    {who:'Josué e Calebe', t:'Tão somente não sejais rebeldes contra o Senhor e não temais o povo dessa terra; o Senhor é conosco; não os temais.', ref:'Nm 14:9'},
    {game:'lacuna', w:'conosco', ops:['longe','cansado']},
    {game:'texto', q:'O que o povo quis fazer com Josué e Calebe?', ops:['Apedrejá-los','Fazê-los reis','Mandá-los de volta a Escol'], ref:'Nm 14:10', tip:'Mas a glória do Senhor apareceu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Perdoa, pois, a iniquidade', ref:'Nm 14:11-20', bg:'tabernaculo', cue:'sonho', flags:{gloria:true, gente:[{...MOI, x:200}]},
   hot:[{n:'intercessao',x:300,y:240,label:'Conforme a tua grande misericórdia'}], beats:[
    {who:'Moisés', t:'Perdoa, pois, a iniquidade deste povo, segundo a grandeza da tua benignidade, como também perdoaste a este povo desde a terra do Egito até aqui.', ref:'Nm 14:19'},
    {who:'O Senhor', t:'Conforme à tua palavra, eu lhe perdoei.', ref:'Nm 14:20'},
    {game:'lacuna', w:'perdoei', ops:['esqueci','castiguei']},
    {game:'texto', q:'Em que Moisés baseou o pedido de perdão?', ops:['Na grandeza da bondade de Deus','Nos méritos do povo','Na própria fama'], ref:'Nm 14:17-19', tip:'Ele citou o que Deus disse sobre si mesmo no Sinai.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Quarenta anos', ref:'Nm 14:21-45', bg:'deserto', cue:'luto', flags:{ossos:true, gente:[{...CAL, x:130},{...JOS, x:210}]},
   hot:[{n:'quarenta',x:300,y:270,label:'Um ano por dia'}], beats:[
    {who:'O Senhor', t:'Porém o meu servo Calebe, porquanto nele houve outro espírito, e perseverou em seguir-me, eu o levarei à terra em que entrou.', ref:'Nm 14:24'},
    {game:'lacuna', w:'Calebe', ops:['Corá','Faraó']},
    {nar:'Segundo o número dos dias em que espiastes esta terra, quarenta dias, cada dia representando um ano, levareis sobre vós as vossas iniquidades quarenta anos.', ref:'Nm 14:34'},
    {game:'classificar', prompt:'Quem entraria na terra?', cats:['Entraria','Morreria no deserto'], ref:'Nm 14:29-31', done:'A geração incrédula caiu no deserto; os filhos que ela disse que seriam presa entraram.', items:[
      {t:'Calebe', c:'Entraria', ref:'Nm 14:24,30'},
      {t:'Josué', c:'Entraria', ref:'Nm 14:30'},
      {t:'Os filhos pequenos', c:'Entraria', ref:'Nm 14:31'},
      {t:'Os murmuradores de vinte anos para cima', c:'Morreria no deserto', ref:'Nm 14:29'}]},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['O povo chora a noite toda','Querem voltar ao Egito','Josué e Calebe: não temais','A glória aparece na tenda','Moisés intercede','Deus perdoa, mas jura: quarenta anos','O povo sobe sem Deus e é ferido'], ref:'Nm 14', done:'Perdão não apagou a consequência. E coragem sem Deus também falha (Nm 14:40-45).'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'O Senhor é conosco; não os temais', ref:'Nm 14:9'}
  ]}
 ],
 notes:{
  voltemos:{tipo:'teo', t:'Não os temais', p:['O povo chorou a noite toda e quis escolher um capitão para voltar ao Egito (Nm 14:1-4). Disseram que os filhos seriam presa dos inimigos (Nm 14:3).','Josué e Calebe rasgaram as vestes e disseram: a terra é muito boa; se o Senhor se agradar de nós, nos dará; o Senhor é conosco (Nm 14:7-9). Henry nota que eles garantiram ao povo a bondade da terra. A congregação quis apedrejá-los, mas a glória do Senhor apareceu (Nm 14:10).'], src:'Nm 14:1-10; Dt 1:26-33; Sl 106:24-26; Matthew Henry, Comentário sobre Números 14.'},
  intercessao:{tipo:'teo', t:'Conforme a tua grande misericórdia', p:['Deus disse que destruiria o povo e faria de Moisés uma nação maior (Nm 14:12). Henry observa que Moisés fez humilde intercessão por Israel. Ele não pediu nada para si: pediu pela honra de Deus diante das nações e pela misericórdia que Deus revelou no Sinai (Nm 14:13-19; Êx 34:6-7).','E Deus respondeu: perdoei, conforme à tua palavra (Nm 14:20). Mas acrescentou: toda a terra se encherá da minha glória (Nm 14:21).'], src:'Êx 32:9-14; 34:6-7; Nm 14:11-21; Sl 106:23; Hb 7:25; Matthew Henry, Comentário sobre Números 14.'},
  quarenta:{tipo:'teo', t:'Um ano por dia', p:['Deus perdoou, mas a geração que viu os sinais e o desprezou dez vezes não entraria (Nm 14:22-23). Cada dia de espionagem virou um ano no deserto: quarenta anos (Nm 14:34). Henry diz que Deus fez do pecado deles a sua ruína, tomou-os pela palavra, e os seus corpos caíram no deserto.','Os filhos que eles disseram que seriam presa entrariam na terra (Nm 14:31). No dia seguinte o povo quis subir sem Deus e foi derrotado (Nm 14:40-45). Hebreus usa essa história como aviso: hoje, se ouvirdes a sua voz, não endureçais o coração (Hb 3:7-19).'], src:'Nm 14:22-45; Sl 95:7-11; 1Co 10:5; Hb 3:7-19; Matthew Henry, Comentário sobre Números 14.'}
 },
 endTitle:'O Senhor é conosco', endText:'O povo chorou a noite toda e quis voltar ao Egito. Josué e Calebe disseram: o Senhor é conosco, não temais. O povo quis apedrejá-los, mas a glória do Senhor apareceu. Deus falou em destruir o povo; Moisés intercedeu, e Deus perdoou. Mas aquela geração morreria no deserto, um ano para cada dia da espionagem: quarenta anos. Só Calebe, Josué e os filhos entrariam.',
 events:[['Voltemos ao Egito','Nm 14:4'],['O Senhor é conosco','Nm 14:9'],['A glória aparece','Nm 14:10'],['Moisés intercede','Nm 14:19'],['Eu lhe perdoei','Nm 14:20'],['Quarenta anos','Nm 14:34']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Hoje, se ouvirdes a sua voz, não endureçais o vosso coração.','Hb 3:7-8'],['Mas Deus não se agradou da maior parte deles, pelo que foram prostrados no deserto.','1Co 10:5'],['Vivendo sempre para interceder por eles.','Hb 7:25']]},
 promessa:{t:'Deus perdoa e leva os fiéis à herança', ref:'Nm 14:20,24; Hb 7:25'},
 versiculo:{v:'O Senhor é conosco; não os temais', ref:'Nm 14:9'},
 conversa:['O que o povo quis fazer? (Nm 14:4)','Como Moisés intercedeu? (Nm 14:19)','Por que foram quarenta anos? (Nm 14:34)'],
 read:'Leiam Números 14:6-10,17-24 e Hebreus 3:7-19. Perguntem: onde preciso ouvir a voz de Deus "hoje"?',
 estudo:{
  leitura:'Êxodo 34:6-7; Números 14; Salmo 95; 1 Coríntios 10:1-13; Hebreus 3:7-19',
  interpretar:[
   {q:'Por que o povo quis voltar ao Egito?',
    ops:['Porque acreditou mais no medo que na promessa','Porque sentiu saudade dos amigos que ficaram lá','Porque Faraó mandou mensageiros com promessas'],
    com:'Disseram que morreriam à espada e os filhos seriam presa (Nm 14:3). A incredulidade fez a escravidão parecer melhor que a promessa.', refs:'Nm 14:1-4; Hb 3:19'},
   {q:'Deus perdoou o povo? Então por que eles morreram no deserto?',
    com:'Deus perdoou: não destruiu a nação, como tinha dito (Nm 14:12,20). Mas a geração incrédula colheu a consequência: não entraria na terra (Nm 14:22-23). Perdão não significa ausência de disciplina (Hb 12:6).', refs:'Nm 14:20-23; Hb 12:6-11'},
   {q:'O que aconteceu quando o povo subiu no dia seguinte?',
    ops:['Foi derrotado, porque o Senhor não estava com eles','Foi vencedor, mas perdeu a arca durante a batalha','Foi perdoado, e entrou na terra naquela semana'],
    com:'Moisés avisou: não subais, pois o Senhor não está no meio de vós (Nm 14:42). Coragem sem obediência também é rebeldia (Nm 14:44-45).', refs:'Nm 14:40-45; Dt 1:41-44'}
  ],
  comparar:{t:'hoje', passagens:[
    {ref:'Nm 14:9', t:'O Senhor é conosco; não os temais.'},
    {ref:'Sl 95:8', t:'Não endureçais o vosso coração, como em Meribá.'},
    {ref:'Hb 3:19', t:'E vemos que não puderam entrar por causa da sua incredulidade.'}],
   q:'O que essas passagens mostram?',
   com:'A incredulidade fechou a porta da terra para uma geração. Hebreus chama a igreja a não repetir o erro: crer hoje.'},
  cristo:'Moisés intercedeu e Deus perdoou o povo. Jesus é o intercessor perfeito: vive sempre para interceder por nós (Hb 7:25). Ele é também o fiel que entrou onde Israel falhou: no deserto, foi tentado e não caiu (Mt 4:1-11), e nos leva ao descanso que eles não alcançaram (Hb 4:1-10).',
  aplicar:['Em que você tem olhado para o "Egito" com saudade? Volte-se para a promessa.','Ore por alguém hoje como Moisés orou pelo povo.']
 }});

/* ===================== Nm 15 ===================== */
CAPS.push({...ERA, id:'nm-14', title:'Números 15: quando entrardes na terra', ref:'Nm 15',
 scenes:[
  {place:'Quando entrardes', ref:'Nm 15:1-21', bg:'tabernaculo', cue:'alianca', flags:{fogo:true, gente:[{...MOI, x:150},{id:'sacerdote',nm:'Sacerdote',r:'laB',x:240}]},
   hot:[{n:'quando',x:300,y:240,label:'Uma promessa escondida'}], beats:[
    {who:'O Senhor', t:'Quando entrardes na terra das vossas habitações, que eu vos hei de dar, e ao Senhor fizerdes oferta queimada...', ref:'Nm 15:2-3'},
    {game:'lacuna', w:'entrardes', ops:['fugirdes','dormirdes']},
    {nar:'Uma mesma lei e um mesmo direito haverá para vós e para o estrangeiro que peregrina convosco.', ref:'Nm 15:16'},
    {game:'texto', q:'O que esta lei mostrava logo depois da sentença dos quarenta anos?', ops:['Que Deus ainda levaria Israel à terra','Que Israel nunca entraria','Que as ofertas acabariam'], ref:'Nm 15:2', tip:'"Quando entrardes", não "se".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por ignorância ou soberba', ref:'Nm 15:22-36', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:130},{id:'homem-lenha',nm:'Homem com lenha',r:'laC',x:230}]},
   hot:[{n:'soberba',x:300,y:250,label:'Mão levantada'}], beats:[
    {nar:'Se alguma alma pecar por ignorância, oferecerá uma cabra, e o sacerdote fará expiação, e lhe será perdoado.', ref:'Nm 15:27-28'},
    {nar:'Mas a alma que fizer alguma coisa à mão levantada, quer seja dos naturais quer dos estrangeiros, injúria ao Senhor; e tal alma será extirpada do meio do seu povo.', ref:'Nm 15:30'},
    {game:'lacuna', w:'levantada', ops:['lavada','vazia']},
    {game:'classificar', prompt:'Que tipo de pecado é?', cats:['Por ignorância','À mão levantada'], ref:'Nm 15:22-36', done:'O pecado sem saber tinha sacrifício; o desprezo aberto à palavra de Deus era rebelião.', items:[
      {t:'Errar sem perceber a ordem', c:'Por ignorância', ref:'Nm 15:22-24'},
      {t:'A congregação inteira esquecer um mandamento', c:'Por ignorância', ref:'Nm 15:24'},
      {t:'Desprezar a palavra do Senhor de propósito', c:'À mão levantada', ref:'Nm 15:31'},
      {t:'Juntar lenha no sábado, desafiando a lei', c:'À mão levantada', ref:'Nm 15:32-36'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Franjas nas bordas', ref:'Nm 15:37-41', bg:'tendas', cue:'sonho', flags:{gente:[{id:'israelita',nm:'Israelita',r:'laD',x:160},{id:'israelita2',nm:'Israelita',k:'woman',r:'laE',x:250}]},
   hot:[{n:'franjas',x:200,y:250,label:'Um fio azul'}], beats:[
    {who:'O Senhor', t:'Que nas bordas das suas vestes façam franjas, e nas franjas ponham um cordão de azul. E as franjas vos serão para que, vendo-as, vos lembreis de todos os mandamentos do Senhor e os façais.', ref:'Nm 15:38-39'},
    {game:'lacuna', w:'lembreis', ops:['esqueçais','vendais']},
    {nar:'Eu sou o Senhor, vosso Deus, que vos tirei da terra do Egito, para vos ser por Deus.', ref:'Nm 15:41'},
    {game:'ordem', prompt:'Para que serviam as franjas? Ponha em ordem.', items:['Ver as franjas','Lembrar dos mandamentos','Fazer os mandamentos','Não seguir o próprio coração','Ser santo ao seu Deus'], ref:'Nm 15:39-40', done:'Ver, lembrar, obedecer: um fio azul na roupa puxava o coração de volta para Deus.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vendo-as, vos lembreis de todos os mandamentos do Senhor e os façais', ref:'Nm 15:39'}
  ]}
 ],
 notes:{
  quando:{tipo:'teo', t:'Uma promessa escondida', p:['Logo depois da sentença dos quarenta anos, Deus dá leis que começam com "quando entrardes na terra" (Nm 15:2,18). Era uma promessa escondida numa lei: os filhos entrariam, e haveria vinho, azeite e trigo para as ofertas.','A mesma lei valia para o israelita e o estrangeiro que vivesse com eles (Nm 15:15-16). Já ali Deus abria espaço para as nações no seu povo (Ef 2:19).'], src:'Nm 14:31; 15:1-21; Ef 2:11-19.'},
  soberba:{tipo:'teo', t:'Mão levantada', p:['Para o pecado por ignorância havia sacrifício (Nm 15:22-29). Mas pecar "à mão levantada", com desafio aberto, era desprezar a palavra do Senhor (Nm 15:30-31). Henry diz que pecadores presunçosos são os que pecam de propósito contra a vontade e a glória de Deus.','O homem que juntou lenha no sábado é o exemplo (Nm 15:32-36). Henry comenta que Deus zela pela honra dos seus sábados. Davi orou: guarda o teu servo da soberba (Sl 19:13). Hebreus avisa sobre pecar voluntariamente depois de conhecer a verdade (Hb 10:26-29).'], src:'Lv 4; Nm 15:22-36; Sl 19:12-13; Hb 10:26-29; Matthew Henry, Comentário sobre Números 15.'},
  franjas:{tipo:'hist', t:'Um fio azul', p:['Cada israelita devia ter franjas nos quatro cantos da roupa, com um cordão azul (Nm 15:38; Dt 22:12). O azul era a cor do tabernáculo e das vestes do sumo sacerdote: um pedaço do santuário na roupa de todo dia.','Ver, lembrar, obedecer, e não seguir o próprio coração e os próprios olhos (Nm 15:39). Jesus usava essas franjas: a mulher doente tocou "a orla" da sua veste e foi curada (Mt 9:20). Os fariseus as alongavam para se exibir (Mt 23:5).'], src:'Êx 28:31; Nm 15:37-41; Dt 22:12; Mt 9:20-22; 14:36; 23:5.'}
 },
 endTitle:'Quando entrardes na terra', endText:'Logo depois da sentença dos quarenta anos, Deus deu leis para "quando entrardes na terra": a promessa continuava de pé para os filhos. Havia sacrifício para quem pecasse por ignorância, mas quem pecasse à mão levantada desprezava a palavra do Senhor, como o homem que juntou lenha no sábado. E cada israelita devia usar franjas com um cordão azul, para ver, lembrar e obedecer.',
 events:[['Quando entrardes na terra','Nm 15:2'],['Uma mesma lei para o estrangeiro','Nm 15:16'],['Pecado por ignorância','Nm 15:27'],['À mão levantada','Nm 15:30'],['A lenha no sábado','Nm 15:32'],['Franjas com cordão azul','Nm 15:38']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['E eis que uma mulher que havia já doze anos padecia de um fluxo de sangue, chegando por detrás dele, tocou a orla de sua veste.','Mt 9:20'],['Porque, se pecarmos voluntariamente, depois de termos recebido o conhecimento da verdade, já não resta mais sacrifício pelos pecados.','Hb 10:26'],['Já não sois estrangeiros, nem forasteiros, mas concidadãos dos santos.','Ef 2:19']]},
 promessa:{t:'A promessa de Deus continua depois do juízo', ref:'Nm 15:2; Rm 11:29'},
 versiculo:{v:'Vendo-as, vos lembreis de todos os mandamentos do Senhor e os façais', ref:'Nm 15:39'},
 conversa:['Por que a lei começa com "quando entrardes"? (Nm 15:2)','Qual a diferença entre pecar por ignorância e à mão levantada? (Nm 15:27-31)','Para que serviam as franjas? (Nm 15:39)'],
 read:'Leiam Números 15:37-41 e Mateus 9:20-22. Perguntem: o que me ajuda a lembrar da palavra de Deus no dia a dia?',
 estudo:{
  leitura:'Números 15; Salmo 19:12-14; Mateus 9:20-22; Efésios 2:11-19; Hebreus 10:26-31',
  interpretar:[
   {q:'O que "quando entrardes" mostrava logo depois do juízo?',
    ops:['Que Deus manteria a promessa para os filhos','Que Deus tinha mudado de ideia sobre o castigo','Que os filhos seriam castigados junto com os pais'],
    com:'Os pais morreriam no deserto, mas os filhos entrariam (Nm 14:31). As leis de Nm 15 já contam com isso. O juízo não cancelou a promessa.', refs:'Nm 14:31; 15:2,18'},
   {q:'Por que o pecado à mão levantada era tão grave?',
    com:'Porque não era fraqueza nem erro: era desafio aberto, desprezo da palavra do Senhor (Nm 15:30-31). Davi pediu: guarda o teu servo da soberba (Sl 19:13).', refs:'Nm 15:30-31; Sl 19:13; Hb 10:26-29'},
   {q:'Para que serviam as franjas?',
    ops:['Para lembrar os mandamentos e não seguir o próprio coração','Para mostrar a tribo e a riqueza de cada família do povo','Para enfeitar as roupas nos dias de festa e de casamento'],
    com:'Vendo-as, vos lembreis... e não seguireis após o vosso coração (Nm 15:39). Era um lembrete visível da aliança na roupa de todo dia.', refs:'Nm 15:38-40; Dt 6:6-9'}
  ],
  comparar:{t:'a orla da veste', passagens:[
    {ref:'Nm 15:38', t:'Que nas bordas das suas vestes façam franjas.'},
    {ref:'Mt 9:20', t:'Tocou a orla de sua veste.'},
    {ref:'Mt 14:36', t:'E todos os que a tocavam ficavam sãos.'}],
   q:'O que essas passagens mostram?',
   com:'A franja lembrava a lei. Em Jesus, que cumpriu a lei, a orla da veste virou lugar de cura para quem tocava com fé.'},
  cristo:'As franjas lembravam o povo de obedecer, e havia sacrifício para o pecado por ignorância. Jesus cumpriu toda a lei (Mt 5:17), e na sua orla os enfermos achavam cura (Mt 14:36). Na cruz ele orou até pelos que pecavam sem saber: Pai, perdoa-lhes, porque não sabem o que fazem (Lc 23:34).',
  aplicar:['Escolha um "fio azul": um lembrete visível da Palavra para esta semana.','Peça a Deus que guarde você da soberba (Sl 19:13).']
 }});

/* ===================== Nm 16 ===================== */
CAPS.push({...ERA, id:'nm-15', title:'Números 16: a rebelião de Corá', ref:'Nm 16',
 scenes:[
  {place:'Basta-vos!', ref:'Nm 16:1-11', bg:'arraial', cue:'luto', flags:{gente:[{...CORA, x:130},{id:'data',nm:'Datã',r:'laD',x:200},{...MOI, x:300}]},
   hot:[{n:'basta',x:300,y:240,label:'Também o sacerdócio?'}], beats:[
    {who:'Corá', t:'Basta-vos! Pois que toda a congregação é santa, todos eles são santos, e o Senhor está no meio deles; por que, pois, vos elevais sobre a congregação do Senhor?', ref:'Nm 16:3'},
    {game:'lacuna', w:'elevais', ops:['escondeis','cansais']},
    {who:'Moisés', t:'Amanhã pela manhã o Senhor fará saber quem é seu e quem é o santo.', ref:'Nm 16:5'},
    {game:'texto', q:'O que Corá, levita, realmente queria?', ops:['O sacerdócio de Arão','Voltar ao Egito sozinho','Ser pastor de ovelhas'], ref:'Nm 16:9-10', tip:'"E ainda também procurais o sacerdócio?"'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A terra abriu a sua boca', ref:'Nm 16:23-35', bg:'deserto', cue:'luto', flags:{gente:[{...MOI, x:120},...HEB.map((h,i) => ({...h, x:220 + i*60}))]},
   hot:[{n:'terra',x:300,y:270,label:'Coisa nova'}], beats:[
    {who:'Moisés', t:'Desviai-vos, peço-vos, das tendas destes homens ímpios e não toqueis nada do que é seu, para que, porventura, não pereçais em todos os seus pecados.', ref:'Nm 16:26'},
    {nar:'E aconteceu que, acabando ele de falar todas estas palavras, a terra que estava debaixo deles se fendeu. E a terra abriu a sua boca e os tragou com as suas casas.', ref:'Nm 16:31-32'},
    {game:'lacuna', w:'boca', ops:['porta','mão']},
    {game:'texto', q:'O que aconteceu aos duzentos e cinquenta homens com incensários?', ops:['Fogo do Senhor os consumiu','Foram feitos sacerdotes','Fugiram para Moabe'], ref:'Nm 16:35', tip:'Ofereceram incenso sem ser chamados.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Entre os mortos e os vivos', ref:'Nm 16:41-50', bg:'arraial', cue:'sonho', flags:{gente:[{...ARAO, x:200},{id:'morto',nm:'Caído',r:'laD',x:110},...HEB.map((h,i) => ({...h, x:270 + i*50}))]},
   hot:[{n:'entre',x:200,y:230,label:'A praga cessou'}], beats:[
    {who:'O povo', t:'Vós matastes o povo do Senhor.', ref:'Nm 16:41'},
    {nar:'E tomou Arão o incensário, e correu ao meio da congregação; e eis que já a praga havia começado; e deitou incenso nele e fez expiação pelo povo. E estava em pé entre os mortos e os viventes; e cessou a praga.', ref:'Nm 16:47-48'},
    {game:'lacuna', w:'viventes', ops:['pastores','sacerdotes']},
    {game:'ordem', prompt:'Ponha os fatos em ordem.', items:['Corá, Datã e Abirão se levantam','Moisés: amanhã o Senhor mostrará','O povo se afasta das tendas','A terra abre a boca','Fogo consome os 250','O povo murmura no dia seguinte','Arão corre com o incensário'], ref:'Nm 16', done:'O juízo foi justo; mas a misericórdia veio por um sacerdote que correu para o meio da praga.'},
    {game:'quem', ops:['Corá','Moisés','O povo'], ref:'Nm 16', done:'Corá acusou, o povo murmurou, Moisés intercedeu e avisou.', items:[
      {t:'Por que vos elevais sobre a congregação do Senhor?', who:'Corá', ref:'Nm 16:3'},
      {t:'Desviai-vos das tendas destes homens ímpios.', who:'Moisés', ref:'Nm 16:26'},
      {t:'Vós matastes o povo do Senhor.', who:'O povo', ref:'Nm 16:41'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'E estava em pé entre os mortos e os viventes; e cessou a praga', ref:'Nm 16:48'}
  ]}
 ],
 notes:{
  basta:{tipo:'teo', t:'Também o sacerdócio?', p:['Corá era levita, da família de Coate, a que carregava as coisas santas (Nm 16:1; 4:15). Datã e Abirão eram da tribo de Rúben, o primogênito. Juntaram 250 líderes e acusaram Moisés e Arão de se exaltarem (Nm 16:1-3).','O argumento parecia piedoso: todo o povo é santo. Mas Moisés mostrou o motivo: e ainda também procurais o sacerdócio? (Nm 16:10). Henry observa que orgulho e ambição causam grande estrago, tanto na igreja quanto no Estado. Judas cita "a contradição de Corá" como aviso (Jd 11).'], src:'Nm 16:1-11; 26:9-11; Sl 106:16-18; Jd 11; Matthew Henry, Comentário sobre Números 16.'},
  terra:{tipo:'hist', t:'Coisa nova', p:['Moisés pediu que Deus fizesse "coisa nova" para mostrar quem ele enviou (Nm 16:28-30). A terra se abriu e engoliu Datã, Abirão e as tendas de Corá. Depois, fogo do Senhor consumiu os 250 que ofereciam incenso (Nm 16:31-35).','Os incensários deles viraram lâminas para cobrir o altar, como memorial: só a descendência de Arão podia oferecer incenso (Nm 16:38-40). Mas os filhos de Corá não morreram (Nm 26:11): seus descendentes escreveram salmos, como o 42 e o 84.'], src:'Nm 16:28-40; 26:9-11; Sl 42; 84 (títulos).'},
  entre:{tipo:'teo', t:'A praga cessou', p:['No dia seguinte o povo culpou Moisés e Arão pelas mortes (Nm 16:41). Veio uma praga. Arão pegou o incensário, correu para o meio da congregação e fez expiação; ficou em pé entre os mortos e os vivos, e a praga parou (Nm 16:46-48).','O mesmo incenso que matou os rebeldes salvou o povo nas mãos do sacerdote escolhido. Henry vê aí Cristo, que está entre os mortos e os vivos, entre o Juiz eterno e as almas condenadas.'], src:'Nm 16:41-50; Hb 7:25; 1Tm 2:5; Matthew Henry, Comentário sobre Números 16.'}
 },
 endTitle:'Entre os mortos e os vivos', endText:'Corá, levita, com Datã, Abirão e 250 líderes, se levantou contra Moisés e Arão, dizendo que todos eram santos; mas o que ele queria era o sacerdócio. Deus mostrou quem ele tinha escolhido: a terra abriu a boca e engoliu os rebeldes, e fogo consumiu os 250. No dia seguinte o povo murmurou e veio uma praga. Arão correu com o incensário, ficou entre os mortos e os vivos, e a praga parou.',
 events:[['Corá se levanta','Nm 16:1'],['Basta-vos!','Nm 16:3'],['Também o sacerdócio?','Nm 16:10'],['A terra abre a boca','Nm 16:32'],['O povo murmura','Nm 16:41'],['Arão entre os mortos e os vivos','Nm 16:48']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Ai deles! Porque... pereceram na contradição de Coré.','Jd 11'],['Porque há um só Deus e um só Mediador entre Deus e os homens, Jesus Cristo, homem.','1Tm 2:5'],['Ninguém toma para si esta honra, senão o que é chamado por Deus, como Arão.','Hb 5:4']]},
 promessa:{t:'Deus provê um mediador entre a morte e a vida', ref:'Nm 16:48; 1Tm 2:5'},
 versiculo:{v:'E estava em pé entre os mortos e os viventes; e cessou a praga', ref:'Nm 16:48'},
 conversa:['O que Corá realmente queria? (Nm 16:10)','O que aconteceu com os rebeldes? (Nm 16:32-35)','O que Arão fez durante a praga? (Nm 16:47-48)'],
 read:'Leiam Números 16:41-50 e Hebreus 5:1-6. Perguntem: quem está "entre os mortos e os vivos" por nós?',
 estudo:{
  leitura:'Números 16; Salmo 106:16-18; Hebreus 5:1-6; Hebreus 7:23-27; Judas 11',
  interpretar:[
   {q:'O argumento de Corá era "todo o povo é santo". Onde estava o erro?',
    ops:['Usava uma verdade para esconder ambição','Citava uma lei que ainda não existia','Esquecia que ele não era levita'],
    com:'Israel era um povo santo (Êx 19:6), mas Deus tinha escolhido Arão para o sacerdócio (Nm 16:5,10). Corá usou uma verdade para tomar o que não lhe foi dado.', refs:'Êx 19:6; Nm 16:3-11; Hb 5:4'},
   {q:'Por que Moisés mandou o povo se afastar das tendas?',
    com:'Para que ninguém perecesse junto com os rebeldes (Nm 16:26). Juntar-se ao pecado de outros é compartilhar o juízo (Ap 18:4).', refs:'Nm 16:24-27; 2Co 6:17; Ap 18:4'},
   {q:'O que a corrida de Arão com o incensário mostra?',
    ops:['Que o sacerdote escolhido por Deus salva o povo da morte','Que o incenso tinha poder próprio contra qualquer doença','Que Arão queria provar ao povo que era mais corajoso'],
    com:'O povo tinha acusado Arão, e foi ele que correu para salvá-los (Nm 16:41-48). O sacerdote que Deus escolheu ficou entre os mortos e os vivos.', refs:'Nm 16:46-48; Hb 7:25'}
  ],
  comparar:{t:'o mediador', passagens:[
    {ref:'Nm 16:48', t:'E estava em pé entre os mortos e os viventes; e cessou a praga.'},
    {ref:'1Tm 2:5', t:'Um só Mediador entre Deus e os homens, Jesus Cristo, homem.'},
    {ref:'Hb 5:4', t:'Ninguém toma para si esta honra, senão o que é chamado por Deus, como Arão.'}],
   q:'O que essas passagens mostram?',
   com:'O sacerdócio não se toma, se recebe de Deus. Arão ficou entre a vida e a morte; Cristo é o único Mediador.'},
  cristo:'Corá quis tomar o sacerdócio; Deus o confirmou a Arão, que correu e ficou entre os mortos e os vivos. Jesus não tomou para si a honra: foi chamado pelo Pai (Hb 5:5). Ele não só ficou entre a morte e o povo: entrou na morte por nós e parou a "praga" do pecado para sempre (Hb 2:14-15).',
  aplicar:['Há alguma ambição sua disfarçada de "zelo"? Entregue-a a Deus.','Agradeça a Jesus por estar entre você e a morte.']
 }});

/* ===================== Nm 17 ===================== */
CAPS.push({...ERA, id:'nm-16', title:'Números 17: a vara de Arão floresceu', ref:'Nm 17',
 scenes:[
  {place:'Doze varas', ref:'Nm 17:1-7', bg:'santuario', cue:'alianca', flags:{arca:true, gente:[{...MOI, x:100}]},
   hot:[{n:'varas',x:240,y:240,label:'Uma vara por tribo'}], beats:[
    {who:'O Senhor', t:'Toma deles de cada casa paterna uma vara: doze varas. E escreverás o nome de Arão sobre a vara de Levi. E será que a vara do homem que eu tiver escolhido florescerá.', ref:'Nm 17:2-5'},
    {game:'lacuna', w:'florescerá', ops:['quebrará','queimará']},
    {nar:'E Moisés pôs estas varas perante o Senhor na tenda do Testemunho.', ref:'Nm 17:7'},
    {game:'texto', q:'Para que serviriam as doze varas?', ops:['Para mostrar quem Deus escolheu','Para fazer uma cerca','Para acender o fogo'], ref:'Nm 17:5', tip:'A vara do escolhido floresceria.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Flores e amêndoas', ref:'Nm 17:8-9', bg:'santuario', cue:'sonho', flags:{arca:true, gloria:true, gente:[{...MOI, x:100}]},
   hot:[{n:'amendoas',x:240,y:250,label:'Vida de um pau seco'}], beats:[
    {nar:'Sucedeu, pois, que, no dia seguinte, Moisés entrou na tenda do Testemunho, e eis que a vara de Arão, pela casa de Levi, florescia; porque produzira flores, e brotara renovos, e dera amêndoas.', ref:'Nm 17:8'},
    {game:'lacuna', w:'amêndoas', ops:['figos','espinhos']},
    {game:'ordem', prompt:'O que a vara fez numa só noite? Ponha em ordem.', items:['Uma vara seca','Brotou renovos','Produziu flores','Deu amêndoas maduras'], ref:'Nm 17:8', done:'De pau morto a fruto maduro numa noite: só Deus faz isso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Por sinal aos rebeldes', ref:'Nm 17:10-13', bg:'arraial', cue:'luto', flags:{gente:[{...MOI, x:140},{...ARAO, x:210},...HEB.map((h,i) => ({...h, x:280 + i*40}))]},
   hot:[{n:'sinal',x:300,y:240,label:'Guardada diante da arca'}], beats:[
    {who:'O Senhor', t:'Torna a pôr a vara de Arão perante o Testemunho, para que se guarde por sinal para os filhos rebeldes; e tirarás as suas murmurações de diante de mim, para que não morram.', ref:'Nm 17:10'},
    {game:'lacuna', w:'sinal', ops:['lenha','bengala']},
    {game:'classificar', prompt:'O que a vara florida mostrou?', cats:['Verdade','Não é verdade'], ref:'Nm 17', done:'A vara encerrou a disputa: Deus tinha escolhido Arão, e o sinal ficou guardado para lembrar.', items:[
      {t:'Deus escolheu Arão para o sacerdócio', c:'Verdade', ref:'Nm 17:5,8'},
      {t:'A vara devia ser guardada como sinal', c:'Verdade', ref:'Nm 17:10'},
      {t:'Qualquer tribo podia ser sacerdote', c:'Não é verdade', ref:'Nm 17:5'},
      {t:'As outras varas também floresceram', c:'Não é verdade', ref:'Nm 17:8-9'}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'A vara do homem que eu tiver escolhido florescerá', ref:'Nm 17:5'}
  ]}
 ],
 notes:{
  varas:{tipo:'hist', t:'Uma vara por tribo', p:['Depois da revolta de Corá, Deus encerrou a disputa de vez. Cada um dos doze príncipes deu a sua vara, com o seu nome escrito; na de Levi, o nome de Arão (Nm 17:2-3).','As varas ficaram a noite toda diante da arca. A vara era o cajado do líder, um pedaço de madeira morta, sinal da autoridade de cada tribo.'], src:'Nm 17:1-7; Hb 9:4.'},
  amendoas:{tipo:'teo', t:'Vida de um pau seco', p:['De manhã, só a vara de Arão tinha brotado, florido e dado amêndoas maduras, tudo ao mesmo tempo (Nm 17:8). Henry diz que a vara de Arão se tornou um ramo vivo, com brotos, flores e frutos ao mesmo tempo, tudo milagrosamente.','A amendoeira é a primeira árvore a florir no fim do inverno; em hebraico seu nome lembra "vigiar" (Jr 1:11-12). O candelabro do tabernáculo era decorado com flores de amêndoa (Êx 25:33). Vida saindo de madeira morta: sinal de um sacerdócio que dá vida.'], src:'Êx 25:33-34; Nm 17:8; Jr 1:11-12; Matthew Henry, Comentário sobre Números 17.'},
  sinal:{tipo:'teo', t:'Guardada diante da arca', p:['A vara ficou guardada diante do Testemunho, como sinal para os rebeldes (Nm 17:10). Hebreus diz que dentro da arca estavam o vaso do maná, a vara de Arão que floresceu e as tábuas da aliança (Hb 9:4).','O povo, assustado, disse: eis que perecemos (Nm 17:12-13). A resposta vem em Números 18: Deus daria sacerdotes e levitas para levar a culpa do santuário e proteger o povo.'], src:'Nm 17:10-13; 18:1-7; Hb 9:4.'}
 },
 endTitle:'A vara floresceu', endText:'Para acabar com as murmurações, Deus mandou cada príncipe trazer uma vara com o seu nome; na de Levi, o nome de Arão. As doze varas passaram a noite diante da arca. De manhã, a vara de Arão tinha brotado, florido e dado amêndoas. Deus mandou guardá-la diante do Testemunho como sinal para os rebeldes.',
 events:[['Doze varas','Nm 17:2'],['O nome de Arão na vara de Levi','Nm 17:3'],['Diante do Testemunho','Nm 17:7'],['Brotos, flores e amêndoas','Nm 17:8'],['Guardada por sinal','Nm 17:10'],['Eis que perecemos','Nm 17:12']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['A vara de Arão, que tinha florescido, e as tábuas do concerto.','Hb 9:4'],['Declarado Filho de Deus em poder... pela ressurreição dos mortos.','Rm 1:4'],['Assim também Cristo não se glorificou a si mesmo, para se fazer sumo sacerdote.','Hb 5:5']]},
 promessa:{t:'Deus confirma o sacerdote que ele escolheu', ref:'Nm 17:5; Hb 5:5'},
 versiculo:{v:'A vara do homem que eu tiver escolhido florescerá', ref:'Nm 17:5'},
 conversa:['O que estava escrito na vara de Levi? (Nm 17:3)','O que a vara de Arão produziu? (Nm 17:8)','Onde a vara foi guardada? (Nm 17:10; Hb 9:4)'],
 read:'Leiam Números 17:1-10 e Hebreus 9:1-5. Perguntem: como a vara florida aponta para a ressurreição?',
 estudo:{
  leitura:'Números 17; Jeremias 1:11-12; Romanos 1:4; Hebreus 5:1-10; Hebreus 9:1-5',
  interpretar:[
   {q:'Por que Deus usou varas secas?',
    ops:['Porque só ele pode dar vida a madeira morta','Porque eram leves e cabiam dentro do tabernáculo','Porque cada tribo tinha só uma vara para dar'],
    com:'Ninguém podia fingir aquele sinal. Pau seco florescer e dar fruto numa noite mostrava, sem dúvida, a escolha de Deus (Nm 17:5,8).', refs:'Nm 17:5-8'},
   {q:'O que a vara florida dizia aos rebeldes?',
    com:'Que a questão do sacerdócio estava decidida por Deus, não por votação (Nm 17:5,10). O sinal ficou guardado para que não houvesse mais murmuração e morte.', refs:'Nm 17:10; Hb 5:4'},
   {q:'Como a vara de Arão aponta para Cristo?',
    ops:['Vida que sai da morte confirma o sacerdote escolhido','Vara que vira serpente assusta os inimigos do povo','Madeira que dá fruto mostra a riqueza da terra'],
    com:'A vara morta que floresceu confirmou Arão. Jesus foi declarado Filho de Deus em poder pela ressurreição (Rm 1:4) e é o Sumo Sacerdote escolhido pelo Pai (Hb 5:5-6).', refs:'Rm 1:4; Hb 5:5-10'}
  ],
  comparar:{t:'o escolhido', passagens:[
    {ref:'Nm 17:5', t:'A vara do homem que eu tiver escolhido florescerá.'},
    {ref:'Hb 5:5', t:'Cristo não se glorificou a si mesmo, para se fazer sumo sacerdote.'},
    {ref:'Rm 1:4', t:'Declarado Filho de Deus em poder... pela ressurreição dos mortos.'}],
   q:'O que essas passagens mostram?',
   com:'Deus confirmou Arão com vida saindo de madeira morta; confirmou Cristo ressuscitando-o dos mortos.'},
  cristo:'Uma vara morta floresceu e confirmou o sacerdote escolhido por Deus. Jesus foi morto num madeiro e ressuscitou ao terceiro dia: assim o Pai mostrou que ele é o Sumo Sacerdote escolhido (Rm 1:4; Hb 5:5-6). Ele é o sacerdote que dá vida e fruto.',
  aplicar:['Que área da sua vida parece "madeira seca"? Peça a Deus que traga vida ali.','Pare de disputar posições: descanse no que Deus escolheu.']
 }});

})();
