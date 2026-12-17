/* Eras do jogo. A ordem segue a Escritura, de Abrão ao nascimento de Cristo.
   Cada capítulo novo é produzido era por era; "planned" mostra o que vem. */
window.ERAS = [
 {id:'origens', secao:'Pentateuco', t:'O princípio', ref:'Gênesis 1–11; Jó 37–42', intro:'Antes de Ur: a criação, o Criador que responde a Jó, o Éden, a queda e a primeira promessa, Caim e Abel, o dilúvio e Babel. A semente prometida no Éden é o fio que leva até Belém.', planned:[]},
 {id:'patriarcas', secao:'Pentateuco', t:'Os patriarcas e Jó', ref:'Gn 11:27 – Gn 50; Jó 1–36',
  intro:'Completa: de Ur até o caixão de José no Egito. Deus chama Abrão e faz com ele a aliança que corre por toda a Bíblia: uma descendência, uma terra e uma bênção para todas as famílias da terra. Junto deles, o livro de Jó, que viveu no tempo dos patriarcas: a prova, os amigos, o Redentor que vive e Eliú.',
  planned:[]},
 {id:'egito-deserto', secao:'Pentateuco', t:'Do Egito ao Jordão', ref:'Êxodo – Deuteronômio', intro:'De Moisés no Nilo ao monte Nebo: a opressão, a sarça, as pragas, a Páscoa, o mar, o maná, a lei, o tabernáculo, o bezerro de ouro, as cinco ofertas, a santidade, o Dia da Expiação, as oito festas do Senhor, uma a uma, o acampamento, os espias, Corá, Meribá, Balaão, os sermões de Deuteronômio e a morte de Moisés.', planned:[]},
 {id:'terra', secao:'Livros históricos', t:'A terra e os juízes', ref:'Josué – Rute', intro:'Raabe e Jericó, Acã e Ai, Gibeom e o sol parado, a terra repartida, o ciclo dos juízes, um estudo para cada juiz (Otniel, Eúde e Sangar, Débora, Gideão, Jefté, os juízes menores e Sansão), Abimeleque, os dias em que não havia rei, e Rute capítulo por capítulo: a volta de Moabe, o campo de Boaz, a eira e a porta de Belém, de onde viria o rei.', planned:[]},
 {id:'reino', secao:'Livros históricos', t:'O reino: Samuel, Saul e Davi', ref:'1–2Sm; 1Cr; Salmos', intro:'De Ana orando em Siló ao altar de Davi na eira de Araúna, com os salmos que Davi escreveu em cada momento: o último juiz, o rei que o povo pediu, o rei segundo o coração de Deus e a promessa de uma casa e de um trono para sempre.', planned:[]},
 {id:'salomao', secao:'Livros históricos', t:'Salomão: sabedoria e templo', ref:'1Rs 1–11; 2Cr 1–9; Pv; Ec; Ct', intro:'O rei que pediu sabedoria, o templo cheio da glória, os provérbios, o Cântico dos Cânticos e, no fim, o coração que se desviou e a lição de Eclesiastes: teme a Deus e guarda os seus mandamentos.', planned:[]},
 {id:'reis', secao:'Livros históricos', t:'O reino dividido: Israel e Judá', ref:'1Rs 12 – 2Rs 17; Jl; Jn; Am; Os; Is 1–12; Mq', intro:'Da divisão do reino à queda de Samaria: Elias e Eliseu, e os profetas que Deus mandou no meio dos reis, Joel, Jonas, Amós, Oseias, Isaías e Miqueias, chamando o povo de volta.', planned:[['Joel: o dia dos gafanhotos','Jl 1',22,22],
  ['Rasgai o vosso coração, e não as vossas vestes','Jl 2:1-27',23,23],
  ['Derramarei o meu Espírito sobre toda a carne','Jl 2:28-32',24,24],
  ['O vale da decisão','Jl 3',25,25],
  ['Jonas foge de diante do Senhor','Jn 1',28,28],
  ['A oração no ventre do peixe','Jn 2',29,29],
  ['Nínive se arrepende','Jn 3',30,30],
  ['A planta e a compaixão de Deus','Jn 4',31,31],
  ['Amós: o juízo sobre as nações e sobre Israel','Am 1–2',32,32],
  ['Prepara-te, ó Israel, para te encontrares com o teu Deus','Am 3–4',33,33],
  ['Corra o juízo como as águas','Am 5',34,34],
  ['Ai dos que andam à vontade em Sião','Am 6',35,35],
  ['O prumo; Amós e Amazias','Am 7',36,36],
  ['Fome de ouvir as palavras do Senhor','Am 8',37,37],
  ['Levantarei o tabernáculo de Davi','Am 9',38,38],
  ['Miqueias: o juízo sobre Samaria e Jerusalém','Mq 1–2',58,58],
  ['Os chefes que aborrecem o bem','Mq 3',59,59],
  ['Espadas em enxadas','Mq 4',60,60],
  ['E tu, Belém Efrata','Mq 5',61,61],
  ['Que é o que o Senhor pede de ti?','Mq 6',62,62],
  ['Quem é Deus semelhante a ti?','Mq 7',63,63],
  ]},
 {id:'juda', secao:'Livros históricos', t:'Judá sozinho: de Ezequias à queda de Jerusalém', ref:'2Rs 18–25; 2Cr 29–36; Is 13–39; Na; Sf; Hc; Jr', intro:'Ezequias confia no Senhor, Manassés se desvia, Josias acha o livro da lei, e Jeremias chora sobre Jerusalém até a queda. Naum, Sofonias e Habacuque falam no mesmo tempo.', planned:[['Ezequias confia no Senhor','2Rs 18:1-12',1,1],
  ['Naum: o Senhor é bom, uma fortaleza no dia da angústia','Na 1',21,21],
  ['A queda de Nínive','Na 2–3',22,22],
  ['Sofonias: o grande dia do Senhor','Sf 1',23,23],
  ['Buscai ao Senhor, vós todos os mansos','Sf 2',24,24],
  ['O Senhor se deleitará em ti com alegria','Sf 3',25,25],
  ['Habacuque: até quando, Senhor?','Hc 1',40,40],
  ['O justo, pela sua fé, viverá','Hc 2',41,41],
  ['Ainda que a figueira não floresça','Hc 3',42,42],
  ]},
 {id:'exilio', secao:'Exílio e retorno', t:'O exílio na Babilônia', ref:'Lm; Ob; Ez; Dn; Is 40–55', intro:'Junto aos rios da Babilônia: as lamentações, Ezequiel e a glória, Daniel na corte, e o consolo de Isaías: o Servo que levaria as nossas dores.', planned:[['Obadias: o orgulho de Edom','Ob 1',8,8],
  ]},
 {id:'retorno', secao:'Exílio e retorno', t:'O retorno e a espera', ref:'Ed; Ne; Et; Ag; Zc; Ml; Is 56–66', intro:'A volta a Jerusalém, o templo reconstruído, Ester na Pérsia, o muro de Neemias, os salmos reunidos e a última palavra de Malaquias: o Sol da Justiça vai nascer.', planned:[['Ageu: considerai os vossos caminhos','Ag 1',4,4],
  ['A glória desta última casa','Ag 2',5,5],
  ['Zacarias: tornai-vos para mim','Zc 1–2',6,6],
  ['Josué, o sumo sacerdote, e o Renovo','Zc 3',7,7],
  ['Não por força, nem por violência, mas pelo meu Espírito','Zc 4',8,8],
  ['O rolo voante e a coroa','Zc 5–6',9,9],
  ['Jejum, justiça e Jerusalém restaurada','Zc 7–8',10,10],
  ['O teu rei vem, montado sobre um jumento','Zc 9',12,12],
  ['O pastor vendido por trinta moedas','Zc 10–11',13,13],
  ['Olharão para mim, a quem traspassaram','Zc 12–13',14,14],
  ['O Senhor será rei sobre toda a terra','Zc 14',15,15],
  ['Malaquias: eu vos amei, diz o Senhor','Ml 1',54,54],
  ['A aliança de Levi e a fidelidade no casamento','Ml 2',55,55],
  ['Eis que eu envio o meu anjo','Ml 3',56,56],
  ['O Sol da Justiça e o profeta Elias','Ml 4',57,57]]},
 {id:'cristo', secao:'Evangelhos', t:'A plenitude dos tempos', ref:'Mt 1; Lc 1–2', intro:'Em produção.', planned:[['Zacarias e Isabel','Lc 1:5-25',1],['O anúncio a Maria','Lc 1:26-56',2],['José e o Emanuel','Mt 1:18-25',3],['Belém','Lc 2:1-20',4]]}
];

