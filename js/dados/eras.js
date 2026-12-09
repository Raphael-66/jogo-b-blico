/* Eras do jogo. A ordem segue a Escritura, de Abrão ao nascimento de Cristo.
   Cada capítulo novo é produzido era por era; "planned" mostra o que vem. */
window.ERAS = [
 {id:'patriarcas', secao:'Pentateuco', t:'Os patriarcas', ref:'Gn 11:27 – Gn 50',
  intro:'Completa: de Ur até o caixão de José no Egito. Deus chama Abrão e faz com ele a aliança que corre por toda a Bíblia: uma descendência, uma terra e uma bênção para todas as famílias da terra.',
  planned:[]},
 {id:'egito-deserto', secao:'Pentateuco', t:'Do Egito ao Jordão', ref:'Êxodo – Deuteronômio', intro:'Em teste: de Moisés ao mar Vermelho (Êx 1–15). Em produção: o deserto, o Sinai, o tabernáculo, Levítico, Números e Deuteronômio.', planned:[['Maná, codornizes e a rocha','Êx 16–17',28],['O Sinai e os Dez Mandamentos','Êx 19–20',29],['O tabernáculo','Êx 25–31; 35–40',30],['O bezerro de ouro e a intercessão de Moisés','Êx 32–34',31],['O Dia da Expiação','Lv 16',32],['Os espias e a serpente de bronze','Nm 13–14; 21',33],['A aliança renovada e a morte de Moisés','Dt 6; 18; 30; 34',34],['Revisão: do Egito ao Jordão','Êx – Dt']]},
 {id:'terra', secao:'Livros históricos', t:'A terra e os juízes', ref:'Josué – Rute', intro:'Em produção.', planned:[['Raabe e Jericó','Js 2–6',1],['A terra repartida','Js 13–24',2],['O ciclo dos juízes','Jz 2–8',3],['Sansão','Jz 13–16',4],['Rute e Boaz','Rt 1–4',5]]},
 {id:'reino', secao:'Livros históricos', t:'O reino', ref:'1 Samuel – 1 Reis', intro:'Em produção.', planned:[['Samuel','1Sm 1–3',1],['Saul','1Sm 8–15',2],['Davi e Golias','1Sm 16–17',3],['A aliança com Davi','2Sm 7',4],['Salomão e o templo','1Rs 3–8',5],['O reino dividido','1Rs 11–12',6]]},
 {id:'exilio', secao:'Livros históricos e Profetas', t:'Profetas, exílio e retorno', ref:'1 Reis 17 – Malaquias', intro:'Em produção.', planned:[['Elias','1Rs 17–18',1],['Isaías e o Emanuel','Is 7; 9; 53',2],['A queda de Samaria','2Rs 17',3],['Jeremias e a nova aliança','Jr 31',4],['Babilônia e Daniel','Dn 1–7',5],['Ezequiel e os ossos secos','Ez 37',6],['O retorno','Ed; Ne; Ag',7],['Ester','Et',8],['O último profeta','Ml 3–4',9]]},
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
