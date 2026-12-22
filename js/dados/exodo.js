/* Era 2 — Do Egito ao Jordão. Lote A: Êxodo 1 a 15, de Moisés ao mar Vermelho (estudos 23 a 27).
   Regras: texto seguindo a ARC de perto, cada linha com o seu versículo; só fala quem o texto diz que falou;
   Deus nunca é desenhado (a sarça, a coluna e o mar aparecem como o texto descreve). */
window.CAPS = window.CAPS || [];
(function(){
const MOI = {id:'moises', nm:'Moisés', k:'old', r:'laA'}, ARAO = {id:'arao', nm:'Arão', r:'laC'}, FARAO = {id:'farao', nm:'Faraó', k:'farao', flip:true};
const ERA = {era:'egito-deserto', eraName:'Do Egito ao Jordão'};

CAPS.push({...ERA, id:'moises-nasce', num:23, title:'A opressão e o nascimento de Moisés', ref:'Êx 1–2',
 scenes:[
  {place:'Um povo que se multiplica', ref:'Êx 1:1-14', bg:'olaria', cue:'luto', flags:{gente:[{id:'hebreus',nm:'Hebreu'},{id:'hebreus',nm:'Hebreu',r:'laC'},{id:'feitor',nm:'Feitor',k:'egy',flip:true}]},
   hot:[{n:'ramesses',x:110,y:250,label:'Pitom e Ramessés'},{n:'multiplicar',x:290,y:260,label:'Frutificaram'}], beats:[
    {nar:'Os filhos de Israel frutificaram, aumentaram e se multiplicaram muito, e a terra se encheu deles.', ref:'Êx 1:7'},
    {nar:'Levantou-se um novo rei sobre o Egito, que não conhecera a José.', ref:'Êx 1:8'},
    {game:'texto', q:'Quem o novo rei do Egito não conhecia?', ops:['José','Abraão','Moisés'], ref:'Êx 1:8', tip:'É o homem que tinha salvado o Egito da fome.'},
    {who:'Faraó', t:'Eis que o povo dos filhos de Israel é muito e mais poderoso do que nós. Usemos sabiamente para com ele, para que não se multiplique.', ref:'Êx 1:9-10'},
    {nar:'Puseram sobre eles maiorais de tributos, e eles edificaram a Faraó as cidades de tesouros, Pitom e Ramessés.', ref:'Êx 1:11'},
    {nar:'Mas quanto mais os afligiam, tanto mais se multiplicavam e tanto mais cresciam.', ref:'Êx 1:12'},
    {game:'lacuna', w:'multiplicavam', ops:['enfraqueciam','espalhavam']},
    {explore:'Toque nos pontos para ler os registros.', minHot:1},
    {nar:'Os egípcios lhes fizeram amargar a vida com dura servidão, em barro e em tijolos.', ref:'Êx 1:14'}
  ]},
  {place:'As parteiras temem a Deus', ref:'Êx 1:15-22', bg:'egito', cue:'luto', flags:{gente:[{...FARAO, flip:false},{id:'sifra',nm:'Sifrá',k:'woman',r:'laE',flip:true},{id:'pua',nm:'Puá',k:'woman',r:'laB',flip:true}]},
   hot:[{n:'parteiras',x:200,y:240,label:'Sifrá e Puá'}], beats:[
    {nar:'O rei do Egito mandou às parteiras das hebreias, Sifrá e Puá, que matassem os meninos ao nascer.', ref:'Êx 1:15-16'},
    {nar:'As parteiras, porém, temeram a Deus e não fizeram como o rei lhes dissera; antes, conservavam os meninos com vida.', ref:'Êx 1:17'},
    {game:'texto', q:'Por que as parteiras não obedeceram ao rei?', ops:['Porque temeram a Deus','Porque não encontraram os meninos','Porque o rei mudou de ideia'], ref:'Êx 1:17', tip:'Leia de novo o que elas temeram.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {nar:'Deus fez bem às parteiras, e o povo se aumentou e se fortaleceu muito.', ref:'Êx 1:20'},
    {nar:'Então Faraó ordenou a todo o seu povo: lançai no rio todo filho que nascer.', ref:'Êx 1:22'},
    {game:'lacuna', w:'rio', ops:['fogo','deserto']}
  ]},
  {place:'A arca entre os juncos', ref:'Êx 2:1-10', bg:'nilo', cue:'sonho', flags:{cesto:true, gente:[{id:'irma',nm:'A irmã',k:'woman',r:'laD',x:110}]},
   hot:[{n:'arca',x:290,y:300,label:'A arca de juncos'},{n:'irma',x:110,y:250,label:'A irmã'}], beats:[
    {nar:'Um homem da casa de Levi casou com uma filha de Levi. Ela teve um filho e, vendo que era formoso, escondeu-o três meses.', ref:'Êx 2:1-2'},
    {nar:'Não podendo mais escondê-lo, fez uma arca de juncos, betumou-a, pôs nela o menino e a pôs nos juncos, à borda do rio.', ref:'Êx 2:3'},
    {nar:'A irmã dele ficou de longe, para saber o que lhe havia de ser feito.', ref:'Êx 2:4'},
    {explore:'Toque nos pontos para ler os registros.', minHot:1},
    {set:{gente:[{id:'irma',nm:'A irmã',k:'woman',r:'laD',x:110},{id:'filha',nm:'Filha de Faraó',k:'woman',r:'laE',x:220}]}, nar:'A filha de Faraó desceu a lavar-se no rio, viu a arca e mandou buscá-la. Abriu-a, e o menino chorava; e moveu-se de compaixão dele.', ref:'Êx 2:5-6'},
    {who:'A irmã do menino', t:'Irei chamar uma ama das hebreias, que crie este menino para ti?', ref:'Êx 2:7'},
    {nar:'A moça chamou a mãe do menino, e a filha de Faraó lhe disse: leva este menino e cria-mo; eu te darei o teu salário.', ref:'Êx 2:8-9'},
    {game:'texto', q:'Quem a irmã chamou para criar o menino?', ops:['A própria mãe dele','Uma serva egípcia','A mulher de Faraó'], ref:'Êx 2:8', tip:'O texto diz: chamou a mãe do menino.'},
    {nar:'Quando o menino cresceu, ela o trouxe à filha de Faraó, que o tomou por filho e lhe chamou Moisés, dizendo: porque das águas o tenho tirado.', ref:'Êx 2:10'},
    {game:'lacuna', w:'águas', ops:['areias','trevas']}
  ]},
  {place:'Moisés foge para Midiã', ref:'Êx 2:11-22', bg:'deserto', cue:'venda', flags:{agar:false, gente:[{...MOI, k:'man'},{id:'filhas',nm:'Filha de Reuel',k:'woman',r:'laB',flip:true},{id:'filhas',nm:'Filha de Reuel',k:'woman',r:'laE',flip:true}]}, beats:[
    {nar:'Já grande, Moisés saiu a seus irmãos e viu as suas cargas. Viu um egípcio ferindo um hebreu; matou o egípcio e o escondeu na areia.', ref:'Êx 2:11-12'},
    {who:'O hebreu', t:'Quem te tem posto a ti por maioral e juiz sobre nós? Pensas matar-me, como mataste o egípcio?', ref:'Êx 2:14'},
    {nar:'Faraó, ouvindo isso, procurou matar Moisés. Mas Moisés fugiu de diante de Faraó, habitou na terra de Midiã e assentou-se junto a um poço.', ref:'Êx 2:15'},
    {game:'map', map:'exodo', at:'gosen', to:'midia', route:['gosen'], note:'midia', prompt:'Para onde Moisés fugiu?', tip:'Fica a leste, além do deserto, do outro lado do golfo.', ok:'Moisés fugiu de diante de Faraó e habitou na terra de Midiã.', wrong:'Não foi para lá: o texto fala de Midiã.', ref:'Êx 2:15'},
    {nar:'Junto ao poço, Moisés defendeu as filhas do sacerdote de Midiã e deu de beber ao rebanho delas. Ficou com aquele homem, que lhe deu Zípora por mulher.', ref:'Êx 2:16-21'},
    {game:'quem', ops:['Faraó','A irmã do menino','O hebreu','Moisés'], ref:'Êx 1–2', done:'Cada fala no seu lugar. E nenhuma delas ainda é de Deus: ele fala no próximo estudo.', items:[
      {t:'Eis que o povo dos filhos de Israel é muito e mais poderoso do que nós.', who:'Faraó', ref:'Êx 1:9'},
      {t:'Irei chamar uma ama das hebreias, que crie este menino para ti?', who:'A irmã do menino', ref:'Êx 2:7'},
      {t:'Quem te tem posto a ti por maioral e juiz sobre nós?', who:'O hebreu', ref:'Êx 2:14'}]}
  ]},
  {place:'Deus ouviu o gemido', ref:'Êx 2:23-25', bg:'olaria', cue:'alianca', flags:{gente:[{id:'hebreus',nm:'Hebreu',bow:20},{id:'hebreus',nm:'Hebreu',r:'laC',bow:20}]}, beats:[
    {nar:'Depois de muitos dias, morreu o rei do Egito. Os filhos de Israel suspiravam por causa da servidão, e o seu clamor subiu a Deus.', ref:'Êx 2:23'},
    {nar:'E ouviu Deus o seu gemido, e lembrou-se Deus do seu concerto com Abraão, com Isaque e com Jacó. E atentou Deus para os filhos de Israel.', ref:'Êx 2:24-25'},
    {game:'texto', q:'Do que Deus se lembrou?', ops:['Do seu concerto com Abraão, Isaque e Jacó','Das cidades de Pitom e Ramessés','Do que Moisés tinha feito'], ref:'Êx 2:24', tip:'É a mesma aliança de Gênesis.'},
    {game:'versiculo', v:'E ouviu Deus o seu gemido, e lembrou-se Deus do seu concerto', ref:'Êx 2:24'}
  ]}
 ],
 notes:{
  ramesses:{tipo:'hist', t:'Pitom e Ramessés', p:['Os hebreus edificaram para Faraó as cidades de tesouros (cidades-armazéns) de Pitom e Ramessés, no delta oriental do Nilo, a região de Gósen (Êx 1:11).','Ramessés costuma ser identificada com Pi-Ramessés, perto da atual Qantir. A data do êxodo é discutida: há quem prefira o século 15 a.C., a partir de 1 Reis 6:1, e quem prefira o século 13 a.C.'], src:'Êx 1:11; 12:37; 1Rs 6:1; K. A. Kitchen, On the Reliability of the Old Testament (2003).'},
  multiplicar:{tipo:'teo', t:'Frutificaram e multiplicaram', p:['Êxodo 1:7 usa as palavras da bênção da criação (Gn 1:28): frutificaram, multiplicaram, encheram a terra. A promessa de uma descendência numerosa a Abraão (Gn 15:5) e a Jacó (Gn 46:3) estava se cumprindo.','Quanto mais os afligiam, mais se multiplicavam (Êx 1:12): nenhum Faraó consegue anular a promessa de Deus.'], src:'Êx 1:7,12; Gn 1:28; 15:5; 46:3.'},
  parteiras:{tipo:'teo', t:'Temer a Deus mais que ao rei', p:['Sifrá e Puá estão entre as poucas pessoas com nome em Êxodo 1, enquanto o próprio Faraó fica sem nome. O texto honra quem temeu a Deus.','Os apóstolos diriam o mesmo princípio diante das autoridades: mais importa obedecer a Deus do que aos homens (At 5:29).'], src:'Êx 1:15-21; At 5:29.'},
  arca:{tipo:'teo', t:'A arca de juncos', p:['A palavra hebraica para a arca de juncos (tevah) só aparece em mais uma história da Bíblia: a arca de Noé (Gn 6:14). Nas duas, Deus guarda a vida dentro de uma arca betumada, acima das águas que trazem morte.','O rio onde Faraó mandou lançar os meninos se torna o lugar onde Deus guarda o libertador.'], src:'Êx 2:3; Gn 6:14; 7:1.'},
  irma:{tipo:'hist', t:'A irmã do menino', p:['Êxodo 2 não diz o nome da irmã. Números 26:59 diz que Anrão e Joquebede tiveram Arão, Moisés e Miriã, sua irmã. Por isso ela costuma ser identificada com Miriã.'], src:'Êx 2:4,7; 6:20; 15:20; Nm 26:59.'},
  midia:{tipo:'hist', t:'Midiã', p:['Os midianitas descendiam de Midiã, filho de Abraão com Quetura (Gn 25:1-2). Viviam a leste do golfo de Ácaba e no deserto ao redor.','O sacerdote de Midiã é chamado Reuel em Êxodo 2:18 e Jetro em Êxodo 3:1. Moisés viveu ali quarenta anos (At 7:29-30).'], src:'Gn 25:1-2; Êx 2:15-22; 3:1; At 7:29-30.'}
 },
 endTitle:'Deus se lembra', endText:'Um rei tentou impedir a promessa e não conseguiu. Deus guardou o libertador nas águas e, quando o povo clamou, lembrou-se da aliança com Abraão, Isaque e Jacó.',
 events:[['Um novo rei que não conhecia José','Êx 1:8'],['A dura servidão em barro e tijolos','Êx 1:14'],['As parteiras temem a Deus','Êx 1:17'],['Moisés é tirado das águas','Êx 2:10'],['Moisés foge para Midiã','Êx 2:15'],['Deus ouve o gemido do povo','Êx 2:24']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé, Moisés, sendo já grande, recusou ser chamado filho da filha de Faraó.','Hb 11:24'],['Ele cuidava que os irmãos entenderiam que Deus lhes havia de dar a liberdade pela sua mão; mas eles não entenderam.','At 7:25']]},
 promessa:{t:'Deus se lembra da aliança com Abraão, Isaque e Jacó', ref:'Êx 2:24'},
 versiculo:{v:'E ouviu Deus o seu gemido, e lembrou-se Deus do seu concerto', ref:'Êx 2:24'},
 conversa:['Por que as parteiras desobedeceram ao rei? (Êx 1:17)','Como Deus guardou a vida de Moisés nas águas? (Êx 2:3-10)','Moisés tentou libertar o povo do seu jeito e fugiu. O que isso ensina? (Êx 2:11-15; At 7:25)'],
 read:'Leiam Êxodo 1–2 e Atos 7:17-29. Perguntem: onde Deus estava agindo antes de Moisés saber?',
 estudo:{
  leitura:'Êxodo 1–2; Atos 7:17-29; Hebreus 11:23-27',
  interpretar:[
   {q:'Êxodo 1:7 diz que os filhos de Israel frutificaram, aumentaram e encheram a terra. Que promessa estava se cumprindo?',
    ops:['A promessa de uma descendência numerosa a Abraão','A promessa de um trono eterno na casa de Davi','A promessa de um profeta maior que Moisés'],
    com:'Deus tinha dito a Abraão que a sua semente seria como as estrelas (Gn 15:5), e a Jacó: farei de ti ali uma grande nação (Gn 46:3). A família de setenta almas virou um povo. A opressão começa justamente porque a promessa estava se cumprindo.', refs:'Gn 15:5; 46:3; Êx 1:7'},
   {q:'Faraó manda lançar os meninos no rio, e Deus guarda o libertador nesse mesmo rio e o faz crescer na casa de Faraó. O que isso mostra sobre os planos de Deus diante dos poderosos?',
    com:'A ordem foi lançar os meninos no rio (Êx 1:22); o menino posto nos juncos é salvo e criado no palácio, com salário pago pela filha de Faraó (Êx 2:9-10). O Salmo 2:4 diz que aquele que habita nos céus se rirá dos que tramam contra o Senhor. Deus usa até a casa do opressor para preparar a libertação.', refs:'Êx 1:22; 2:5-10; Sl 2:4'},
   {q:'Segundo Atos 7:25, o que Moisés pensava quando matou o egípcio?',
    ops:['Que os irmãos entenderiam que Deus os libertaria pela sua mão','Que Faraó o perdoaria por ele ser filho da princesa do Egito','Que os irmãos o fariam rei de Israel naquele mesmo dia'],
    com:'Estêvão diz que Moisés cuidava que os irmãos entenderiam, mas eles não entenderam (At 7:25). Moisés tinha a direção certa e o caminho errado: tentou libertar pela própria força e acabou fugindo. Quarenta anos depois, Deus o mandaria de volta, do jeito de Deus.', refs:'Êx 2:11-15; At 7:23-30'}
  ],
  comparar:{t:'duas arcas', passagens:[
    {ref:'Gn 6:14', t:'Deus manda Noé fazer uma arca e betumá-la por dentro e por fora.'},
    {ref:'Êx 2:3', t:'A mãe de Moisés faz uma arca de juncos, betuma-a e põe nela o menino.'}],
   q:'O que as duas arcas têm em comum?',
   com:'A mesma palavra hebraica aparece só nessas duas histórias. Nas duas, Deus guarda uma vida dentro de uma arca betumada, acima das águas do juízo, para começar algo novo: uma nova humanidade com Noé, a libertação do povo com Moisés.'},
  cristo:'Um rei manda matar os meninos, e o libertador escapa: a história se repete em Belém, quando Herodes manda matar os meninos e Jesus é levado para o Egito (Mt 2:13-16). Como Moisés, Cristo foi rejeitado pelos seus antes de libertá-los (At 7:35). E Hebreus diz que Moisés teve por maiores riquezas o vitupério de Cristo do que os tesouros do Egito (Hb 11:26).',
  aplicar:['Em que situação você precisa temer a Deus mais do que às pessoas, como as parteiras?']
 }});

CAPS.push({...ERA, id:'sarca', num:24, title:'A sarça ardente: EU SOU', ref:'Êx 3–4',
 scenes:[
  {place:'O monte de Deus', ref:'Êx 3:1-6', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'horebe',x:150,y:220,label:'Horebe'},{n:'sarca-fogo',x:280,y:300,label:'A sarça'}], beats:[
    {nar:'Moisés apascentava o rebanho de Jetro, seu sogro, sacerdote de Midiã, e veio ao monte de Deus, a Horebe.', ref:'Êx 3:1'},
    {nar:'Apareceu-lhe o Anjo do Senhor em uma chama de fogo, do meio de uma sarça. A sarça ardia no fogo, e a sarça não se consumia.', ref:'Êx 3:2'},
    {game:'lacuna', w:'consumia', ops:['apagava','movia']},
    {who:'Deus', t:'Moisés, Moisés! Não te chegues para cá; tira os teus sapatos de teus pés, porque o lugar em que tu estás é terra santa.', ref:'Êx 3:4-5'},
    {game:'texto', q:'Por que Moisés devia tirar os sapatos?', ops:['Porque o lugar era terra santa','Porque estava cansado da viagem','Porque ia entrar numa tenda'], ref:'Êx 3:5', tip:'Deus disse como era aquele lugar.'},
    {set:{gente:[{...MOI, x:150, bow:20}]}, who:'Deus', t:'Eu sou o Deus de teu pai, o Deus de Abraão, o Deus de Isaque e o Deus de Jacó.', ref:'Êx 3:6'},
    {nar:'Moisés encobriu o seu rosto, porque temeu olhar para Deus.', ref:'Êx 3:6'},
    {explore:'Toque nos pontos para ler os registros.', minHot:1}
  ]},
  {place:'Tenho visto a aflição do meu povo', ref:'Êx 3:7-12', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]}, beats:[
    {who:'O Senhor', t:'Tenho visto atentamente a aflição do meu povo, que está no Egito, e ouvi o seu clamor; porque conheci as suas dores. Desci para livrá-lo.', ref:'Êx 3:7-8'},
    {nar:'Deus prometeu levar o povo a uma terra boa e larga, a uma terra que mana leite e mel.', ref:'Êx 3:8'},
    {game:'lacuna', w:'leite', ops:['vinho','azeite']},
    {who:'Moisés', t:'Quem sou eu, que vá a Faraó e tire do Egito os filhos de Israel?', ref:'Êx 3:11'},
    {who:'Deus', t:'Certamente eu serei contigo; e isto te será por sinal: servireis a Deus neste monte.', ref:'Êx 3:12'},
    {game:'texto', q:'O que Deus respondeu ao "quem sou eu?" de Moisés?', ops:['Certamente eu serei contigo','Tu és o mais sábio do Egito','Arão irá sozinho'], ref:'Êx 3:11-12', tip:'A resposta fala de quem iria com ele.'}
  ]},
  {place:'EU SOU O QUE SOU', ref:'Êx 3:13-22', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'nome',x:200,y:230,label:'O Nome'}], beats:[
    {who:'Moisés', t:'Quando eu for aos filhos de Israel e eles me disserem: qual é o seu nome?, que lhes direi?', ref:'Êx 3:13'},
    {who:'Deus', t:'EU SOU O QUE SOU. Assim dirás aos filhos de Israel: EU SOU me enviou a vós.', ref:'Êx 3:14'},
    {who:'Deus', t:'O Senhor, o Deus de vossos pais, o Deus de Abraão, o Deus de Isaque e o Deus de Jacó, me enviou a vós; este é o meu nome eternamente.', ref:'Êx 3:15'},
    {game:'lacuna', w:'eternamente', ops:['por um tempo','só no Egito']},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {nar:'Deus avisou que Faraó não deixaria o povo ir, senão por uma mão forte; mas, depois de ferir o Egito, ele os deixaria ir.', ref:'Êx 3:19-20'}
  ]},
  {place:'Os sinais e Arão', ref:'Êx 4:1-17', bg:'sarca', cue:'alianca', flags:{gente:[{...MOI, x:150}]},
   hot:[{n:'eloquente',x:200,y:250,label:'Pesado de boca'}], beats:[
    {who:'Moisés', t:'Mas eis que me não crerão, nem ouvirão a minha voz.', ref:'Êx 4:1'},
    {nar:'O Senhor deu sinais a Moisés: a vara lançada em terra tornou-se em cobra e depois voltou a ser vara; a mão ficou leprosa e voltou a ser sã.', ref:'Êx 4:2-7'},
    {game:'texto', q:'O que aconteceu com a vara de Moisés lançada em terra?', ops:['Tornou-se em cobra','Floresceu','Partiu-se em duas'], ref:'Êx 4:3', tip:'Moisés fugiu de diante dela.'},
    {who:'Moisés', t:'Ah! Senhor! Eu não sou homem eloquente; sou pesado de boca e pesado de língua.', ref:'Êx 4:10'},
    {who:'O Senhor', t:'Quem fez a boca do homem? Não sou eu, o Senhor? Vai, pois, agora, e eu serei com a tua boca e te ensinarei o que hás de falar.', ref:'Êx 4:11-12'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {nar:'Moisés ainda pediu que Deus enviasse outro. A ira do Senhor se acendeu, e ele deu Arão, irmão de Moisés, para falar por ele ao povo.', ref:'Êx 4:13-16'},
    {game:'ordem', prompt:'Ponha em ordem o que aconteceu no monte.', items:['Moisés vê a sarça que não se consome','Deus manda tirar os sapatos','Deus revela o seu nome: EU SOU','A vara se torna em cobra','Arão é dado para falar por Moisés'], ref:'Êx 3–4', done:'Deus respondeu a cada objeção de Moisés com a sua presença e o seu poder.'}
  ]},
  {place:'De volta ao Egito', ref:'Êx 4:18-31', bg:'olaria', cue:'abraao', flags:{gente:[MOI, ARAO, {id:'anciaos',nm:'Ancião',k:'old',r:'laD',flip:true}]}, beats:[
    {nar:'Moisés voltou para o Egito, e Arão foi encontrá-lo no monte de Deus.', ref:'Êx 4:20,27'},
    {nar:'Arão falou ao povo todas as palavras que o Senhor dissera a Moisés, e Moisés fez os sinais perante os olhos do povo.', ref:'Êx 4:29-30'},
    {nar:'E o povo creu; e ouviram que o Senhor visitava os filhos de Israel e que via a sua aflição; inclinaram-se e adoraram.', ref:'Êx 4:31'},
    {game:'texto', q:'Como o povo reagiu aos sinais?', ops:['Creu, inclinou-se e adorou','Expulsou Moisés','Foi contar tudo a Faraó'], ref:'Êx 4:31', tip:'Três verbos no fim do capítulo.'},
    {game:'versiculo', v:'EU SOU O QUE SOU', ref:'Êx 3:14'}
  ]}
 ],
 notes:{
  horebe:{tipo:'hist', t:'Horebe, o monte de Deus', p:['Horebe é outro nome do monte Sinai (compare Êx 3:1,12 com 19:11 e Dt 4:10). A localização exata é discutida; a tradição mais antiga aponta Jebel Musa, no sul da península do Sinai.','Deus disse que o sinal da missão de Moisés seria este: o povo serviria a Deus naquele mesmo monte (Êx 3:12). Isso se cumpre em Êxodo 19.'], src:'Êx 3:1,12; 19:1-2,11; Dt 4:10.'},
  'sarca-fogo':{tipo:'teo', t:'A sarça que não se consumia', p:['Na Bíblia o fogo acompanha muitas vezes a presença santa de Deus (Gn 15:17; Êx 19:18). A sarça arde e não se consome: Deus está presente e não destrói aquilo em que se manifesta.','O Anjo do Senhor que aparece na chama fala como o próprio Deus (Êx 3:2,4,6), como em Gênesis 16. Muitos teólogos reformados o entendem como manifestação do Filho antes da encarnação.'], src:'Êx 3:2-6; Gn 15:17; 16:7-13; Êx 19:18; Jz 13:18-22.'},
  nome:{tipo:'teo', t:'EU SOU', p:['Em Êxodo 3:14 Deus se apresenta como EU SOU O QUE SOU. Dessa forma do verbo ser vem o nome divino que a ARC traduz por Senhor (em maiúsculas em muitas edições). Ele existe por si mesmo, não depende de nada e não muda (Ml 3:6).','Jesus usa as mesmas palavras sobre si: antes que Abraão existisse, eu sou (Jo 8:58). Os ouvintes entenderam e quiseram apedrejá-lo (Jo 8:59).'], src:'Êx 3:14-15; 6:2-3; Ml 3:6; Jo 8:58-59.'},
  eloquente:{tipo:'teo', t:'Quem fez a boca do homem?', p:['Moisés apresenta cinco objeções: quem sou eu; qual é o teu nome; eles não crerão; não sou eloquente; envia outro (Êx 3:11 – 4:13). A cada uma, Deus responde com a sua presença e o seu poder.','Paulo descreve o mesmo padrão: Deus escolheu as coisas fracas deste mundo para confundir as fortes (1Co 1:27).'], src:'Êx 3:11 – 4:17; 1Co 1:27.'}
 },
 endTitle:'EU SOU me enviou', endText:'O Deus de Abraão, Isaque e Jacó viu, ouviu e desceu para livrar o seu povo. A Moisés, que dizia "quem sou eu?", ele respondeu: eu serei contigo.',
 events:[['Moisés vê a sarça que não se consome','Êx 3:2'],['Tira os sapatos: terra santa','Êx 3:5'],['Deus diz: EU SOU O QUE SOU','Êx 3:14'],['A vara se torna em cobra','Êx 4:3'],['Arão é dado para falar por Moisés','Êx 4:14-16'],['O povo crê e adora','Êx 4:31']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Antes que Abraão existisse, eu sou.','Jo 8:58'],['Jesus usa Êxodo 3:6 para ensinar a ressurreição: Deus não é Deus de mortos, mas de vivos.','Mc 12:26-27']]},
 promessa:{t:'O Deus de Abraão, Isaque e Jacó desce para livrar o seu povo', ref:'Êx 3:6-8'},
 versiculo:{v:'EU SOU O QUE SOU', ref:'Êx 3:14'},
 conversa:['Por que Moisés tirou os sapatos diante da sarça? (Êx 3:5)','O que Deus respondeu quando Moisés disse "quem sou eu"? (Êx 3:11-12)','O que o nome EU SOU ensina sobre Deus, e por que Jesus o usou para si? (Êx 3:14; Jo 8:58)'],
 read:'Leiam Êxodo 3 e João 8:56-59. Perguntem: o que muda saber que Deus é EU SOU?',
 estudo:{
  leitura:'Êxodo 3–4; João 8:56-59; Marcos 12:26-27',
  interpretar:[
   {q:'Em Êxodo 3:7-8, que verbos Deus usa para dizer o que fez e vai fazer?',
    ops:['Tenho visto, ouvi, conheci e desci para livrar','Tenho esperado, duvidei, pensei e resolvi mandar','Tenho castigado, esqueci, perdoei e vou esperar'],
    com:'Deus vê a aflição, ouve o clamor, conhece as dores e desce para livrar. É a resposta ao clamor de Êxodo 2:23-25. O Deus de Israel não é distante: ele se envolve com o sofrimento do seu povo.', refs:'Êx 2:23-25; 3:7-8'},
   {q:'Moisés pergunta: quem sou eu? E Deus responde: eu serei contigo (Êx 3:11-12). Por que Deus não responde falando das qualidades de Moisés?',
    com:'A missão não depende de quem Moisés é, mas de quem está com ele. Deus muda o foco de Moisés para si mesmo. É a mesma promessa que Jesus faz ao enviar os discípulos: eis que eu estou convosco todos os dias (Mt 28:20).', refs:'Êx 3:11-12; Mt 28:20'},
   {q:'Como Jesus usou Êxodo 3:6, "Eu sou o Deus de Abraão...", numa discussão com os saduceus?',
    ops:['Para provar a ressurreição: Deus não é Deus de mortos, mas de vivos','Para mostrar que só os patriarcas vivem, e que os outros mortos dormem para sempre','Para ensinar que Moisés era maior que Abraão, Isaque e Jacó juntos'],
    com:'Em Marcos 12:26-27, Jesus lembra que Deus disse "eu sou", e não "eu era", o Deus de Abraão, Isaque e Jacó, séculos depois da morte deles. Deus não é Deus de mortos, mas de vivos. A aliança garante a vida além da morte.', refs:'Mc 12:26-27'}
  ],
  comparar:{t:'EU SOU', passagens:[
    {ref:'Êx 3:14', t:'Deus diz a Moisés: EU SOU O QUE SOU. Assim dirás: EU SOU me enviou a vós.'},
    {ref:'Jo 8:58-59', t:'Jesus diz: antes que Abraão existisse, eu sou. Então pegaram em pedras para lhe atirarem.'}],
   q:'Por que os ouvintes de Jesus quiseram apedrejá-lo?',
   com:'Jesus não disse "antes que Abraão existisse, eu era", mas "eu sou", usando a forma do nome que Deus revelou na sarça. Os ouvintes entenderam que ele se colocava como o próprio Deus e o acusaram de blasfêmia. Jesus é o EU SOU que falou com Moisés.'},
  cristo:'O Deus que desce para livrar o seu povo do Egito desceu de vez em Cristo: o Verbo se fez carne e habitou entre nós (Jo 1:14). Jesus se identifica com o EU SOU da sarça (Jo 8:58) e é o mediador maior que Moisés: Moisés foi fiel como servo na casa de Deus; Cristo, como Filho sobre a sua própria casa (Hb 3:5-6).',
  aplicar:['Que desculpa você tem dado a Deus, como Moisés, para não obedecer? Como "eu serei contigo" responde a ela?']
 }});