/* Livros da Bíblia, na ordem do cânon, com a seção de cada um. */
window.LIVROS = [
 ['Gn','Gênesis','Pentateuco'],['Êx','Êxodo','Pentateuco'],['Lv','Levítico','Pentateuco'],['Nm','Números','Pentateuco'],['Dt','Deuteronômio','Pentateuco'],
 ['Js','Josué','Livros históricos'],['Jz','Juízes','Livros históricos'],['Rt','Rute','Livros históricos'],['1Sm','1 Samuel','Livros históricos'],['2Sm','2 Samuel','Livros históricos'],
 ['1Rs','1 Reis','Livros históricos'],['2Rs','2 Reis','Livros históricos'],['1Cr','1 Crônicas','Livros históricos'],['2Cr','2 Crônicas','Livros históricos'],['Ed','Esdras','Livros históricos'],['Ne','Neemias','Livros históricos'],['Et','Ester','Livros históricos'],
 ['Jó','Jó','Livros poéticos'],['Sl','Salmos','Livros poéticos'],['Pv','Provérbios','Livros poéticos'],['Ec','Eclesiastes','Livros poéticos'],['Ct','Cantares','Livros poéticos'],
 ['Is','Isaías','Profetas'],['Jr','Jeremias','Profetas'],['Lm','Lamentações','Profetas'],['Ez','Ezequiel','Profetas'],['Dn','Daniel','Profetas'],['Os','Oseias','Profetas'],['Jl','Joel','Profetas'],['Am','Amós','Profetas'],['Ob','Obadias','Profetas'],['Jn','Jonas','Profetas'],['Mq','Miqueias','Profetas'],['Na','Naum','Profetas'],['Hc','Habacuque','Profetas'],['Sf','Sofonias','Profetas'],['Ag','Ageu','Profetas'],['Zc','Zacarias','Profetas'],['Ml','Malaquias','Profetas'],
 ['Mt','Mateus','Evangelhos'],['Mc','Marcos','Evangelhos'],['Lc','Lucas','Evangelhos'],['Jo','João','Evangelhos']
];
window.SECOES = ['Pentateuco','Livros históricos','Livros poéticos','Profetas','Evangelhos'];
window.livroDe = function(ref){
  const m = String(ref).replace(/^(\d)\s+/, '$1').match(/^(\d?[A-Za-zÀ-ú]+)/);
  const i = m ? LIVROS.findIndex(l => l[0] === m[1]) : -1;
  return i < 0 ? null : {ab: LIVROS[i][0], nome: LIVROS[i][1], secao: LIVROS[i][2], ordem: i};
};
