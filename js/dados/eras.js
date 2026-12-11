/* Eras do jogo. A ordem segue a Escritura, de Abrão ao nascimento de Cristo.
   Cada capítulo novo é produzido era por era; "planned" mostra o que vem. */
window.ERAS = [
 {id:'origens', secao:'Pentateuco', t:'O princípio', ref:'Gênesis 1–11; Jó 37–42', intro:'Antes de Ur: a criação, o Criador que responde a Jó, o Éden, a queda e a primeira promessa, Caim e Abel, o dilúvio e Babel. A semente prometida no Éden é o fio que leva até Belém.', planned:[]},
 {id:'patriarcas', secao:'Pentateuco', t:'Os patriarcas', ref:'Gn 11:27 – Gn 50',
  intro:'Completa: de Ur até o caixão de José no Egito. Deus chama Abrão e faz com ele a aliança que corre por toda a Bíblia: uma descendência, uma terra e uma bênção para todas as famílias da terra.',
  planned:[]},
 {id:'egito-deserto', secao:'Pentateuco', t:'Do Egito ao Jordão', ref:'Êxodo – Deuteronômio', intro:'De Moisés no Nilo ao monte Nebo: a opressão, a sarça, as pragas, a Páscoa, o mar, o maná, a lei, o tabernáculo, o bezerro de ouro, as cinco ofertas, a santidade, o Dia da Expiação, as oito festas do Senhor, uma a uma, o acampamento, os espias, Corá, Meribá, Balaão, os sermões de Deuteronômio e a morte de Moisés.', planned:[['As coisas encobertas e as reveladas','Dt 29',1124,23],
  ['Escolhe, pois, a vida','Dt 30',1125,24],
  ['Esforça-te e tem bom ânimo: Josué e o livro da lei','Dt 31',1126,25],
  ['O cântico de Moisés: a Rocha','Dt 32',1127,26],
  ['A bênção das tribos','Dt 33',1128,27],
  ['A morte de Moisés no Nebo','Dt 34',1129,28]]},
 {id:'terra', secao:'Livros históricos', t:'A terra e os juízes', ref:'Josué – Rute', intro:'Raabe e Jericó, Acã e Ai, Gibeom e o sol parado, a terra repartida, o ciclo dos juízes, um estudo para cada juiz (Otniel, Eúde e Sangar, Débora, Gideão, Jefté, os juízes menores e Sansão), Abimeleque, os dias em que não havia rei, e Rute capítulo por capítulo: a volta de Moabe, o campo de Boaz, a eira e a porta de Belém, de onde viria o rei.', planned:[['Esforça-te e tem bom ânimo','Js 1',1001,1],
  ['Raabe e o cordão de escarlata','Js 2',1002,2],
  ['A travessia do Jordão','Js 3',1003,3],
  ['As doze pedras de Gilgal','Js 4',1004,4],
  ['A circuncisão e o fim do maná','Js 5:1-12',1005,5],
  ['O Príncipe do exército do Senhor','Js 5:13-15',1006,6],
  ['Os muros de Jericó','Js 6',1007,7],
  ['O pecado de Acã','Js 7',1008,8],
  ['A conquista de Ai','Js 8:1-29',1009,9],
  ['O altar no monte Ebal','Js 8:30-35',1010,10],
  ['O engano dos gibeonitas','Js 9',1011,11],
  ['O dia em que o sol parou','Js 10',1012,12],
  ['As vitórias no norte: Hazor','Js 11–12',1013,13],
  ['A terra que ainda resta','Js 13',1014,14],
  ['Calebe: dá-me este monte','Js 14',1015,15],
  ['A herança de Judá: Acsa e as fontes','Js 15',1016,16],
  ['José, Efraim e Manassés: as filhas de Zelofeade','Js 16–17',1017,17],
  ['Siló: até quando sereis negligentes?','Js 18–19',1018,18],
  ['As cidades de refúgio','Js 20',1019,19],
  ['As cidades dos levitas: nenhuma palavra falhou','Js 21',1020,20],
  ['O altar do testemunho junto ao Jordão','Js 22',1021,21],
  ['A despedida de Josué','Js 23',1022,22],
  ['Eu e a minha casa serviremos ao Senhor','Js 24',1023,23],
  ['A conquista incompleta: Acsa e as fontes, Adoni-Bezeque','Jz 1',1024,1],
  ['Boquim e a geração que não conhecia o Senhor','Jz 2',1025,2],
  ['As nações que ficaram para provar Israel','Jz 3:1-6',1026,3],
  ['Débora e Baraque: o Senhor vai adiante de ti','Jz 4',1027,4],
  ['O cântico de Débora: os que amam o Senhor sejam como o sol','Jz 5',1028,5],
  ['Gideão no lagar: o Senhor é contigo, varão valoroso','Jz 6:1-24',1029,6],
  ['Gideão derruba o altar de Baal; o velo de lã','Jz 6:25-40',1030,7],
  ['Os trezentos: o povo é demais','Jz 7:1-8',1031,8],
  ['Cântaros e tochas: espada do Senhor e de Gideão','Jz 7:9-25',1032,9],
  ['Sucote, Penuel e o éfode de Gideão','Jz 8',1033,10],
  ['Abimeleque e a fábula das árvores','Jz 9',1034,11],
  ['Israel clama; Jefté, o filho rejeitado','Jz 10:6 – 11:28',1035,12],
  ['O voto de Jefté e a sua filha','Jz 11:29-40',1036,13],
  ['Chibolete: Efraim contra Jefté','Jz 12:1-7',1037,14],
  ['O Anjo anuncia Sansão: o nome Maravilhoso','Jz 13',1038,15],
  ['Sansão, o leão e o enigma','Jz 14',1039,16],
  ['As raposas e a queixada de jumento','Jz 15',1040,17],
  ['Dalila e a morte de Sansão em Gaza','Jz 16',1041,18],
  ['Mica e o ídolo de prata: um sacerdote de aluguel','Jz 17',1042,19],
  ['Dã toma o levita e o ídolo','Jz 18',1043,20],
  ['O levita e a concubina em Gibeá','Jz 19',1044,21],
  ['Israel contra Benjamim','Jz 20',1045,22],
  ['Mulheres para Benjamim: cada um fazia o que parecia reto','Jz 21',1046,23]]},
 {id:'reino', secao:'Livros históricos', t:'O reino: Samuel, Saul e Davi', ref:'1 Samuel – 2 Samuel', intro:'Em produção. De Ana orando em Siló ao altar de Davi na eira de Araúna: o último juiz, o rei que o povo pediu, o rei segundo o coração de Deus e a promessa de uma casa e de um trono para sempre.', planned:[['Ana e o voto: o nascimento de Samuel','1Sm 1:1 – 2:11',1],['Os filhos de Eli e o chamado de Samuel','1Sm 2:12 – 3:21',2],['A arca tomada: Icabode','1Sm 4',3],['A arca entre os filisteus: Dagom caído','1Sm 5–6',4],['Ebenézer: até aqui nos ajudou o Senhor','1Sm 7',5],['Dá-nos um rei','1Sm 8',6],['Saul ungido rei','1Sm 9–10',7],['Saul vence Amom; Samuel se despede','1Sm 11–12',8],['O sacrifício precipitado de Saul','1Sm 13',9],['Jônatas e o pajem em Micmás','1Sm 14',10],['Obedecer é melhor do que sacrificar','1Sm 15',11],['Davi ungido em Belém: o Senhor olha o coração','1Sm 16',12],['Davi e Golias','1Sm 17',13],['Davi e Jônatas: uma aliança de amizade','1Sm 18–20',14],['Davi fugitivo: Nobe, Gate e Adulão','1Sm 21–22',15],['Davi poupa Saul na caverna','1Sm 23–24',16],['Abigail','1Sm 25',17],['Davi poupa Saul de novo; entre os filisteus','1Sm 26–27',18],['Saul e a necromante de En-Dor','1Sm 28',19],['Ziclague: Davi se fortaleceu no Senhor','1Sm 29–30',20],['A morte de Saul no Gilboa','1Sm 31',21],['O lamento de Davi: o cântico do arco','2Sm 1',22],['Davi rei em Hebrom; Abner e Isbosete','2Sm 2–4',23],['Davi toma Jerusalém','2Sm 5',24],['A arca sobe a Jerusalém: Uzá e a dança de Davi','2Sm 6',25],['A aliança com Davi: uma casa para sempre','2Sm 7',26],['As vitórias de Davi e a bondade com Mefibosete','2Sm 8–9',27],['Davi e Bate-Seba','2Sm 11',28],['Natã: tu és este homem','2Sm 12',29],['Amnom, Tamar e Absalão','2Sm 13–14',30],['A rebelião de Absalão; Davi foge','2Sm 15–17',31],['Absalão, meu filho','2Sm 18–19',32],['Seba, a fome e os gibeonitas','2Sm 20–21',33],['O cântico de Davi e as últimas palavras','2Sm 22–23',34],['O censo e a eira de Araúna','2Sm 24',35],['Revisão: de Samuel a Davi','1Sm 1 – 2Sm 24',36]]},
 {id:'reis', secao:'Livros históricos', t:'Os reis: de Salomão ao exílio', ref:'1 Reis – 2 Reis', intro:'Em produção. Da glória de Salomão e do templo à divisão do reino, de Elias e Eliseu à queda de Samaria e de Jerusalém. No fim, a lâmpada de Davi ainda não se apagou.', planned:[['Salomão no trono','1Rs 1–2',1],['Salomão pede sabedoria','1Rs 3:1-15',2],['O juízo de Salomão e a glória do reino','1Rs 3:16 – 4:34',3],['A construção do templo','1Rs 5–7',4],['A dedicação do templo: a glória enche a casa','1Rs 8',5],['A rainha de Sabá','1Rs 10',6],['O coração de Salomão se desvia','1Rs 11',7],['Roboão e a divisão do reino','1Rs 12:1-24',8],['Jeroboão e os bezerros de Betel e Dã','1Rs 12:25 – 14:20',9],['Reis de Judá e de Israel: de Roboão a Acabe','1Rs 14:21 – 16:34',10],['Elias e a viúva de Sarepta','1Rs 17',11],['Elias no Carmelo: o Senhor é Deus','1Rs 18',12],['Elias no Horebe: a voz mansa e delicada','1Rs 19',13],['A vinha de Nabote','1Rs 21',14],['Micaías e a morte de Acabe','1Rs 22',15],['O carro de fogo: Elias sobe, Eliseu recebe a porção dobrada','2Rs 1–2',16],['Eliseu: o azeite da viúva e o filho da sunamita','2Rs 4',17],['Naamã, o leproso','2Rs 5',18],['Os olhos abertos em Dotã; o cerco de Samaria','2Rs 6–7',19],['Jeú e o fim da casa de Acabe','2Rs 9–10',20],['Atalia e o menino rei Joás','2Rs 11–12',21],['Jeroboão II e o profeta Jonas','2Rs 14:23-29',22],['A queda de Samaria','2Rs 17',23],['Ezequias confia no Senhor','2Rs 18:1-12',24],['Senaqueribe e o anjo do Senhor','2Rs 18:13 – 19:37',25],['A doença de Ezequias e os mensageiros da Babilônia','2Rs 20',26],['Manassés','2Rs 21',27],['Josias e o livro da lei achado','2Rs 22–23',28],['A queda de Jerusalém','2Rs 24:1 – 25:21',29],['Joaquim liberto: a lâmpada de Davi não se apagou','2Rs 25:27-30',30],['Revisão: os reis','1Rs 1 – 2Rs 25',31]]},
 {id:'exilio', secao:'Profetas', t:'Profetas, exílio e retorno', ref:'Isaías – Malaquias', intro:'Em produção.', planned:[['Isaías e o Emanuel','Is 7; 9; 53',1],['Jeremias e a nova aliança','Jr 31',2],['Babilônia e Daniel','Dn 1–7',3],['Ezequiel e os ossos secos','Ez 37',4],['O retorno','Ed; Ne; Ag',5],['Ester','Et',6],['O último profeta','Ml 3–4',7]]},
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