CAPS.push({...ERA, id:'pragas', num:25, title:'As pragas', ref:'Êx 5–11',
 scenes:[
  {place:'Deixa ir o meu povo', ref:'Êx 5:1-9', bg:'egito', cue:'venda', flags:{gente:[{...MOI, x:110},{...ARAO, x:160},{...FARAO, x:290}]}, beats:[
    {who:'Moisés e Arão', t:'Assim diz o Senhor, Deus de Israel: Deixa ir o meu povo, para que me celebre uma festa no deserto.', ref:'Êx 5:1'},
    {who:'Faraó', t:'Quem é o Senhor, cuja voz eu ouvirei, para deixar ir Israel? Não conheço o Senhor, nem tampouco deixarei ir Israel.', ref:'Êx 5:2'},
    {game:'texto', q:'Qual foi a resposta de Faraó?', ops:['Não conheço o Senhor e não deixarei Israel ir','Deixarei o povo ir por três dias','Pedirei conselho aos sacerdotes'], ref:'Êx 5:2', tip:'Ele começa com uma pergunta: quem é o Senhor?'},
    {nar:'Naquele mesmo dia, Faraó mandou que não se desse mais palha ao povo para fazer tijolos, mas que fizessem a mesma quantidade de antes.', ref:'Êx 5:6-8'},
    {game:'lacuna', w:'palha', ops:['água','pedra']}
  ]},
  {place:'Por que fizeste mal a este povo?', ref:'Êx 5:15 – 6:9', bg:'olaria', cue:'luto', flags:{gente:[{id:'oficiais',nm:'Oficial',r:'laC'},{...MOI, x:250, flip:true}]},
   hot:[{n:'seis-eu',x:200,y:240,label:'As promessas de Êxodo 6'}], beats:[
    {who:'Os oficiais', t:'O Senhor atente sobre vós e julgue isso, porquanto fizestes o nosso cheiro repelente diante de Faraó.', ref:'Êx 5:21'},
    {who:'Moisés', t:'Senhor! Por que fizeste mal a este povo? Por que me enviaste? Desde que entrei a Faraó, ele maltratou este povo.', ref:'Êx 5:22-23'},
    {who:'O Senhor', t:'Eu sou o Senhor, e vos tirarei de debaixo das cargas do Egito, e vos tomarei por meu povo, e serei vosso Deus.', ref:'Êx 6:6-7'},
    {game:'lacuna', w:'povo', ops:['servos','exército']},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {nar:'Moisés falou assim aos filhos de Israel, mas eles não ouviram, por causa da ânsia de espírito e da dura servidão.', ref:'Êx 6:9'},
    {game:'texto', q:'Por que o povo não ouviu Moisés?', ops:['Por causa da ânsia de espírito e da dura servidão','Porque não acreditava em Deus nenhum','Porque Faraó os proibiu de ouvir'], ref:'Êx 6:9', tip:'O texto dá duas razões.'}
  ]},
  {place:'O dedo de Deus', ref:'Êx 7:14 – 10:29', bg:'egito', cue:'venda', flags:{gente:[{...MOI, x:110},{...ARAO, x:160},{...FARAO, x:290}]},
   hot:[{n:'deuses-egito',x:120,y:250,label:'Os deuses do Egito'},{n:'coracao',x:290,y:250,label:'O coração de Faraó'}], beats:[
    {nar:'Arão estendeu a vara sobre as águas, e todas as águas do rio se tornaram em sangue. Os magos fizeram o mesmo, e o coração de Faraó se endureceu.', ref:'Êx 7:20-22'},
    {nar:'Vieram as rãs e depois os piolhos. Na praga dos piolhos, os magos não puderam imitar e disseram a Faraó:', ref:'Êx 8:6,17-18'},
    {who:'Os magos', t:'Isto é o dedo de Deus.', ref:'Êx 8:19'},
    {game:'ordem', prompt:'Ponha em ordem estas pragas.', items:['As águas se tornam em sangue','As rãs','A saraiva','Os gafanhotos','As trevas'], ref:'Êx 7–10', done:'Água, rãs, piolhos, moscas, peste, úlceras, saraiva, gafanhotos e trevas: nove golpes antes da última praga.'},
    {nar:'O Senhor fez separação: nas moscas, na peste, na saraiva e nas trevas, a terra de Gósen, onde estava Israel, foi poupada.', ref:'Êx 8:22-23; 9:4,26; 10:23'},
    {game:'texto', q:'O que havia em Gósen durante as trevas?', ops:['Os filhos de Israel tinham luz nas suas habitações','Gósen também ficou em trevas','Os egípcios fugiram para lá'], ref:'Êx 10:23', tip:'O contrário das trevas.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:1},
    {nar:'Faraó prometia deixar o povo ir e voltava atrás. Ora o texto diz que ele agravou o seu coração, ora que o Senhor endureceu o coração de Faraó.', ref:'Êx 8:15,32; 9:12'},
    {game:'lacuna', w:'agravou', ops:['abriu','quebrou']}
  ]},
  {place:'A última praga anunciada', ref:'Êx 11', bg:'egito', cue:'luto', flags:{gente:[{...MOI, x:120},{...FARAO, x:280}]}, beats:[
    {who:'Moisés', t:'Assim o Senhor tem dito: À meia-noite eu sairei pelo meio do Egito; e todo primogênito na terra do Egito morrerá.', ref:'Êx 11:4-5'},
    {nar:'Mas contra os filhos de Israel nem um cão moveria a sua língua, para que saibais que o Senhor fez diferença entre os egípcios e os israelitas.', ref:'Êx 11:7'},
    {game:'texto', q:'O que o Senhor queria que todos soubessem?', ops:['Que ele faz diferença entre os egípcios e Israel','Que Moisés era mais forte que os magos','Que Israel devia ficar no Egito'], ref:'Êx 11:7', tip:'Leia o fim do versículo 7.'},
    {game:'quem', ops:['Faraó','Os magos','Moisés','O Senhor'], ref:'Êx 5–8', done:'Faraó resistiu, os magos reconheceram, Moisés reclamou, e o Senhor prometeu.', items:[
      {t:'Quem é o Senhor, cuja voz eu ouvirei?', who:'Faraó', ref:'Êx 5:2'},
      {t:'Isto é o dedo de Deus.', who:'Os magos', ref:'Êx 8:19'},
      {t:'Por que fizeste mal a este povo? Por que me enviaste?', who:'Moisés', ref:'Êx 5:22'},
      {t:'Vos tomarei por meu povo, e serei vosso Deus.', who:'O Senhor', ref:'Êx 6:7'}]},
    {game:'versiculo', v:'os egípcios saberão que eu sou o Senhor', ref:'Êx 7:5'}
  ]}
 ],
 notes:{
  'seis-eu':{tipo:'teo', t:'Eu sou o Senhor: as promessas de Êxodo 6', p:['Em Êxodo 6:6-8 Deus promete: vos tirarei, vos livrarei, vos resgatarei, vos tomarei por meu povo, serei vosso Deus, vos levarei à terra. As promessas começam e terminam com "eu sou o Senhor".','A fórmula "vos tomarei por meu povo e serei vosso Deus" é a da aliança com Abraão (Gn 17:7) e reaparece até o fim da Bíblia (Jr 31:33; Ap 21:3).'], src:'Êx 6:2-8; Gn 17:7; Jr 31:33; Ap 21:3.'},
  'deuses-egito':{tipo:'hist', t:'Os deuses do Egito', p:['O Senhor diz que executaria juízos sobre todos os deuses do Egito (Êx 12:12; Nm 33:4). O Egito honrava o Nilo, o sol e muitos animais como sagrados.','Muitos estudiosos leem as pragas como golpes contra essas crenças: o rio que dava vida virou sangue, e o sol escureceu. O texto bíblico afirma o juízo sobre os deuses de modo geral, sem ligar cada praga a um deus.'], src:'Êx 12:12; Nm 33:4.'},
  coracao:{tipo:'teo', t:'O coração de Faraó', p:['O texto diz que Faraó agravou o seu coração (Êx 8:15,32) e que o Senhor endureceu o coração de Faraó (Êx 9:12; 10:20). As duas coisas são verdadeiras: Faraó é responsável pela sua dureza, e Deus é soberano sobre ela.','Paulo cita Faraó em Romanos 9:17: para isto mesmo te levantei, para em ti mostrar o meu poder e para que o meu nome seja anunciado em toda a terra.'], src:'Êx 4:21; 8:15,32; 9:12,16; Rm 9:17-18.'}
 },
 endTitle:'Sabereis que eu sou o Senhor', endText:'Faraó perguntou quem era o Senhor. Nove pragas depois, o Egito e Israel sabiam a resposta, e a última praga estava anunciada.',
 events:[['Faraó: não conheço o Senhor','Êx 5:2'],['Tijolos sem palha','Êx 5:7'],['Eu sou o Senhor, e vos tirarei','Êx 6:6'],['As águas se tornam em sangue','Êx 7:20'],['O dedo de Deus','Êx 8:19'],['Trevas no Egito, luz em Gósen','Êx 10:22-23'],['O anúncio da última praga','Êx 11:4-5']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Para isto mesmo te levantei, para em ti mostrar o meu poder.','Rm 9:17'],['Pela fé, Moisés deixou o Egito, não temendo a ira do rei.','Hb 11:27']]},
 promessa:{t:'Vos tomarei por meu povo e serei vosso Deus', ref:'Êx 6:7'},
 versiculo:{v:'os egípcios saberão que eu sou o Senhor', ref:'Êx 7:5'},
 conversa:['O que Faraó disse que não conhecia? (Êx 5:2)','Por que o povo não quis ouvir Moisés? (Êx 6:9)','Como Deus mostrou que fazia diferença entre o Egito e Israel? (Êx 8:22-23; 11:7)'],
 read:'Leiam Êxodo 5:1 – 6:9 e Romanos 9:14-18. Perguntem: o que Deus estava mostrando ao Egito e a Israel com as pragas?',
 estudo:{
  leitura:'Êxodo 5–11; Romanos 9:14-18',
  interpretar:[
   {q:'Faraó perguntou: quem é o Senhor? (Êx 5:2). O que as pragas responderam?',
    ops:['Que o Senhor é Deus sobre o Egito e sobre toda a terra','Que o Senhor era o deus dos hebreus, e só mandava em Gósen','Que o Senhor era mais um entre os muitos deuses do Egito'],
    com:'A frase "sabereis que eu sou o Senhor" se repete ao longo das pragas (Êx 7:5,17; 8:22; 9:29; 10:2). Faraó disse que não conhecia o Senhor; ao fim, o Egito e Israel o conheceriam. Os próprios magos reconheceram: isto é o dedo de Deus (Êx 8:19).', refs:'Êx 5:2; 7:5,17; 8:19; 9:29'},
   {q:'Depois do primeiro pedido, a situação piorou: menos palha e o mesmo trabalho (Êx 5). Moisés reclamou com Deus. Como Deus respondeu?',
    com:'Deus não repreende Moisés: responde com o seu nome e as suas promessas. Eu sou o Senhor; tirarei, livrarei, resgatarei, tomarei por meu povo (Êx 6:6-7). Quando o caminho de Deus parece piorar as coisas, a resposta não é uma explicação, mas a revelação de quem ele é.', refs:'Êx 5:22 – 6:8'},
   {q:'O texto diz que Faraó agravou o coração e também que o Senhor o endureceu. Como Paulo usa essa história?',
    ops:['Para mostrar que Deus é soberano até sobre quem o resiste','Para mostrar que Faraó não teve culpa do que fez no Egito','Para mostrar que Deus muda de ideia diante da força'],
    com:'Em Romanos 9:17-18, Paulo cita Êxodo 9:16: Deus levantou Faraó para mostrar o seu poder e para que o seu nome fosse anunciado em toda a terra. Faraó escolheu resistir e é responsável; Deus governa até essa resistência para os seus propósitos.', refs:'Êx 9:16; Rm 9:17-18'}
  ],
  comparar:{t:'as falas de Faraó', passagens:[
    {ref:'Êx 5:2', t:'Faraó: quem é o Senhor, cuja voz eu ouvirei? Não conheço o Senhor.'},
    {ref:'Êx 9:27', t:'Faraó: esta vez pequei; o Senhor é justo, mas eu e o meu povo somos ímpios.'},
    {ref:'Êx 12:31-32', t:'Faraó: levantai-vos, ide, servi ao Senhor; e abençoai-me também a mim.'}],
   q:'O que muda na fala de Faraó?',
   com:'Faraó vai de "não conheço o Senhor" a reconhecer que o Senhor é justo e, por fim, a pedir bênção. Mas a mudança é arrancada pelas pragas, não é arrependimento: logo depois ele persegue o povo (Êx 14:5). Conhecer o poder de Deus não é o mesmo que se render a ele.'},
  cristo:'As pragas mostram o Senhor vencendo os deuses do Egito para libertar o seu povo. Cristo veio para desfazer as obras do diabo (1Jo 3:8) e, na cruz, despojou os principados e potestades, triunfando deles (Cl 2:15). A libertação do Egito aponta para uma libertação maior: todo o que comete pecado é servo do pecado, mas se o Filho vos libertar, verdadeiramente sereis livres (Jo 8:34-36).',
  aplicar:['Em que área da sua vida você tem dito, como Faraó, "não deixarei ir"? O que seria render-se a Deus ali?']
 }});

CAPS.push({...ERA, id:'pascoa', num:26, title:'A Páscoa', ref:'Êx 12–13',
 scenes:[
  {place:'Um cordeiro por família', ref:'Êx 12:1-11', bg:'portas', cue:'alianca', flags:{gente:[{id:'pai',nm:'Pai',x:150},{id:'mae',nm:'Mãe',k:'woman',r:'laE',x:200},{id:'filho',nm:'Filho',s:.7,b:false,r:'laD',x:244}]},
   hot:[{n:'cordeiro',x:120,y:300,label:'O cordeiro'},{n:'calendario',x:280,y:220,label:'O princípio dos meses'}], beats:[
    {nar:'O Senhor disse a Moisés e a Arão que aquele mês seria para Israel o princípio dos meses.', ref:'Êx 12:1-2'},
    {nar:'Cada família tomaria um cordeiro sem mácula, macho de um ano, e o guardaria até o dia catorze do mês.', ref:'Êx 12:3-6'},
    {game:'lacuna', w:'mácula', ops:['lã','nome']},
    {nar:'O cordeiro seria morto à tarde, e do sangue poriam nas duas ombreiras e na verga da porta das casas.', ref:'Êx 12:6-7'},
    {game:'texto', q:'Onde o sangue do cordeiro devia ser posto?', ops:['Nas duas ombreiras e na verga da porta','Sobre o altar do templo','Nas roupas do pai da casa'], ref:'Êx 12:7', tip:'É no lugar por onde se entra na casa.'},
    {nar:'Comeriam a carne assada com pães asmos e ervas amargosas, com os lombos cingidos, sapatos nos pés e cajado na mão, apressadamente.', ref:'Êx 12:8-11'},
    {explore:'Toque nos pontos para ler os registros.', minHot:1}
  ]},
  {place:'Vendo eu sangue', ref:'Êx 12:12-28', bg:'portas', cue:'alianca', flags:{sangue:true}, beats:[
    {who:'O Senhor', t:'Eu passarei pela terra do Egito esta noite e ferirei todo primogênito; e sobre todos os deuses do Egito farei juízos. Eu sou o Senhor.', ref:'Êx 12:12'},
    {who:'O Senhor', t:'E aquele sangue vos será por sinal nas casas em que estiverdes; vendo eu sangue, passarei por cima de vós.', ref:'Êx 12:13'},
    {game:'lacuna', w:'sinal', ops:['enfeite','castigo']},
    {nar:'Aquele dia seria memória, festa ao Senhor nas gerações; e quando os filhos perguntassem o que é aquele culto, os pais diriam: é o sacrifício da páscoa ao Senhor.', ref:'Êx 12:14,26-27'},
    {game:'texto', q:'O que os pais deviam responder quando os filhos perguntassem sobre a Páscoa?', ops:['Que é o sacrifício da páscoa ao Senhor','Que perguntassem ao sacerdote','Que era um segredo da família'], ref:'Êx 12:26-27', tip:'A resposta diz de quem é o sacrifício.'},
    {nar:'Então o povo inclinou-se e adorou, e os filhos de Israel fizeram como o Senhor ordenara a Moisés e a Arão.', ref:'Êx 12:27-28'}
  ]},
  {place:'À meia-noite', ref:'Êx 12:29-36', bg:'egito', cue:'luto', flags:{gente:[{...MOI, x:110},{...ARAO, x:160},{...FARAO, x:290}]},
   hot:[{n:'primogenito',x:200,y:240,label:'O primogênito'}], beats:[
    {nar:'À meia-noite o Senhor feriu todos os primogênitos na terra do Egito, desde o primogênito de Faraó até o do cativo no cárcere. E houve grande clamor no Egito.', ref:'Êx 12:29-30'},
    {who:'Faraó', t:'Levantai-vos, saí do meio do meu povo, vós e os filhos de Israel; e ide, servi ao Senhor, como tendes dito.', ref:'Êx 12:31'},
    {game:'texto', q:'O que Faraó disse depois da última praga?', ops:['Levantai-vos, saí e ide servir ao Senhor','Ficai até que eu mude de ideia','Ide, mas deixai os rebanhos e os filhos'], ref:'Êx 12:31', tip:'Desta vez ele não pôs condições.'},
    {nar:'Os filhos de Israel pediram aos egípcios objetos de prata, de ouro e vestes, e o Senhor deu ao povo graça aos olhos dos egípcios.', ref:'Êx 12:35-36'},
    {game:'lacuna', w:'graça', ops:['medo','ódio']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A saída', ref:'Êx 12:37 – 13:22', bg:'estrada', cue:'abraao', flags:{familia:false, gente:[MOI, ARAO, {id:'povo',nm:'Israelita',k:'woman',r:'laE'},{id:'povo',nm:'Israelita',r:'laD'}]}, beats:[
    {nar:'Os filhos de Israel partiram de Ramessés para Sucote, cerca de seiscentos mil homens a pé, sem contar as crianças.', ref:'Êx 12:37'},
    {game:'map', map:'exodo', at:'gosen', to:'sucote', route:['gosen'], note:'quatrocentos-trinta', prompt:'De Ramessés, para onde os filhos de Israel partiram primeiro?', tip:'É a primeira parada, um pouco a sudeste.', ok:'Partiram os filhos de Israel de Ramessés para Sucote.', wrong:'Ainda não: a primeira parada foi outra.', ref:'Êx 12:37'},
    {nar:'Era o fim dos quatrocentos e trinta anos; naquele mesmo dia, todos os exércitos do Senhor saíram da terra do Egito.', ref:'Êx 12:41'},
    {nar:'Moisés levou consigo os ossos de José, porque José havia feito os filhos de Israel jurar que os levariam.', ref:'Êx 13:19'},
    {game:'texto', q:'O que Moisés levou consigo ao sair do Egito, cumprindo um juramento?', ops:['Os ossos de José','A coroa de Faraó','As tábuas da lei'], ref:'Êx 13:19', tip:'Lembre o fim de Gênesis.'},
    {nar:'O Senhor ia adiante deles, de dia numa coluna de nuvem, para os guiar pelo caminho, e de noite numa coluna de fogo, para os alumiar.', ref:'Êx 13:21'},
    {game:'ordem', prompt:'Ponha em ordem a noite da Páscoa e a saída.', items:['Um cordeiro sem mácula para cada família','O sangue nas ombreiras e na verga','À meia-noite, o juízo sobre os primogênitos','Israel parte de Ramessés para Sucote','A coluna de nuvem e de fogo vai adiante'], ref:'Êx 12–13', done:'Primeiro o sangue, depois a saída: a liberdade veio pela páscoa.'},
    {game:'versiculo', v:'vendo eu sangue, passarei por cima de vós', ref:'Êx 12:13'}
  ]}
 ],
 notes:{
  cordeiro:{tipo:'teo', t:'Um cordeiro sem mácula', p:['O cordeiro devia ser sem defeito, macho de um ano, separado no dia dez e morto no dia catorze (Êx 12:3-6). Nenhum osso dele seria quebrado (Êx 12:46).','João vê isso cumprido na cruz: nenhum dos ossos de Jesus foi quebrado, para que se cumprisse a Escritura (Jo 19:36). Pedro chama Cristo de cordeiro imaculado e incontaminado (1Pe 1:19).'], src:'Êx 12:3-6,46; Jo 19:33-36; 1Pe 1:18-19.'},
  calendario:{tipo:'hist', t:'O princípio dos meses', p:['O mês da Páscoa, chamado abibe (Êx 13:4) e depois nisã (Et 3:7), passou a ser o primeiro mês do ano religioso de Israel, na primavera.','A libertação reorganizou o tempo do povo: a vida de Israel passa a ser contada a partir do que Deus fez.'], src:'Êx 12:2; 13:4; Dt 16:1; Et 3:7.'},
  primogenito:{tipo:'teo', t:'O juízo e o primogênito', p:['Deus tinha avisado Faraó: Israel é meu filho, meu primogênito; deixa ir o meu filho; se recusares, matarei o teu filho, o teu primogênito (Êx 4:22-23).','Depois da Páscoa, todo primogênito de Israel pertence ao Senhor e precisa ser resgatado (Êx 13:2,13-15). A vida foi poupada por causa do sangue de outro.'], src:'Êx 4:22-23; 12:29; 13:2,13-15.'},
  'quatrocentos-trinta':{tipo:'hist', t:'Quatrocentos e trinta anos', p:['Êxodo 12:40-41 diz que a peregrinação dos filhos de Israel durou quatrocentos e trinta anos e que, naquele mesmo dia, saíram do Egito. Deus tinha anunciado a Abraão cerca de quatrocentos anos de aflição (Gn 15:13).','Paulo conta quatrocentos e trinta anos entre a promessa a Abraão e a lei (Gl 3:17). Como contar esse período é discutido entre os estudiosos.'], src:'Êx 12:40-41; Gn 15:13-14; At 7:6; Gl 3:17.'}
 },
 endTitle:'Debaixo do sangue', endText:'Naquela noite, o que separou a vida da morte foi o sangue de um cordeiro na porta. Israel saiu do Egito, e Deus ia adiante, de dia e de noite.',
 events:[['Um cordeiro sem mácula por família','Êx 12:3-5'],['O sangue nas portas','Êx 12:7'],['À meia-noite, os primogênitos','Êx 12:29'],['Faraó manda o povo sair','Êx 12:31'],['De Ramessés a Sucote','Êx 12:37'],['A coluna de nuvem e de fogo','Êx 13:21']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Cristo, nossa páscoa, foi sacrificado por nós.','1Co 5:7'],['Fostes resgatados com o precioso sangue de Cristo, como de um cordeiro imaculado.','1Pe 1:18-19'],['Este cálice é o Novo Testamento no meu sangue.','Lc 22:20']]},
 promessa:{t:'O sangue do cordeiro livra do juízo: a Páscoa aponta para Cristo', ref:'Êx 12:13; 1Co 5:7'},
 versiculo:{v:'vendo eu sangue, passarei por cima de vós', ref:'Êx 12:13'},
 conversa:['Por que o sangue nas portas era o sinal? (Êx 12:13)','O que os pais deviam ensinar aos filhos sobre a Páscoa? (Êx 12:26-27)','Por que Paulo chama Cristo de "nossa páscoa"? (1Co 5:7)'],
 read:'Leiam Êxodo 12:1-14 e Lucas 22:14-20. Perguntem: o que Jesus mostrou ao celebrar a Páscoa com os discípulos?',
 estudo:{
  leitura:'Êxodo 12–13; Lucas 22:7-20; 1 Coríntios 5:7',
  interpretar:[
   {q:'O que livrava uma casa do juízo naquela noite?',
    ops:['O sangue do cordeiro na porta','A oração feita pelo pai de família','A nacionalidade dos moradores'],
    com:'Deus disse: vendo eu sangue, passarei por cima de vós (Êx 12:13). Não era a nacionalidade nem o mérito: o sinal era o sangue. Até estrangeiros podiam celebrar a páscoa se entrassem na aliança (Êx 12:48). O juízo passava por cima por causa da morte de um substituto.', refs:'Êx 12:13,23,48'},
   {q:'A Páscoa devia ser celebrada todos os anos e explicada às crianças (Êx 12:24-27). Por que Deus quis que a salvação fosse lembrada com uma refeição e com as perguntas dos filhos?',
    com:'A libertação não é só uma ideia: é um fato a ser lembrado e contado de geração em geração. A pergunta dos filhos abre a conversa, e os pais testemunham o que Deus fez. Jesus deu à igreja a mesma forma: uma refeição memorial, a ceia, para anunciar a morte do Senhor até que ele venha (1Co 11:26).', refs:'Êx 12:24-27; 1Co 11:23-26'},
   {q:'Que regra sobre o cordeiro João diz ter se cumprido na morte de Jesus?',
    ops:['Nenhum osso seria quebrado','Seria comido com ervas amargosas','Seria separado no dia dez'],
    com:'Êxodo 12:46 manda não quebrar osso do cordeiro. João conta que os soldados quebraram as pernas dos dois crucificados ao lado, mas não as de Jesus, porque já estava morto, para que se cumprisse a Escritura: nenhum dos seus ossos será quebrado (Jo 19:33-36).', refs:'Êx 12:46; Jo 19:33-36'}
  ],
  comparar:{t:'da Páscoa à ceia', passagens:[
    {ref:'Êx 12:13-14', t:'O sangue será por sinal; este dia vos será por memória, festa ao Senhor nas vossas gerações.'},
    {ref:'Lc 22:19-20', t:'Na Páscoa, Jesus toma o pão e o cálice: fazei isto em memória de mim; este cálice é o Novo Testamento no meu sangue.'}],
   q:'O que Jesus fez com a refeição da Páscoa?',
   com:'Na noite da Páscoa, Jesus mostrou que ele é o cordeiro para o qual ela apontava. O sangue que livra não é mais o de um animal na porta, mas o dele, derramado por muitos. A ceia é a nova refeição memorial do povo resgatado.'},
  cristo:'A Páscoa é uma das sombras mais claras de Cristo no Antigo Testamento. Jesus morreu na festa da Páscoa, como cordeiro sem mácula, sem nenhum osso quebrado. Por isso Paulo diz: Cristo, nossa páscoa, foi sacrificado por nós (1Co 5:7). Quem está debaixo do seu sangue é poupado do juízo.',
  aplicar:['Como você explicaria a alguém mais novo o que significa estar "debaixo do sangue" de Cristo?']
 }});

CAPS.push({...ERA, id:'mar-vermelho', num:27, title:'O mar Vermelho', ref:'Êx 13:17 – 15:21',
 scenes:[
  {place:'Encurralados junto ao mar', ref:'Êx 13:17 – 14:14', bg:'mar', cue:'venda', flags:{coluna:true, gente:[{...MOI, x:200},{id:'povo',nm:'Israelita',r:'laC',x:140},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:250}]},
   hot:[{n:'mar-lugar',x:120,y:260,label:'Que mar?'}], beats:[
    {nar:'Deus não levou o povo pelo caminho da terra dos filisteus, que estava mais perto, mas pelo caminho do deserto, junto ao mar Vermelho.', ref:'Êx 13:17-18'},
    {nar:'Faraó se arrependeu de ter deixado o povo ir e o perseguiu com seiscentos carros escolhidos.', ref:'Êx 14:5-7'},
    {game:'lacuna', w:'seiscentos', ops:['sessenta','seis mil']},
    {who:'Os filhos de Israel', t:'Não havia sepulcros no Egito, para nos tirares de lá, para que morramos neste deserto?', ref:'Êx 14:11'},
    {who:'Moisés', t:'Não temais; estai quietos e vede o livramento do Senhor, que hoje vos fará. O Senhor pelejará por vós, e vos calareis.', ref:'Êx 14:13-14'},
    {game:'texto', q:'O que Moisés disse que o Senhor faria?', ops:['Pelejaria pelo povo','Mandaria o povo lutar sozinho','Faria o povo voltar ao Egito'], ref:'Êx 14:14', tip:'Leia a última frase de Moisés.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O mar se abre', ref:'Êx 14:15-22', bg:'mar', cue:'abraao', flags:{aberto:true, coluna:true, noite:true, gente:[{...MOI, x:200}]},
   hot:[{n:'nuvem',x:300,y:220,label:'A coluna'}], beats:[
    {who:'O Senhor', t:'Por que clamas a mim? Dize aos filhos de Israel que marchem. E tu, levanta a tua vara, e estende a tua mão sobre o mar, e fende-o.', ref:'Êx 14:15-16'},
    {nar:'O Anjo de Deus e a coluna de nuvem passaram para trás do povo e ficaram entre o arraial dos egípcios e o de Israel: era nuvem e escuridão para uns, e alumiava a noite para os outros.', ref:'Êx 14:19-20'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {nar:'Moisés estendeu a sua mão sobre o mar, e o Senhor fez retirar o mar por um forte vento oriental toda aquela noite; e as águas foram partidas.', ref:'Êx 14:21'},
    {game:'lacuna', w:'oriental', ops:['ocidental','gelado']},
    {nar:'Os filhos de Israel entraram pelo meio do mar em seco, e as águas lhes foram como muro à sua mão direita e à sua esquerda.', ref:'Êx 14:22'},
    {game:'texto', q:'Como ficaram as águas enquanto Israel passava?', ops:['Como muro à direita e à esquerda','Rasas, até os joelhos','Congeladas pelo frio'], ref:'Êx 14:22', tip:'O texto as compara a uma construção.'}
  ]},
  {place:'As águas voltam', ref:'Êx 14:23-31', bg:'mar', cue:'luto', flags:{rodas:true, gente:[{...MOI, x:200},{id:'povo',nm:'Israelita',r:'laC',x:140},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:250}]}, beats:[
    {nar:'Os egípcios entraram atrás deles até o meio do mar. O Senhor alvoroçou o arraial dos egípcios e tirou as rodas dos seus carros.', ref:'Êx 14:23-25'},
    {who:'Os egípcios', t:'Fujamos da face de Israel, porque o Senhor por eles peleja contra os egípcios.', ref:'Êx 14:25'},
    {game:'texto', q:'O que os próprios egípcios disseram ao fugir?', ops:['O Senhor por eles peleja contra os egípcios','Moisés é um grande guerreiro','O vento mudou por acaso'], ref:'Êx 14:25', tip:'Eles reconheceram quem lutava.'},
    {nar:'Moisés estendeu a mão, e o mar retornou à sua força ao amanhecer e cobriu os carros e os cavaleiros de todo o exército de Faraó.', ref:'Êx 14:27-28'},
    {nar:'Israel viu a grande mão do Senhor; o povo temeu ao Senhor e creu no Senhor e em Moisés, seu servo.', ref:'Êx 14:31'},
    {game:'lacuna', w:'creu', ops:['fugiu','duvidou']}
  ]},
  {place:'O cântico de Moisés', ref:'Êx 15:1-21', bg:'mar', cue:'alianca', flags:{gente:[{...MOI, x:160},{id:'miria',nm:'Miriã',k:'woman',r:'laD',x:220},{id:'povo',nm:'Israelita',k:'woman',r:'laE',x:270}]},
   hot:[{n:'cantico',x:200,y:240,label:'O cântico'}], beats:[
    {who:'Moisés', t:'Cantarei ao Senhor, porque sumamente se exaltou; lançou no mar o cavalo e o seu cavaleiro.', ref:'Êx 15:1'},
    {who:'Moisés', t:'O Senhor é a minha força e o meu cântico; ele me foi por salvação.', ref:'Êx 15:2'},
    {who:'Moisés', t:'Ó Senhor, quem é como tu entre os deuses? Quem é como tu, glorificado em santidade?', ref:'Êx 15:11'},
    {nar:'Então Miriã, a profetisa, irmã de Arão, tomou o tamboril na mão, e todas as mulheres saíram atrás dela com tamboris e com danças.', ref:'Êx 15:20'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ops:['Os filhos de Israel','Moisés','Os egípcios','O Senhor'], ref:'Êx 14', done:'O medo do povo, a fé de Moisés, a fuga dos egípcios e a ordem do Senhor: tudo junto ao mesmo mar.', items:[
      {t:'Não havia sepulcros no Egito?', who:'Os filhos de Israel', ref:'Êx 14:11'},
      {t:'Estai quietos e vede o livramento do Senhor.', who:'Moisés', ref:'Êx 14:13'},
      {t:'Fujamos da face de Israel.', who:'Os egípcios', ref:'Êx 14:25'},
      {t:'Por que clamas a mim? Dize que marchem.', who:'O Senhor', ref:'Êx 14:15'}]},
    {game:'rota', map:'exodo', at:'gosen', stops:['sucote','mar'], prompt:'Trace o caminho do povo: de Gósen até o mar.', ref:'Êx 12:37 – 14:22',
     legs:['A primeira parada depois de Ramessés.'], refs:['Êx 12:37','Êx 14:2,22'],
     tips:['Fica um pouco a sudeste de Ramessés.','O povo acampou junto ao mar, encurralado.'],
     done:'De Ramessés a Sucote e, pelo caminho do deserto, até o mar, que o Senhor abriu.'},
    {game:'versiculo', v:'O Senhor pelejará por vós, e vos calareis', ref:'Êx 14:14'}
  ]}
 ],
 notes:{
  'mar-lugar':{tipo:'hist', t:'Que mar?', p:['O hebraico diz yam suf, que pode significar mar dos juncos. A tradução grega antiga chamou-o de mar Vermelho, e é assim que o Novo Testamento o chama (At 7:36; Hb 11:29).','O lugar exato da travessia é discutido: a região dos lagos Amargos, o lago Timsah ou o golfo de Suez. O texto insiste que foi um mar de verdade, que cobriu todo o exército de Faraó (Êx 14:28).'], src:'Êx 13:18; 14:2,28; At 7:36; Hb 11:29.'},
  nuvem:{tipo:'teo', t:'A coluna de nuvem e de fogo', p:['A coluna é a presença de Deus guiando e protegendo o povo: ia adiante e, no mar, passou para trás, entre Israel e o Egito (Êx 13:21-22; 14:19-20).','O Anjo de Deus ia com a coluna (Êx 14:19). O Senhor que guia também guarda a retaguarda; como diz o salmo: tu me cercaste em volta (Sl 139:5).'], src:'Êx 13:21-22; 14:19-20,24; Ne 9:12; Sl 139:5.'},
  cantico:{tipo:'teo', t:'O cântico de Moisés', p:['Êxodo 15 é o grande cântico de louvor depois da libertação: o povo canta o que Deus fez, não o que o povo fez. O Senhor é a minha força e o meu cântico (Êx 15:2; Sl 118:14).','Em Apocalipse 15:3, os vencedores cantam o cântico de Moisés, servo de Deus, e o cântico do Cordeiro. A libertação do mar é figura da vitória final.'], src:'Êx 15:1-21; Sl 118:14; Ap 15:2-4.'}
 },
 endTitle:'O Senhor pelejou', endText:'Encurralado entre o mar e o exército, Israel viu o Senhor abrir um caminho em seco e fechar as águas sobre os carros de Faraó. O povo creu e cantou.',
 events:[['Faraó persegue com seiscentos carros','Êx 14:7'],['O Senhor pelejará por vós','Êx 14:14'],['Um forte vento oriental parte as águas','Êx 14:21'],['Israel passa em seco','Êx 14:22'],['As águas cobrem os carros','Êx 14:28'],['O cântico de Moisés e de Miriã','Êx 15:1,20']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Todos passaram pelo mar e todos foram batizados em Moisés, na nuvem e no mar.','1Co 10:1-2'],['Pela fé, passaram o mar Vermelho como por terra seca.','Hb 11:29'],['Cantavam o cântico de Moisés, servo de Deus, e o cântico do Cordeiro.','Ap 15:3']]},
 promessa:{t:'O Senhor peleja pelo seu povo e o tira da morte para a vida', ref:'Êx 14:14,30'},
 versiculo:{v:'O Senhor pelejará por vós, e vos calareis', ref:'Êx 14:14'},
 conversa:['O que o povo disse quando viu os egípcios, e o que Moisés respondeu? (Êx 14:10-14)','Quem fez as águas se abrirem: Moisés ou o Senhor? (Êx 14:21)','Sobre o que Moisés e Miriã cantaram? (Êx 15:1-2,21)'],
 read:'Leiam Êxodo 14:10-31 e 1 Coríntios 10:1-4. Perguntem: por que Paulo liga a travessia do mar ao batismo?',
 estudo:{
  leitura:'Êxodo 13:17 – 15:21; 1 Coríntios 10:1-6; Apocalipse 15:2-4',
  interpretar:[
   {q:'Por que Deus não levou o povo pelo caminho mais curto, o da terra dos filisteus?',
    ops:['Para que o povo não se arrependesse ao ver a guerra e voltasse ao Egito','Para que o povo pudesse passar por Edom e comprar ali comida e água','Porque os filisteus eram aliados de Israel e pediriam pagamento pela passagem'],
    com:'Êxodo 13:17: para que porventura o povo não se arrependa, vendo a guerra, e se torne ao Egito. Deus conhece a fraqueza do seu povo e escolhe o caminho mais longo por cuidado, mesmo que pareça levar a um beco sem saída.', refs:'Êx 13:17-18'},
   {q:'Moisés diz "estai quietos e vede" (Êx 14:13), e logo Deus diz "dize que marchem" (Êx 14:15). Como essas duas ordens se encaixam?',
    com:'Ficar quieto é não tentar salvar a si mesmo: o Senhor é quem peleja. Marchar é obedecer e entrar pelo caminho que Deus abre. A fé não é passividade nem esforço próprio: é confiar no que só Deus pode fazer e andar pelo caminho que ele abre.', refs:'Êx 14:13-16'},
   {q:'Como Paulo descreve a travessia do mar em 1 Coríntios 10:1-2?',
    ops:['Todos foram batizados em Moisés, na nuvem e no mar','Todos foram circuncidados em Josué, antes do Jordão','Todos foram lavados por Arão, à porta do tabernáculo'],
    com:'Paulo vê a travessia como figura do batismo: o povo passou pelas águas, unido ao seu mediador, e saiu do domínio de Faraó. Mas ele adverte no mesmo capítulo: Deus não se agradou da maior parte deles (1Co 10:5). O sinal precisa vir junto com a fé.', refs:'1Co 10:1-6'}
  ],
  comparar:{t:'águas e salvação', passagens:[
    {ref:'Gn 1:9', t:'Deus ajunta as águas num lugar, e aparece a porção seca.'},
    {ref:'Êx 14:21-22', t:'O Senhor parte as águas, e Israel entra pelo meio do mar em seco.'},
    {ref:'Ap 15:2-3', t:'Junto ao mar de vidro, os vencedores cantam o cântico de Moisés e o do Cordeiro.'}],
   q:'O que essas passagens mostram sobre a travessia do mar?',
   com:'O Deus que separou as águas na criação as separa de novo para formar um povo livre. A travessia é como uma nova criação. E Apocalipse mostra o povo de Deus, no fim, cantando o mesmo cântico de vitória, agora também do Cordeiro.'},
  cristo:'Israel estava encurralado, sem saída, e o Senhor pelejou por ele. Cristo venceu por nós o inimigo que não podíamos vencer: pela sua morte, aniquilou o que tinha o império da morte e livrou os que estavam sujeitos à servidão (Hb 2:14-15). Por isso o povo de Deus canta, no fim da história, o cântico de Moisés e o cântico do Cordeiro (Ap 15:3).',
  aplicar:['Diante de qual "mar" você está agora? O que significa, para você, "estai quietos e vede o livramento do Senhor"?']
 }});
})();
