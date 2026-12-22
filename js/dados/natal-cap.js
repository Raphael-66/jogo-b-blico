/* A plenitude dos tempos: Lc 1 – 2; Mt 1. O fim da jornada: de Ur a Belém. */
window.CAPS = window.CAPS || [];
(function(){
const CRI = {era:'cristo', eraName:'A plenitude dos tempos'};
const ZACP = {id:'zacarias_p', nm:'Zacarias', k:'old', r:'laD'};
const ISABEL = {id:'isabel', nm:'Isabel', k:'old', r:'laE'};
const MARIA = {id:'maria', nm:'Maria', k:'woman', r:'laE'};
const JOSE = {id:'jose_n', nm:'José', r:'laC'};
const ANJO = {id:'anjo', nm:'Gabriel', r:'laA'};
const PASTORES = [{id:'pastor',nm:'Pastor',r:'laC',x:110},{id:'pastor',nm:'Pastor',k:'old',r:'laD',x:170},{id:'pastor',nm:'Pastor',r:'laA',x:290}];

/* ===================== Lc 1:5-25 ===================== */
CAPS.push({...CRI, id:'lc-01', title:'Lucas 1:5-25: Zacarias e Isabel', ref:'Lc 1:5-25',
 scenes:[
  {place:'Justos e sem filhos', ref:'Lc 1:5-7', bg:'tendas', cue:'alianca', flags:{gente:[{...ZACP, x:160},{...ISABEL, x:240}]},
   hot:[{n:'herodes',x:300,y:240,label:'Nos dias de Herodes'}], beats:[
    {nar:'Existiu, no tempo de Herodes, rei da Judeia, um sacerdote chamado Zacarias, da ordem de Abias, e cuja mulher era das filhas de Arão; e o seu nome era Isabel. E eram ambos justos perante Deus.', ref:'Lc 1:5-6'},
    {game:'lacuna', w:'Isabel', ops:['Ana','Raquel']},
    {nar:'E não tinham filhos, porque Isabel era estéril, e ambos eram avançados em idade.', ref:'Lc 1:7'},
    {game:'texto', q:'Qual era a dor de Zacarias e Isabel?', ops:['Não tinham filhos e já eram idosos','Eram pobres','Estavam doentes'], ref:'Lc 1:7', tip:'Como Abraão e Sara.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Junto ao altar do incenso', ref:'Lc 1:8-17', bg:'santuario', cue:'alianca', flags:{gloria:true, gente:[{...ZACP, x:160},{...ANJO, x:240}]},
   hot:[{n:'gabriel',x:300,y:240,label:'Depois de 400 anos'}], beats:[
    {nar:'Mas o anjo lhe disse: Zacarias, não temas, porque a tua oração foi ouvida, e Isabel, tua mulher, dará à luz um filho, e lhe porás o nome de João.', ref:'Lc 1:13'},
    {game:'lacuna', w:'João', ops:['Davi','Samuel']},
    {nar:'E irá adiante dele no espírito e virtude de Elias, para converter o coração dos pais aos filhos e os rebeldes, à prudência dos justos, com o fim de preparar ao Senhor um povo bem disposto.', ref:'Lc 1:17'},
    {game:'texto', q:'Em que espírito João viria?', ops:['No espírito e poder de Elias','No espírito de Moisés','No espírito de Davi'], ref:'Lc 1:17', tip:'Como Malaquias prometeu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Mudo até o dia', ref:'Lc 1:18-25', bg:'portas', cue:'alianca', flags:{gente:[{...ZACP, x:200}]},
   hot:[{n:'mudo',x:300,y:240,label:'Tirou o meu opróbrio'}], beats:[
    {nar:'E disse Zacarias ao anjo: Como saberei isso? Pois eu já sou velho, e minha mulher, avançada em idade. E, respondendo o anjo, disse-lhe: Eu sou Gabriel, que assisto diante de Deus.', ref:'Lc 1:18-19'},
    {game:'lacuna', w:'Gabriel', ops:['Miguel','Elias']},
    {nar:'Assim me fez o Senhor, nos dias em que atentou em mim, para destruir o meu opróbrio entre os homens.', ref:'Lc 1:25'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Zacarias e Isabel, justos e sem filhos','Zacarias oferece incenso no templo','O anjo: a tua oração foi ouvida','Lhe porás o nome de João','No espírito e virtude de Elias','Isabel: o Senhor tirou o meu opróbrio'], ref:'Lc 1:5-25', done:'Depois de quatrocentos anos sem profeta, Deus falou de novo, no templo, a um sacerdote idoso. Zacarias e Isabel não tinham filhos, mas o anjo Gabriel anunciou que teriam João, o mensageiro prometido por Malaquias, que viria no espírito de Elias para preparar o caminho do Senhor.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Não temas, porque a tua oração foi ouvida', ref:'Lc 1:13'}
  ]}
 ],
 notes:{
  herodes:{tipo:'hist', t:'Nos dias de Herodes', p:['Herodes, o Grande, governou a Judeia como rei aliado de Roma de 37 a 4 a.C. Construiu muito, inclusive a grande reforma do templo, mas era cruel e desconfiado (Mt 2:16).','Zacarias era sacerdote da turma de Abias, uma das 24 turmas que se revezavam no templo (1Cr 24:10). Ele e Isabel, também de família sacerdotal, eram justos e obedientes, mas não tinham filhos (Lc 1:5-7), como Abraão e Sara, Isaque e Rebeca, Elcana e Ana.'], src:'1Cr 24:1-19; Gn 18:11; 1Sm 1:2; Lc 1:5-7; Mt 2:1-16.'},
  gabriel:{tipo:'teo', t:'Depois de 400 anos', p:['Cada sacerdote podia oferecer o incenso no Santo Lugar talvez uma vez na vida, escolhido por sorteio (Lc 1:9). Enquanto o povo orava do lado de fora, Zacarias viu o anjo à direita do altar (Lc 1:10-11).','Desde Malaquias, Deus não enviava profeta. Agora o silêncio termina no templo, onde Malaquias tinha dito que o Senhor viria (Ml 3:1). O filho se chamaria João ("o Senhor é gracioso") e cumpriria Ml 4:5-6: viria no espírito de Elias para preparar o povo (Lc 1:16-17).'], src:'Êx 30:7-8; Dn 9:21; Ml 3:1; 4:5-6; Lc 1:8-17.'},
  mudo:{tipo:'teo', t:'Tirou o meu opróbrio', p:['Zacarias pediu um sinal, como Abraão (Gn 15:8). O anjo se apresentou: eu sou Gabriel, que estou diante de Deus (Lc 1:19), o mesmo que apareceu a Daniel (Dn 9:21). Por não crer, Zacarias ficou mudo até o nascimento (Lc 1:20).','Isabel concebeu e se escondeu cinco meses, dizendo: o Senhor olhou para mim e tirou a minha vergonha (Lc 1:24-25). Deus responde a orações antigas no seu tempo.'], src:'Gn 15:8; 30:23; Dn 9:21-23; Lc 1:18-25,57-64.'}
 },
 endTitle:'A oração ouvida', endText:'No tempo de Herodes, rei da Judeia, havia um sacerdote chamado Zacarias, casado com Isabel. Os dois eram justos diante de Deus, mas não tinham filhos, porque Isabel era estéril, e ambos já eram idosos. Um dia, Zacarias foi sorteado para entrar no santuário do Senhor e oferecer incenso, enquanto a multidão orava do lado de fora. Então lhe apareceu um anjo do Senhor, de pé à direita do altar. Zacarias ficou assustado, mas o anjo disse: não tenha medo, Zacarias; a sua oração foi ouvida. Isabel lhe dará um filho, e você o chamará João. Ele irá adiante do Senhor no espírito e no poder de Elias, para fazer voltar o coração dos pais aos filhos e preparar um povo para o Senhor. Zacarias perguntou: como terei certeza? Sou velho, e a minha mulher também. O anjo respondeu: eu sou Gabriel, que estou na presença de Deus. Você ficará mudo até o dia em que isso acontecer, porque não creu. Depois, Isabel engravidou e disse: o Senhor fez isto por mim; ele olhou para mim e tirou a minha vergonha.',
 events:[['Zacarias e Isabel','Lc 1:5'],['Sem filhos e idosos','Lc 1:7'],['O incenso no templo','Lc 1:9'],['A tua oração foi ouvida','Lc 1:13'],['No espírito de Elias','Lc 1:17'],['Eu sou Gabriel','Lc 1:19']],
 nt:{t:'O que o Antigo Testamento prometeu e aqui começa a se cumprir', p:[['Eis que eu vos envio o profeta Elias... e converterá o coração dos pais aos filhos.','Ml 4:5-6'],['Eis que eu envio o meu anjo, que preparará o caminho diante de mim.','Ml 3:1'],['Haveria coisa alguma difícil ao Senhor?','Gn 18:14']]},
 promessa:{t:'Deus ouve orações antigas e cumpre as suas promessas', ref:'Lc 1:13'},
 versiculo:{v:'Não temas, porque a tua oração foi ouvida', ref:'Lc 1:13'},
 conversa:['Por que Zacarias e Isabel estavam tristes? (Lc 1:7)','Que nome o filho receberia? (Lc 1:13)','Em que espírito ele viria? (Lc 1:17)'],
 read:'Leiam Malaquias 4:5-6 e Lucas 1:13-17. Perguntem: como Deus ligou o último livro do Antigo Testamento ao começo do Novo?',
 estudo:{
  leitura:'Gênesis 18:9-14; 1 Samuel 1:9-20; Malaquias 3:1; 4:5-6; Lucas 1:5-25,57-80',
  interpretar:[
   {q:'Que histórias do Antigo Testamento Zacarias e Isabel lembram?',
    ops:['Abraão e Sara, Ana e Elcana: casais sem filhos que Deus abençoou','Davi e Bate-Seba, Acabe e Jezabel: casais que perderam os seus filhos','Isaque e Rebeca, Boaz e Rute: casais que deixaram a terra por causa da fome'],
    com:'E não tinham filhos, porque Isabel era estéril, e ambos eram avançados em idade (Lc 1:7).', refs:'Lc 1:7; Gn 18:11; 1Sm 1:2'},
   {q:'Como a missão de João cumpre Malaquias?',
    com:'Ele viria no espírito e poder de Elias para converter os corações dos pais aos filhos e preparar o povo para o Senhor (Lc 1:17; Ml 4:5-6).', refs:'Lc 1:16-17; Ml 3:1; 4:5-6'},
   {q:'Por que Zacarias ficou mudo?',
    ops:['Porque não creu nas palavras do anjo','Porque o susto lhe tirou a voz para sempre','Porque tinha feito voto de silêncio'],
    com:'Ficarás mudo... porquanto não creste nas minhas palavras (Lc 1:20).', refs:'Lc 1:18-22'}
  ],
  comparar:{t:'o fim e o começo', passagens:[
    {ref:'Ml 4:5-6', t:'Eis que eu vos envio o profeta Elias... e converterá o coração dos pais aos filhos.'},
    {ref:'Lc 1:17', t:'Irá adiante dele no espírito e virtude de Elias, para converter o coração dos pais aos filhos.'},
    {ref:'Mt 11:14', t:'É este o Elias que havia de vir.'}],
   q:'O que essas passagens mostram?',
   com:'A última promessa do Antigo Testamento é a primeira a se cumprir no Novo.'},
  cristo:'João nasceu para preparar o caminho de Jesus. Ele mesmo disse: é necessário que ele cresça e que eu diminua (Jo 3:30), e apontou: eis o Cordeiro de Deus, que tira o pecado do mundo (Jo 1:29). Toda a história de Zacarias e Isabel existe por causa daquele que viria logo depois deles.',
  aplicar:['Lembre uma oração antiga e continue confiando que Deus ouve.','Como João, aponte alguém para Jesus esta semana.']
 }});

/* ===================== Lc 1:26-56 ===================== */
CAPS.push({...CRI, id:'lc-02', title:'Lucas 1:26-56: o anúncio a Maria', ref:'Lc 1:26-56',
 scenes:[
  {place:'Nazaré da Galileia', ref:'Lc 1:26-33', bg:'tendas', cue:'alianca', flags:{gloria:true, gente:[{...MARIA, x:160},{...ANJO, x:240}]},
   hot:[{n:'nazare',x:300,y:240,label:'Uma virgem desposada'}], beats:[
    {nar:'E, no sexto mês, foi o anjo Gabriel enviado por Deus a uma cidade da Galileia, chamada Nazaré, a uma virgem desposada com um varão cujo nome era José, da casa de Davi; e o nome da virgem era Maria.', ref:'Lc 1:26-27'},
    {game:'lacuna', w:'Nazaré', ops:['Jericó','Siló']},
    {nar:'E eis que em teu ventre conceberás, e darás à luz um filho, e pôr-lhe-ás o nome de Jesus. Este será grande e será chamado Filho do Altíssimo; e o Senhor Deus lhe dará o trono de Davi, seu pai, e o seu Reino não terá fim.', ref:'Lc 1:31-33'},
    {game:'texto', q:'O que Gabriel disse sobre o reino do filho de Maria?', ops:['Receberia o trono de Davi e o seu reino não teria fim','Seria um reino pequeno','Duraria cem anos'], ref:'Lc 1:32-33', tip:'A promessa a Davi.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Eis aqui a serva do Senhor', ref:'Lc 1:34-38', bg:'tendas', cue:'alianca', flags:{gloria:true, gente:[{...MARIA, x:200}]},
   hot:[{n:'espirito3',x:300,y:240,label:'Nenhuma coisa é impossível'}], beats:[
    {nar:'Descerá sobre ti o Espírito Santo, e a virtude do Altíssimo te cobrirá com a sua sombra; pelo que também o Santo, que de ti há de nascer, será chamado Filho de Deus. Porque para Deus nada é impossível.', ref:'Lc 1:35,37'},
    {game:'lacuna', w:'impossível', ops:['escondido','esquecido']},
    {who:'Maria', t:'Eis aqui a serva do Senhor; cumpra-se em mim segundo a tua palavra.', ref:'Lc 1:38'},
    {game:'texto', q:'Como Maria respondeu?', ops:['Eis aqui a serva do Senhor','Não é possível','Vou pensar'], ref:'Lc 1:38', tip:'Fé e entrega.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A minha alma engrandece ao Senhor', ref:'Lc 1:39-56', bg:'campina', cue:'alianca', flags:{gloria:true, gente:[{...MARIA, x:160},{...ISABEL, x:240}]},
   hot:[{n:'magnificat',x:300,y:240,label:'Lembrou-se da misericórdia'}], beats:[
    {nar:'E aconteceu que, ao ouvir Isabel a saudação de Maria, a criancinha saltou no seu ventre; e Isabel foi cheia do Espírito Santo.', ref:'Lc 1:41'},
    {who:'Maria', t:'A minha alma engrandece ao Senhor, e o meu espírito se alegra em Deus, meu Salvador.', ref:'Lc 1:46-47'},
    {game:'lacuna', w:'Salvador', ops:['Senhor','Rei']},
    {nar:'Auxiliou a Israel, seu servo, recordando-se da sua misericórdia, como falou a nossos pais, para com Abraão e a sua posteridade, para sempre.', ref:'Lc 1:54-55'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Gabriel enviado a Nazaré','Pôr-lhe-ás o nome de Jesus','O seu Reino não terá fim','Para Deus nada é impossível','Eis aqui a serva do Senhor','A minha alma engrandece ao Senhor'], ref:'Lc 1:26-56', done:'Gabriel foi a Nazaré e anunciou a Maria que ela teria um filho pelo Espírito Santo: Jesus, o Filho de Deus, herdeiro do trono de Davi para sempre. Maria respondeu com fé. Na casa de Isabel, ela cantou que Deus se lembrou da promessa feita a Abraão, a mesma do começo da nossa jornada.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Eis aqui a serva do Senhor; cumpra-se em mim segundo a tua palavra', ref:'Lc 1:38'}
  ]}
 ],
 notes:{
  nazare:{tipo:'hist', t:'Uma virgem desposada', p:['Nazaré era uma vila pequena e sem fama na Galileia, nunca citada no Antigo Testamento (Jo 1:46). Maria era uma jovem desposada com José, da casa de Davi (Lc 1:27). O desposório era um compromisso legal, quase como casamento, antes de morarem juntos.','Gabriel anunciou que o filho se chamaria Jesus ("o Senhor salva"), seria Filho do Altíssimo, receberia o trono de Davi e reinaria para sempre (Lc 1:31-33). É a promessa feita a Davi (2Sm 7:12-16) e repetida por Isaías e Miqueias (Is 9:6-7; Mq 5:2).'], src:'2Sm 7:12-16; Is 7:14; 9:6-7; Mq 5:2; Lc 1:26-33; Jo 1:46.'},
  espirito3:{tipo:'teo', t:'Nenhuma coisa é impossível', p:['Maria perguntou como seria, pois era virgem (Lc 1:34). O anjo respondeu: o Espírito Santo virá sobre você, e o poder do Altíssimo a cobrirá com a sua sombra (Lc 1:35), linguagem que lembra a nuvem da glória sobre o tabernáculo (Êx 40:34-35). Por isso o menino será chamado santo, Filho de Deus.','"Para Deus nada é impossível" (Lc 1:37) ecoa o que Deus disse a Sara (Gn 18:14). Maria respondeu: eis a serva do Senhor (Lc 1:38). Ela creu e se entregou, ao contrário da dúvida de Zacarias.'], src:'Gn 18:14; Êx 40:34-35; Is 7:14; Lc 1:34-38,45.'},
  magnificat:{tipo:'teo', t:'Lembrou-se da misericórdia', p:['Isabel, cheia do Espírito, chamou Maria de "mãe do meu Senhor", e João saltou no ventre (Lc 1:41-43). Maria cantou (o Magnificat), cheio de frases do Antigo Testamento, especialmente do cântico de Ana (1Sm 2:1-10).','Maria chama Deus de "meu Salvador" (Lc 1:47): ela também precisava ser salva. Deus derruba os poderosos e exalta os humildes, sacia os famintos e se lembra da misericórdia prometida a Abraão e à sua descendência para sempre (Lc 1:51-55; Gn 12:3; 22:18).'], src:'Gn 12:1-3; 22:18; 1Sm 2:1-10; Lc 1:39-56.'}
 },
 endTitle:'A serva do Senhor', endText:'No sexto mês da gravidez de Isabel, Deus enviou o anjo Gabriel a Nazaré, na Galileia, a uma virgem prometida em casamento a José, descendente de Davi. O nome dela era Maria. O anjo disse: alegre-se, agraciada! O Senhor está com você. Não tenha medo, Maria; você encontrou graça diante de Deus. Você ficará grávida e dará à luz um filho, e lhe dará o nome de Jesus. Ele será grande e será chamado Filho do Altíssimo. O Senhor Deus lhe dará o trono de Davi, seu pai, e o seu reino não terá fim. Maria perguntou: como isso vai acontecer, se sou virgem? O anjo respondeu: o Espírito Santo virá sobre você, e o poder do Altíssimo a cobrirá com a sua sombra; por isso, o santo que vai nascer será chamado Filho de Deus. Para Deus nada é impossível. Maria disse: eu sou a serva do Senhor; que aconteça comigo conforme a tua palavra. Depois, Maria visitou Isabel, e o bebê saltou no ventre de Isabel. Então Maria cantou: a minha alma engrandece o Senhor, e o meu espírito se alegra em Deus, meu Salvador. Ele se lembrou da sua misericórdia, como prometeu a Abraão e à sua descendência para sempre.',
 events:[['Gabriel em Nazaré','Lc 1:26'],['O nome de Jesus','Lc 1:31'],['O trono de Davi para sempre','Lc 1:32-33'],['Para Deus nada é impossível','Lc 1:37'],['Eis aqui a serva do Senhor','Lc 1:38'],['A minha alma engrandece ao Senhor','Lc 1:46']],
 nt:{t:'O que o Antigo Testamento prometeu e aqui começa a se cumprir', p:[['Eis que a virgem conceberá e dará à luz um filho.','Is 7:14'],['E confirmarei o trono do seu reino para sempre.','2Sm 7:13'],['E em ti serão benditas todas as famílias da terra.','Gn 12:3']]},
 promessa:{t:'O reino do Filho de Davi não terá fim', ref:'Lc 1:33'},
 versiculo:{v:'Eis aqui a serva do Senhor; cumpra-se em mim segundo a tua palavra', ref:'Lc 1:38'},
 conversa:['Em que cidade morava Maria? (Lc 1:26)','Que nome o menino receberia, e o que significa? (Lc 1:31)','Qual foi a resposta de Maria? (Lc 1:38)'],
 read:'Leiam Lucas 1:30-38 e 2 Samuel 7:12-16. Perguntem: como Jesus cumpre a promessa feita a Davi?',
 estudo:{
  leitura:'Gênesis 12:1-3; 18:14; 1 Samuel 2:1-10; 2 Samuel 7:12-16; Isaías 7:14; 9:6-7; Lucas 1:26-56',
  interpretar:[
   {q:'Que promessa antiga Gabriel menciona em Lc 1:32-33?',
    ops:['A promessa a Davi de um trono eterno','A promessa a Noé de um arco nas nuvens','A promessa a Moisés de um grande profeta'],
    com:'O Senhor Deus lhe dará o trono de Davi, seu pai, e o seu Reino não terá fim (Lc 1:32-33).', refs:'Lc 1:32-33; 2Sm 7:12-16'},
   {q:'Como a resposta de Maria é diferente da de Zacarias?',
    com:'Zacarias duvidou e pediu um sinal; Maria perguntou como seria e depois se entregou com fé: eis a serva do Senhor (Lc 1:18,34,38,45).', refs:'Lc 1:18-20,34-38,45'},
   {q:'A que promessa Maria liga tudo no fim do cântico?',
    ops:['À promessa feita a Abraão e à sua descendência','À promessa feita a Salomão no dia em que o templo foi inaugurado','À promessa feita a Isabel de que João seria um grande profeta'],
    com:'Como falou a nossos pais, para com Abraão e a sua posteridade, para sempre (Lc 1:55).', refs:'Lc 1:54-55; Gn 12:3'}
  ],
  comparar:{t:'o Filho prometido', passagens:[
    {ref:'Is 7:14', t:'Eis que a virgem conceberá e dará à luz um filho.'},
    {ref:'Is 9:6', t:'Um menino nos nasceu, um filho se nos deu.'},
    {ref:'Lc 1:31-32', t:'Conceberás, e darás à luz um filho... e será chamado Filho do Altíssimo.'}],
   q:'O que essas passagens mostram?',
   com:'O menino anunciado a Maria é o mesmo que Isaías profetizou.'},
  cristo:'Toda a jornada deste app, de Ur até aqui, foi o caminho da promessa: a semente da mulher (Gn 3:15), a bênção a Abraão (Gn 12:3), o trono de Davi (2Sm 7:13), a virgem de Isaías (Is 7:14). No ventre de Maria, pelo Espírito Santo, essa promessa ganhou carne: Jesus, o Filho de Deus, o Salvador.',
  aplicar:['Responda a Deus como Maria: "eis aqui o teu servo" numa área da sua vida.','Leia o cântico de Maria (Lc 1:46-55) como oração.']
 }});

/* ===================== Mt 1:18-25 ===================== */
CAPS.push({...CRI, id:'mt-01', title:'Mateus 1:18-25: José e o Emanuel', ref:'Mt 1:18-25',
 scenes:[
  {place:'Um homem justo', ref:'Mt 1:18-19', bg:'tendas', cue:'luto', flags:{noite:true, gente:[{...JOSE, x:200}]},
   hot:[{n:'jose3',x:300,y:240,label:'O filho de Davi'}], beats:[
    {nar:'Ora, o nascimento de Jesus Cristo foi assim: estando Maria, sua mãe, desposada com José, antes de se ajuntarem, achou-se ter concebido do Espírito Santo.', ref:'Mt 1:18'},
    {game:'lacuna', w:'Espírito', ops:['anjo','sacerdote']},
    {nar:'Então, José, seu marido, como era justo e a não queria infamar, intentou deixá-la secretamente.', ref:'Mt 1:19'},
    {game:'texto', q:'O que José pensou em fazer?', ops:['Deixá-la em segredo, para não expô-la','Denunciá-la','Fugir para o Egito'], ref:'Mt 1:19', tip:'Justo e bondoso.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O sonho de José', ref:'Mt 1:20-21', bg:'tendas', cue:'sonho', flags:{noite:true, gloria:true, gente:[{...JOSE, x:200}]},
   hot:[{n:'salvara',x:300,y:240,label:'Ele salvará o seu povo'}], beats:[
    {nar:'Eis que, em sonho, lhe apareceu um anjo do Senhor, dizendo: José, filho de Davi, não temas receber a Maria, tua mulher, porque o que nela está gerado é do Espírito Santo.', ref:'Mt 1:20'},
    {game:'lacuna', w:'Davi', ops:['Abraão','Moisés']},
    {nar:'E ela dará à luz um filho, e lhe porás o nome de Jesus, porque ele salvará o seu povo dos seus pecados.', ref:'Mt 1:21'},
    {game:'texto', q:'Por que o menino se chamaria Jesus?', ops:['Porque salvaria o seu povo dos seus pecados','Porque era um nome comum','Por causa do avô'], ref:'Mt 1:21', tip:'Jesus quer dizer "o Senhor salva".'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Deus conosco', ref:'Mt 1:22-25', bg:'ceu', cue:'alianca', flags:{gloria:true, noite:true},
   hot:[{n:'emanuel',x:300,y:240,label:'Isaías 7:14'}], beats:[
    {nar:'Tudo isso aconteceu para que se cumprisse o que foi dito da parte do Senhor pelo profeta: Eis que a virgem conceberá e dará à luz um filho, e chamá-lo-ão pelo nome de Emanuel.', ref:'Mt 1:22-23'},
    {nar:'Que traduzido é: Deus conosco. E José, despertando do sonho, fez como o anjo do Senhor lhe ordenara e recebeu a sua mulher.', ref:'Mt 1:23-24'},
    {game:'lacuna', w:'conosco', ops:['distante','escondido']},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['Maria concebeu do Espírito Santo','José, justo, pensou em deixá-la','O anjo em sonho: não temas','Ele salvará o seu povo dos seus pecados','A virgem conceberá: Emanuel','José fez como o anjo ordenou'], ref:'Mt 1:18-25', done:'José, homem justo da casa de Davi, descobriu que Maria estava grávida e pensou em deixá-la sem escândalo. Um anjo lhe explicou em sonho: o menino era do Espírito Santo e se chamaria Jesus, porque salvaria o povo dos pecados. Era o Emanuel de Isaías: Deus conosco. José obedeceu.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Ele salvará o seu povo dos seus pecados', ref:'Mt 1:21'}
  ]}
 ],
 notes:{
  jose3:{tipo:'hist', t:'O filho de Davi', p:['Mateus abre com a genealogia de Jesus: filho de Davi, filho de Abraão (Mt 1:1). Ela passa por Judá, Rute, Davi, Salomão, Ezequias, Josias, o exílio e Zorobabel (Mt 1:2-16), quase todas as estações desta jornada. José era o herdeiro legal da linha de Davi.','Desposado com Maria, José descobriu que ela estava grávida. Pela lei, podia expô-la publicamente (Dt 22:23-24). Mas, sendo justo, decidiu deixá-la em segredo (Mt 1:19): justiça com misericórdia.'], src:'Dt 22:23-24; Rt 4:18-22; Mt 1:1-19.'},
  salvara:{tipo:'teo', t:'Ele salvará o seu povo', p:['O anjo chamou José de "filho de Davi" e explicou que a criança vinha do Espírito Santo (Mt 1:20). José daria o nome, assumindo-o legalmente como filho, e assim Jesus entraria na linhagem de Davi.','"Jesus" é a forma grega de Yeshua (Josué), "o Senhor salva". O motivo do nome: ele salvaria o seu povo dos seus pecados (Mt 1:21). Não de Roma, mas do mal mais profundo, o pecado, aquele que entrou no Éden (Gn 3).'], src:'Gn 3:15; Sl 130:8; Zc 3:9; Mt 1:20-21; At 4:12.'},
  emanuel:{tipo:'teo', t:'Isaías 7:14', p:['Mateus mostra que tudo aconteceu para cumprir Is 7:14: a virgem conceberá e dará à luz um filho, e o chamarão Emanuel, "Deus conosco" (Mt 1:22-23).','Do Éden, onde Deus andava com o homem (Gn 3:8), ao tabernáculo, ao templo cheio da glória, até a promessa de Zacarias, "habitarei no meio de ti" (Zc 2:10): agora Deus vem morar conosco em pessoa. Mateus termina o evangelho com Jesus dizendo: eu estou convosco todos os dias (Mt 28:20).'], src:'Gn 3:8; Êx 40:34; Is 7:14; 8:8,10; Zc 2:10; Mt 1:22-25; 28:20; Jo 1:14.'}
 },
 endTitle:'Emanuel', endText:'O nascimento de Jesus Cristo foi assim: Maria, sua mãe, estava prometida em casamento a José, mas, antes de viverem juntos, ela ficou grávida pelo Espírito Santo. José, seu noivo, era um homem justo e não queria expô-la à vergonha; por isso, resolveu deixá-la em segredo. Mas, quando pensava nisso, um anjo do Senhor lhe apareceu em sonho e disse: José, filho de Davi, não tenha medo de receber Maria como sua esposa, porque o que nela foi gerado vem do Espírito Santo. Ela dará à luz um filho, e você lhe dará o nome de Jesus, porque ele salvará o seu povo dos seus pecados. Tudo isso aconteceu para cumprir o que o Senhor tinha dito pelo profeta: a virgem ficará grávida e dará à luz um filho, e o chamarão Emanuel, que quer dizer Deus conosco. Quando José acordou, fez o que o anjo do Senhor tinha mandado e recebeu Maria como sua esposa. E deu ao menino o nome de Jesus.',
 events:[['Maria concebeu do Espírito Santo','Mt 1:18'],['José, homem justo','Mt 1:19'],['O anjo em sonho','Mt 1:20'],['Ele salvará o seu povo','Mt 1:21'],['Emanuel, Deus conosco','Mt 1:23'],['José obedeceu','Mt 1:24']],
 nt:{t:'O que o Antigo Testamento prometeu e aqui se cumpre', p:[['Eis que a virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel.','Is 7:14'],['Esta te ferirá a cabeça, e tu lhe ferirás o calcanhar.','Gn 3:15'],['E ele remirá a Israel de todas as suas iniquidades.','Sl 130:8']]},
 promessa:{t:'Deus conosco', ref:'Mt 1:23'},
 versiculo:{v:'Ele salvará o seu povo dos seus pecados', ref:'Mt 1:21'},
 conversa:['O que José pensou em fazer? (Mt 1:19)','Por que o menino se chamaria Jesus? (Mt 1:21)','O que significa Emanuel? (Mt 1:23)'],
 read:'Leiam Mateus 1:18-25 e Isaías 7:14. Perguntem: o que significa para mim que Deus está conosco em Jesus?',
 estudo:{
  leitura:'Gênesis 3:15; Isaías 7:14; 9:6-7; Mateus 1:1-25; João 1:14; Mateus 28:20',
  interpretar:[
   {q:'O que mostra que José era justo?',
    ops:['Quis agir corretamente sem expor Maria à vergonha, e obedeceu a Deus','Quis levar Maria aos juízes para que a lei fosse cumprida à risca, e obedeceu a César','Quis fugir sozinho para o Egito sem contar nada a ninguém, e esperou o menino nascer'],
    com:'Como era justo e a não queria infamar, intentou deixá-la secretamente (Mt 1:19).', refs:'Mt 1:19,24'},
   {q:'Do que Jesus salvaria o seu povo?',
    com:'Dos seus pecados: o problema mais profundo, desde o Éden (Mt 1:21; Gn 3).', refs:'Mt 1:21'},
   {q:'Que profecia se cumpre em Mt 1:23?',
    ops:['Is 7:14, a virgem que daria à luz o Emanuel','Mq 5:2, a cidade em que o Rei de Israel ia nascer','Os 11:1, o filho que Deus chamaria do Egito'],
    com:'Eis que a virgem conceberá e dará à luz um filho, e chamá-lo-ão pelo nome de Emanuel (Mt 1:23).', refs:'Mt 1:22-23; Is 7:14'}
  ],
  comparar:{t:'Deus conosco', passagens:[
    {ref:'Gn 3:8', t:'Ouviram a voz do Senhor Deus, que passeava no jardim.'},
    {ref:'Mt 1:23', t:'Emanuel. (Que traduzido é: Deus conosco.)'},
    {ref:'Ap 21:3', t:'Eis aqui o tabernáculo de Deus com os homens.'}],
   q:'O que essas passagens mostram?',
   com:'Do Éden à nova criação, Deus quer morar com o seu povo, e Jesus é Deus conosco.'},
  cristo:'Este estudo é o próprio Cristo: Jesus, "o Senhor salva", veio salvar o seu povo dos pecados; Emanuel, Deus conosco, cumpre o que o tabernáculo, o templo e os profetas apontavam. A semente prometida a Eva, a Abraão e a Davi chega por meio de uma jovem de Nazaré e de um carpinteiro justo e obediente.',
  aplicar:['Agradeça porque Jesus veio salvar você dos seus pecados.','Obedeça a Deus em algo difícil, como José, mesmo sem entender tudo.']
 }});

/* ===================== Lc 2:1-20 ===================== */
CAPS.push({...CRI, id:'lc-03', title:'Lucas 2:1-20: Belém', ref:'Lc 2:1-20',
 scenes:[
  {place:'A cidade de Davi', ref:'Lc 2:1-7', bg:'estrada', cue:'alianca', flags:{noite:true, gente:[{...JOSE, x:160},{...MARIA, x:240}]},
   hot:[{n:'recenseamento',x:300,y:240,label:'O decreto de César Augusto'}], beats:[
    {nar:'E subiu da Galileia também José, da cidade de Nazaré, à Judeia, à cidade de Davi, chamada Belém, porque era da casa e família de Davi, a fim de alistar-se com Maria, sua mulher.', ref:'Lc 2:4-5'},
    {game:'lacuna', w:'Belém', ops:['Jericó','Siquém']},
    {nar:'E deu à luz a seu filho primogênito, e envolveu-o em panos, e deitou-o numa manjedoura, porque não havia lugar para eles na estalagem.', ref:'Lc 2:7'},
    {game:'texto', q:'Onde o menino foi deitado?', ops:['Numa manjedoura','Num berço de ouro','No templo'], ref:'Lc 2:7', tip:'Não havia lugar.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Os pastores no campo', ref:'Lc 2:8-14', bg:'campina', cue:'alianca', flags:{noite:true, gloria:true, gente:PASTORES},
   hot:[{n:'pastores2',x:300,y:240,label:'A glória do Senhor'}], beats:[
    {nar:'Ora, havia naquela mesma comarca pastores que estavam no campo e guardavam, durante as vigílias da noite, o seu rebanho. E a glória do Senhor os cercou de resplendor.', ref:'Lc 2:8-9'},
    {who:'Os anjos', t:'Não temais, porque eis aqui vos trago novas de grande alegria, que será para todo o povo: pois, na cidade de Davi, vos nasceu hoje o Salvador, que é Cristo, o Senhor.', ref:'Lc 2:10-11'},
    {game:'lacuna', w:'Salvador', ops:['Juiz','Profeta']},
    {nar:'Glória a Deus nas alturas, paz na terra, boa vontade para com os homens!', ref:'Lc 2:14'},
    {game:'texto', q:'Que notícia o anjo trouxe?', ops:['Na cidade de Davi nasceu o Salvador, Cristo, o Senhor','Um novo rei romano','Uma guerra'], ref:'Lc 2:11', tip:'Grande alegria para todo o povo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A manjedoura', ref:'Lc 2:15-20', bg:'tendas', cue:'alianca', flags:{noite:true, gloria:true, gente:[{...JOSE, x:120},{...MARIA, x:180},...PASTORES.slice(0,2).map((p,i)=>({...p, x:250+i*50}))]},
   hot:[{n:'manjedoura',x:300,y:240,label:'Da Criação a Belém'}], beats:[
    {nar:'E foram apressadamente e acharam Maria, e José, e o menino deitado na manjedoura. Mas Maria guardava todas essas coisas, conferindo-as em seu coração.', ref:'Lc 2:16,19'},
    {game:'lacuna', w:'manjedoura', ops:['palácio','sinagoga']},
    {nar:'E voltaram os pastores, glorificando e louvando a Deus por tudo o que tinham ouvido e visto, como lhes havia sido dito.', ref:'Lc 2:20'},
    {game:'ordem', prompt:'Ponha os versos em ordem.', items:['José sobe de Nazaré a Belém','Não havia lugar na estalagem','O menino deitado numa manjedoura','A glória do Senhor cerca os pastores','Nasceu o Salvador, Cristo, o Senhor','Glória a Deus nas alturas'], ref:'Lc 2:1-20', done:'Um decreto de César levou José e Maria a Belém, a cidade de Davi, onde Miqueias disse que o Rei nasceria. Ali nasceu Jesus, deitado numa manjedoura. A glória do Senhor brilhou sobre pastores, e anjos anunciaram: nasceu o Salvador. A promessa feita no Éden, a Abraão e a Davi chegou. A jornada de Ur a Belém termina aos pés de Cristo.'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'versiculo', v:'Vos nasceu hoje o Salvador, que é Cristo, o Senhor', ref:'Lc 2:11'}
  ]}
 ],
 notes:{
  recenseamento:{tipo:'hist', t:'O decreto de César Augusto', p:['César Augusto governou Roma de 27 a.C. a 14 d.C. e foi chamado de "salvador" e "filho de deus" em inscrições. Um decreto dele para registrar a população levou José, da casa de Davi, de Nazaré a Belém, cerca de 150 km (Lc 2:1-4).','Sem saber, o imperador mais poderoso do mundo cumpriu Mq 5:2: o Rei nasceria em Belém. A "estalagem" pode ter sido o quarto de hóspedes de uma casa; o menino foi posto numa manjedoura, o cocho dos animais (Lc 2:7).'], src:'Mq 5:2; Lc 2:1-7; Pv 21:1; Gl 4:4.'},
  pastores2:{tipo:'teo', t:'A glória do Senhor', p:['Os primeiros a ouvir foram pastores, gente simples, no campo, à noite (Lc 2:8). Belém era a cidade do pastor Davi (1Sm 16:11). A glória do Senhor, que encheu o tabernáculo e o templo, agora brilha num campo (Lc 2:9).','O anjo anuncia três títulos: Salvador, Cristo (Messias, o Ungido) e Senhor (Lc 2:11). O sinal: um bebê envolto em panos, numa manjedoura (Lc 2:12). E o coro dos anjos: glória a Deus nas alturas, e paz na terra (Lc 2:14).'], src:'Êx 40:34; 1Sm 16:11; 1Rs 8:11; Is 9:6; Lc 2:8-14.'},
  manjedoura:{tipo:'teo', t:'Da Criação a Belém', p:['Esta jornada começou na Criação e com a primeira promessa no Éden: a semente da mulher esmagaria a cabeça da serpente (Gn 3:15). Passou por Abraão em Ur, pelo Êxodo, pelo tabernáculo, por Davi e pelos profetas. Tudo apontava para este menino.','Os pastores foram depressa, encontraram tudo como foi dito e voltaram louvando (Lc 2:15-20). Maria guardava tudo no coração (Lc 2:19). Paulo resume: vindo a plenitude dos tempos, Deus enviou o seu Filho, nascido de mulher, para resgatar os que estavam debaixo da lei (Gl 4:4-5). A história continua: este menino crescerá, morrerá na cruz e ressuscitará.'], src:'Gn 3:15; 12:3; 2Sm 7:12-16; Is 9:6; Mq 5:2; Lc 2:15-20; Gl 4:4-5.'}
 },
 endTitle:'Nasceu o Salvador', endText:'Naqueles dias, César Augusto mandou fazer um recenseamento em todo o império. Cada um ia se registrar na sua cidade. José saiu de Nazaré, na Galileia, e foi para Belém, na Judeia, a cidade de Davi, porque era descendente de Davi. Foi com Maria, que estava grávida. Enquanto estavam em Belém, chegou o tempo de o bebê nascer, e ela deu à luz o seu primeiro filho. Envolveu-o em panos e o deitou numa manjedoura, porque não havia lugar para eles na hospedaria. Havia pastores naquela região, que passavam a noite no campo cuidando do rebanho. Um anjo do Senhor apareceu a eles, e a glória do Senhor brilhou ao redor deles. O anjo disse: não tenham medo; trago boas notícias de grande alegria para todo o povo. Hoje, na cidade de Davi, nasceu o Salvador, que é Cristo, o Senhor. De repente, uma multidão de anjos louvava a Deus: glória a Deus nas alturas, e paz na terra. Os pastores foram depressa e encontraram Maria, José e o bebê deitado na manjedoura. Maria guardava tudo isso no coração. E os pastores voltaram glorificando e louvando a Deus por tudo o que tinham ouvido e visto.',
 events:[['O decreto de César','Lc 2:1'],['José sobe a Belém','Lc 2:4'],['A manjedoura','Lc 2:7'],['A glória cerca os pastores','Lc 2:9'],['Nasceu o Salvador','Lc 2:11'],['Glória a Deus nas alturas','Lc 2:14']],
 nt:{t:'O que o Antigo Testamento prometeu e aqui se cumpre', p:[['E tu, Belém Efrata... de ti me sairá o que será Senhor em Israel.','Mq 5:2'],['Porque um menino nos nasceu, um filho se nos deu.','Is 9:6'],['Esta te ferirá a cabeça, e tu lhe ferirás o calcanhar.','Gn 3:15']]},
 promessa:{t:'Nasceu o Salvador prometido desde o Éden', ref:'Lc 2:11'},
 versiculo:{v:'Vos nasceu hoje o Salvador, que é Cristo, o Senhor', ref:'Lc 2:11'},
 conversa:['Por que José e Maria foram a Belém? (Lc 2:1-4)','Onde o menino foi deitado? (Lc 2:7)','O que os anjos cantaram? (Lc 2:14)'],
 read:'Leiam Gênesis 3:15, Miqueias 5:2 e Lucas 2:8-20. Perguntem: que promessas de toda a jornada se cumprem naquela manjedoura?',
 estudo:{
  leitura:'Gênesis 3:15; 12:1-3; 2 Samuel 7:12-16; Isaías 9:6-7; Miqueias 5:2; Lucas 2:1-20; Gálatas 4:4-5',
  interpretar:[
   {q:'Como Deus usou o decreto de César?',
    ops:['Para levar José e Maria a Belém, onde a profecia dizia que o Rei nasceria','Para que Jesus fosse contado como cidadão romano e pudesse viajar pelo império','Para que José pagasse os seus impostos atrasados e voltasse em paz para Nazaré'],
    com:'E subiu... José... à cidade de Davi, chamada Belém (Lc 2:4; Mq 5:2).', refs:'Lc 2:1-7; Mq 5:2'},
   {q:'Por que é significativo que os pastores ouviram primeiro?',
    com:'Deus anuncia o Salvador aos humildes, na cidade do pastor Davi; o Rei veio para todo o povo, a começar pelos simples (Lc 2:8-12).', refs:'Lc 2:8-12'},
   {q:'Quais títulos o anjo dá ao menino?',
    ops:['Salvador, Cristo e Senhor','Profeta, Mestre e Sacerdote','Rei de Roma, Juiz e Pastor'],
    com:'Vos nasceu hoje o Salvador, que é Cristo, o Senhor (Lc 2:11).', refs:'Lc 2:11'}
  ],
  comparar:{t:'a plenitude dos tempos', passagens:[
    {ref:'Gn 3:15', t:'Esta te ferirá a cabeça, e tu lhe ferirás o calcanhar.'},
    {ref:'Mq 5:2', t:'E tu, Belém Efrata... de ti me sairá o que será Senhor em Israel.'},
    {ref:'Gl 4:4', t:'Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher.'}],
   q:'O que essas passagens mostram?',
   com:'A promessa do Éden, anunciada pelos profetas, se cumpre no tempo certo em Belém.'},
  cristo:'Aqui a jornada chega ao seu centro. O menino na manjedoura é a semente prometida a Eva, o descendente de Abraão em quem todas as famílias seriam abençoadas, o Filho de Davi com trono eterno, o Emanuel de Isaías, o Rei de Belém de Miqueias, o Sol da Justiça de Malaquias. Ele crescerá, levará os nossos pecados na cruz e ressuscitará. Glória a Deus nas alturas.',
  aplicar:['Como os pastores, conte a alguém o que você ouviu e viu de Jesus.','Como Maria, guarde no coração uma promessa de Deus que se cumpriu em Cristo.']
 }});

})();
