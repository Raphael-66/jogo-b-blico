/* Era dos patriarcas — Isaque, Gênesis 23 a 27. Mesmas regras: texto seguindo a ARC de perto,
   fala só quem o texto diz que falou, notas com fonte bíblica. */
window.CAPS = window.CAPS || [];
const ABR = {id:'abrao', nm:'Abraão', k:'old', r:'laA'}, ISA = {id:'isaque', nm:'Isaque', r:'laD'}, REB = {id:'rebeca', nm:'Rebeca', k:'woman', r:'laB'},
      SERVO = {id:'servo', nm:'O servo', k:'old', r:'laC'}, ESAU = {id:'esau', nm:'Esaú', r:'laA', b:false}, JACO = {id:'jaco', nm:'Jacó', r:'laE', b:false}, ISAV = {id:'isaque', nm:'Isaque', k:'old', r:'laD'};

/* ============ 12. Macpela e Rebeca ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'rebeca', num:12, title:'Macpela e Rebeca', ref:'Gn 23:1 – 25:11',
 scenes:[
  {place:'Hebrom', ref:'Gn 23', bg:'tendas', cue:'luto', flags:{gente:[ABR]}, hot:[{n:'macpela', x:120, y:300, label:'A cova de Macpela'}, {n:'peregrino', x:290, y:250, label:'Estrangeiro e peregrino', tipo:'teo'}], beats:[
    {nar:'Sara viveu cento e vinte e sete anos, e morreu em Quiriate-Arba, que é Hebrom, na terra de Canaã. Abraão veio lamentar Sara e chorar por ela.', kid:'Sara morreu com 127 anos, em Hebrom, e Abraão chorou por ela.', ref:'Gn 23:1-2'},
    {who:'Abraão', t:'Estrangeiro e peregrino sou entre vós; dai-me possessão de sepultura convosco, para que eu sepulte a minha morta.', kid:'Sou estrangeiro aqui. Vendam-me um lugar para eu sepultar Sara.', ref:'Gn 23:4'},
    {nar:'Abraão comprou de Efrom, o heteu, o campo de Macpela, com a cova que nele estava, em frente de Manre, e pesou-lhe quatrocentos siclos de prata, diante dos filhos de Hete.', kid:'Abraão comprou um campo com uma caverna, chamada Macpela, por quatrocentas moedas de prata.', ref:'Gn 23:16-18'},
    {nar:'Depois disso, Abraão sepultou Sara, sua mulher, na cova do campo de Macpela, em frente de Manre, que é Hebrom.', ref:'Gn 23:19'},
    {game:'texto', q:'Quanto Abraão pagou pelo campo de Macpela?', ops:['Quatrocentos siclos de prata','Vinte moedas de prata','Nada: Efrom deu de presente','Dez camelos'], ref:'Gn 23:16', tip:'Abraão fez questão de pesar a prata diante de todos.'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'O juramento do servo', ref:'Gn 24:1-9', bg:'tendas', cue:'isaque', flags:{gente:[ABR, SERVO]}, hot:[{n:'coxa', x:290, y:250, label:'O juramento'}], beats:[
    {nar:'Abraão era velho, e o Senhor o tinha abençoado em tudo. Ele disse ao seu servo, o mais velho da casa, que governava tudo o que tinha:', kid:'Abraão estava velho. Ele chamou o seu servo mais antigo e disse:', ref:'Gn 24:1-2'},
    {who:'Abraão', t:'Jura pelo Senhor, Deus dos céus e Deus da terra, que não tomarás mulher para meu filho das filhas dos cananeus, mas irás à minha terra e à minha parentela e dali tomarás mulher para Isaque.', kid:'Prometa que não vai buscar esposa para Isaque aqui em Canaã, mas lá na minha terra, na minha família.', ref:'Gn 24:3-4'},
    {who:'Abraão', t:'Guarda-te, não faças voltar para lá o meu filho. O Senhor, Deus dos céus, enviará o seu anjo adiante de ti.', ref:'Gn 24:6-7'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'map', map:'crescente', at:'neguebe', to:'hara', route:['neguebe'], note:'naor', prompt:'O servo foi à Mesopotâmia, à cidade de Naor. Que cidade é essa, onde morava a família?', tip:'É onde Tera morreu, no norte.', ok:'O servo foi à cidade de Naor; mais tarde o texto diz que Labão morava em Harã.', wrong:'Não é ali: a família de Naor morava em Harã.', ref:'Gn 24:10; 27:43'}
  ]},
  {place:'O poço, à tarde', ref:'Gn 24:10-27', bg:'deserto', cue:'alianca', flags:{agar:false, gente:[SERVO], camelos:true}, hot:[{n:'poco', x:290, y:300, label:'O poço'}, {n:'providencia', x:150, y:230, label:'O Senhor guiou', tipo:'teo'}], beats:[
    {nar:'O servo fez ajoelhar os camelos fora da cidade, junto a um poço de água, à tarde, na hora em que as moças saem para tirar água. E orou:', kid:'O servo parou com os camelos perto de um poço, à tarde, e orou:', ref:'Gn 24:11-12'},
    {who:'O servo', t:'Ó Senhor, Deus de meu senhor Abraão, dá-me hoje bom encontro. A moça a quem eu disser: Abaixa o teu cântaro para que eu beba, e ela disser: Bebe, e também darei de beber aos teus camelos, seja essa a que designaste para Isaque.', kid:'Senhor, que a moça que me der água e também der água aos camelos seja a esposa que escolheste para Isaque.', ref:'Gn 24:12-14'},
    {set:{gente:[SERVO, REB]}, nar:'Antes que ele acabasse de falar, saiu Rebeca com o cântaro ao ombro. Ela era filha de Betuel, filho de Milca, mulher de Naor, irmão de Abraão.', kid:'Antes que ele terminasse de orar, chegou Rebeca, da família de Abraão.', ref:'Gn 24:15'},
    {who:'Rebeca', t:'Bebe, meu senhor. Tirarei água também para os teus camelos, até que acabem de beber.', ref:'Gn 24:18-19'},
    {game:'texto', q:'Que sinal o servo tinha pedido ao Senhor?', ops:['Que a moça desse água a ele e também aos camelos','Que a moça fosse a mais bonita do poço','Que um anjo aparecesse no poço','Que chovesse naquela tarde'], ref:'Gn 24:14', tip:'Releia a oração do servo.'},
    {nar:'O servo deu a ela um pendente de ouro e duas pulseiras. Então inclinou-se e adorou ao Senhor, dizendo:', ref:'Gn 24:22,26'},
    {who:'O servo', t:'Bendito seja o Senhor, Deus de meu senhor Abraão, que não retirou a sua benignidade e a sua verdade de meu senhor. O Senhor me guiou no caminho.', kid:'Bendito seja o Senhor! Ele me guiou até a família do meu senhor.', ref:'Gn 24:27'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'A casa de Betuel', ref:'Gn 24:28-61', bg:'tendas', cue:'isaque', flags:{gente:[SERVO, REB, {id:'labao', nm:'Labão', r:'laE'}]}, hot:[], beats:[
    {nar:'Rebeca correu e contou tudo em casa. Labão, seu irmão, correu ao homem, junto ao poço, e o trouxe para casa. O servo contou toda a história.', kid:'Labão, irmão de Rebeca, levou o servo para casa, e o servo contou tudo.', ref:'Gn 24:28-49'},
    {who:'Labão e Betuel', t:'Do Senhor procedeu este negócio; não podemos falar-te mal ou bem. Eis Rebeca diante de ti: toma-a e vai-te.', kid:'Isso veio do Senhor! Leve Rebeca para ser esposa de Isaque.', ref:'Gn 24:50-51'},
    {nar:'Chamaram Rebeca e lhe perguntaram: Irás tu com este homem? Ela respondeu: Irei.', ref:'Gn 24:57-58'},
    {game:'arvore', ref:'Gn 22:20-23; 24:15,29', done:'Rebeca era neta de Naor, irmão de Abraão: da mesma família.', edges:[['abraao','isaque'],['naor','betuel'],['betuel','rebeca'],['betuel','labao']], nodes:[
      {id:'abraao', x:100, y:130, ans:'Abraão', fixed:true},
      {id:'naor', x:280, y:130, ans:'Naor', fixed:true},
      {id:'isaque', x:100, y:220, ans:'Isaque', q:'Quem é o filho de Abraão que vai se casar?', ref:'Gn 24:4', ops:['Ismael','Isaque','Ló'], tip:'É o filho da promessa.'},
      {id:'betuel', x:280, y:220, ans:'Betuel', q:'Qual filho de Naor e Milca é o pai de Rebeca?', ref:'Gn 24:15', ops:['Betuel','Labão','Eliézer'], tip:'O nome dele aparece junto com o de Milca.'},
      {id:'rebeca', x:210, y:310, ans:'Rebeca', q:'Qual é a filha de Betuel?', ref:'Gn 24:15', ops:['Raquel','Rebeca','Lia'], tip:'É a moça do cântaro.'},
      {id:'labao', x:310, y:310, ans:'Labão', q:'Quem é o irmão de Rebeca que correu ao poço?', ref:'Gn 24:29', ops:['Labão','Esaú','Naor'], tip:'Ele vai aparecer de novo na história de Jacó.'}]}
  ]},
  {place:'O campo, ao entardecer', ref:'Gn 24:62 – 25:11', bg:'tendas', cue:'isaque', flags:{gente:[ISA, REB]}, hot:[{n:'boa-velhice', x:150, y:250, label:'Em boa velhice'}], beats:[
    {nar:'Isaque tinha saído a meditar no campo, ao cair da tarde. Levantou os olhos e viu que vinham camelos. Rebeca também levantou os olhos, viu Isaque e desceu do camelo, e tomou o véu e se cobriu.', kid:'À tarde, Isaque estava no campo e viu os camelos chegando. Rebeca o viu e cobriu o rosto com o véu.', ref:'Gn 24:63-65'},
    {game:'lacuna', w:'meditar', ops:['caçar', 'dormir']},
    {nar:'Isaque a levou para a tenda de Sara, sua mãe, e tomou Rebeca por mulher, e amou-a. Assim Isaque foi consolado depois da morte de sua mãe.', kid:'Isaque se casou com Rebeca e a amou, e foi consolado depois da morte da mãe.', ref:'Gn 24:67'},
    {nar:'Abraão viveu cento e setenta e cinco anos. Morreu em boa velhice, idoso e farto de dias, e foi congregado ao seu povo. Isaque e Ismael, seus filhos, o sepultaram na cova de Macpela.', kid:'Abraão morreu velhinho, com 175 anos. Isaque e Ismael o sepultaram na caverna de Macpela.', ref:'Gn 25:7-9'},
    {nar:'Depois da morte de Abraão, Deus abençoou Isaque, seu filho.', ref:'Gn 25:11'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ref:'Gn 23:4 – 24:58', ops:['Abraão','O servo','Rebeca','Labão e Betuel'], done:'Abraão manda, o servo ora, Rebeca serve, e a família reconhece a mão do Senhor.', items:[
      {t:'Estrangeiro e peregrino sou entre vós.', who:'Abraão', ref:'Gn 23:4'},
      {t:'Ó Senhor, Deus de meu senhor Abraão, dá-me hoje bom encontro.', who:'O servo', ref:'Gn 24:12'},
      {t:'Bebe, meu senhor.', who:'Rebeca', ref:'Gn 24:18'},
      {t:'Do Senhor procedeu este negócio.', who:'Labão e Betuel', ref:'Gn 24:50'}]},
    {game:'versiculo', v:'Bendito seja o Senhor, Deus de meu senhor Abraão', ref:'Gn 24:27'}
  ]},
  {place:'', ref:'', bg:'tendas', cue:'tapete', flags:{gente:[ISA, REB]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  macpela:{tipo:'hist', t:'A cova de Macpela', p:['É a única terra que Abraão possuiu em Canaã: um campo com uma cova, comprado para sepultura (Gn 23:17-20). Ali foram sepultados Sara, Abraão, Isaque, Rebeca, Lia e Jacó (Gn 25:9; 49:29-32; 50:13).'], kid:'A caverna de Macpela virou o lugar onde a família de Abraão era sepultada.', src:'Gn 23:17-20; 25:9; 49:29-32; 50:13.'},
  peregrino:{tipo:'teo', t:'Estrangeiro e peregrino', p:['Abraão recebeu a promessa de toda a terra, mas morreu dono só de uma sepultura. Estêvão diz que Deus não lhe deu na terra herança nem o espaço de um pé, mas prometeu dá-la à sua descendência (At 7:5).','Hebreus diz que Abraão e os seus morreram na fé, sem ter recebido as promessas, confessando que eram estrangeiros e peregrinos na terra, porque buscavam uma pátria melhor, a celestial (Hb 11:13-16).'], kid:'Abraão morou em Canaã como viajante. Ele esperava uma casa melhor, a do céu (Hb 11:16).', src:'Gn 23:4; At 7:5; Hb 11:9-16.'},
  coxa:{tipo:'hist', t:'A mão debaixo da coxa', p:['Abraão pede ao servo que ponha a mão debaixo da sua coxa e jure pelo Senhor (Gn 24:2-3). Jacó pede o mesmo juramento a José antes de morrer (Gn 47:29). Era uma forma solene de juramento ligada à família e à descendência.'], kid:'Era um jeito muito sério de fazer uma promessa naquele tempo.', src:'Gn 24:2-3,9; 47:29.'},
  naor:{tipo:'hist', t:'A cidade de Naor', p:['O servo vai à Mesopotâmia, à cidade de Naor (Gn 24:10). Mais adiante, Rebeca manda Jacó fugir para a casa de Labão, seu irmão, em Harã (Gn 27:43). A família de Naor continuava onde Tera tinha parado (Gn 11:31).'], kid:'A família de Abraão que ficou para trás morava em Harã.', src:'Gn 11:31; 24:10; 27:43.'},
  poco:{tipo:'hist', t:'O poço ao entardecer', p:['À tarde, as moças saíam para tirar água (Gn 24:11). Dar de beber a dez camelos depois de uma viagem era muito trabalho: Rebeca correu ao poço muitas vezes (Gn 24:20).','No poço, mais tarde, Jacó encontrará Raquel (Gn 29:9-10), e Moisés, Zípora (Êx 2:15-21).'], kid:'Dar água a dez camelos dava muito trabalho, e Rebeca fez tudo correndo.', src:'Gn 24:10-20; 29:9-10; Êx 2:15-21.'},
  providencia:{tipo:'teo', t:'O Senhor me guiou', p:['O servo ora antes de agir e, antes de terminar a oração, Rebeca aparece (Gn 24:15). Depois ele adora: o Senhor me guiou no caminho (Gn 24:27). A família dela confessa o mesmo: do Senhor procedeu isto (Gn 24:50).','O capítulo mostra Deus guiando os passos da família da promessa por meio de coisas comuns: uma viagem, um poço, um cântaro (Pv 16:9).'], kid:'Deus respondeu à oração do servo e guiou o caminho dele.', src:'Gn 24:12-27,50; Pv 16:9.'},
  'boa-velhice':{tipo:'hist', t:'Em boa velhice', p:['Deus tinha dito a Abrão: irás a teus pais em paz e serás sepultado em boa velhice (Gn 15:15). Em Gn 25:8 isso se cumpre, com as mesmas palavras.','Isaque e Ismael, os dois filhos, se encontram para sepultar o pai (Gn 25:9).'], kid:'Deus tinha prometido que Abraão morreria em paz, bem velho, e cumpriu.', src:'Gn 15:15; 25:7-9.'}
 },
 endTitle:'Do Senhor procedeu',
 endText:'Abraão sepultou Sara na única terra que possuiu em Canaã. Depois, o Senhor guiou o servo até Rebeca, da família de Abraão, e Isaque a amou. Abraão morreu em boa velhice, e Deus abençoou Isaque.',
 events:[['Sara morre em Hebrom','Gn 23:1-2'],['Abraão compra a cova de Macpela','Gn 23:16-18'],['Abraão manda o servo buscar esposa para Isaque','Gn 24:2-4'],['Rebeca dá de beber ao servo e aos camelos','Gn 24:18-20'],['Isaque recebe Rebeca e a ama','Gn 24:67'],['Abraão morre com 175 anos','Gn 25:7-8']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Deus não lhe deu herança nem o espaço de um pé, mas prometeu dá-la à sua descendência.','At 7:5'],['Todos estes morreram na fé, confessando que eram estrangeiros e peregrinos.','Hb 11:13']]},
 promessa:{t:'Do Senhor procedeu: Deus guia a família da promessa', ref:'Gn 24:27,50'},
 versiculo:{v:'Bendito seja o Senhor, Deus de meu senhor Abraão', ref:'Gn 24:27'},
 conversa:['Qual foi a única terra que Abraão comprou em Canaã, e por quê? (Gn 23:4,19)','O que o servo fez antes de procurar a moça? (Gn 24:12)','Como Deus mostrou que estava guiando aquele encontro? (Gn 24:15,27,50)'],
 read:'Leiam Gênesis 24 e Hebreus 11:13-16. Perguntem: como podemos orar pedindo que Deus guie os nossos passos?'});

/* ============ 13. Esaú e Jacó ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'esau-jaco', num:13, title:'Esaú e Jacó', ref:'Gn 25:19 – 27:45',
 scenes:[
  {place:'Duas nações', ref:'Gn 25:19-26', bg:'tendas', cue:'alianca', flags:{gente:[ISA, REB]}, hot:[{n:'eleicao', x:200, y:220, label:'O maior servirá', tipo:'teo'}, {n:'gemeos', x:110, y:300, label:'Os gêmeos'}], beats:[
    {nar:'Isaque tinha quarenta anos quando tomou Rebeca por mulher. Isaque orou ao Senhor por sua mulher, porque era estéril; e o Senhor ouviu as suas orações, e Rebeca concebeu.', kid:'Rebeca não podia ter filhos. Isaque orou, e o Senhor ouviu: Rebeca ficou grávida.', ref:'Gn 25:20-21'},
    {nar:'Os filhos lutavam dentro dela, e ela foi consultar o Senhor.', ref:'Gn 25:22'},
    {who:'O Senhor', t:'Duas nações há no teu ventre, e dois povos se dividirão das tuas entranhas; um povo será mais forte do que o outro, e o maior servirá ao menor.', kid:'Há duas nações na sua barriga. O mais velho vai servir ao mais novo.', ref:'Gn 25:23'},
    {game:'lacuna', w:'menor', ops:['maior', 'pai']},
    {nar:'Saiu o primeiro, ruivo e todo peludo, e chamaram-lhe Esaú. Depois saiu o seu irmão, com a mão agarrada ao calcanhar de Esaú, e chamaram-lhe Jacó. Isaque tinha sessenta anos quando eles nasceram.', kid:'Nasceram gêmeos: primeiro Esaú, ruivo e peludo; depois Jacó, segurando o calcanhar do irmão.', ref:'Gn 25:25-26'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2}
  ]},
  {place:'O guisado vermelho', ref:'Gn 25:27-34', bg:'campoAberto', cue:'campo', flags:{gente:[ESAU, JACO]}, hot:[{n:'primogenitura', x:290, y:250, label:'A primogenitura'}, {n:'edom', x:120, y:250, label:'Edom'}], beats:[
    {nar:'Os meninos cresceram. Esaú era perito caçador, homem do campo; Jacó era homem pacato, que habitava em tendas. Isaque amava Esaú, porque comia da sua caça; Rebeca, porém, amava Jacó.', kid:'Esaú gostava de caçar no campo. Jacó era calmo e ficava nas tendas. Isaque preferia Esaú, e Rebeca preferia Jacó.', ref:'Gn 25:27-28'},
    {game:'lacuna', w:'caçador', ops:['pastor', 'pescador']},
    {nar:'Jacó tinha feito um guisado, quando Esaú chegou do campo, cansado.', ref:'Gn 25:29'},
    {who:'Esaú', t:'Deixa-me comer desse guisado vermelho, porque estou cansado.', ref:'Gn 25:30'},
    {who:'Jacó', t:'Vende-me hoje a tua primogenitura.', ref:'Gn 25:31'},
    {who:'Esaú', t:'Eis que estou a ponto de morrer; para que me servirá a primogenitura?', ref:'Gn 25:32'},
    {nar:'Jacó disse: Jura-me hoje. E Esaú jurou e vendeu a sua primogenitura a Jacó. Jacó deu a Esaú pão e o guisado de lentilhas; ele comeu, bebeu, levantou-se e se foi. Assim desprezou Esaú a sua primogenitura.', kid:'Esaú jurou e trocou o seu direito de filho mais velho por pão e sopa de lentilhas. Ele desprezou esse direito.', ref:'Gn 25:33-34'},
    {game:'texto', q:'Por que Esaú trocou a primogenitura?', ops:['Por pão e um guisado de lentilhas','Por dez ovelhas','Por um arco de caça','Por um poço em Berseba'], ref:'Gn 25:34', tip:'Ele estava com fome.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'Gerar', ref:'Gn 26', bg:'tendas', cue:'isaque', flags:{gente:[ISA, REB], ovelhas:true}, hot:[{n:'gerar-isaque', x:290, y:250, label:'Os poços'}], beats:[
    {nar:'Houve fome na terra, e Isaque foi a Gerar. O Senhor lhe apareceu e confirmou a ele o juramento que tinha feito a Abraão: a terra, a descendência como as estrelas, e a bênção para todas as nações da terra.', kid:'Deus apareceu a Isaque e repetiu para ele as promessas que tinha feito a Abraão.', ref:'Gn 26:1-5'},
    {who:'O Senhor', t:'Eu sou o Deus de Abraão, teu pai. Não temas, porque eu sou contigo; abençoar-te-ei e multiplicarei a tua descendência por amor de Abraão, meu servo.', kid:'Eu sou o Deus de Abraão. Não tenha medo, eu estou com você.', ref:'Gn 26:24'},
    {game:'lacuna', w:'contigo', ops:['contra ti', 'longe']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'A bênção roubada', ref:'Gn 27:1-29', bg:'tendas', cue:'luto', flags:{gente:[ISAV, JACO]}, hot:[{n:'disfarce', x:290, y:250, label:'O disfarce'}], beats:[
    {nar:'Isaque envelheceu, e os seus olhos se escureceram. Ele pediu a Esaú que caçasse e fizesse um guisado saboroso, para abençoá-lo antes de morrer. Rebeca ouviu.', kid:'Isaque estava velho e quase cego. Pediu a Esaú uma caça, para abençoá-lo. Rebeca escutou.', ref:'Gn 27:1-5'},
    {nar:'Rebeca mandou Jacó buscar dois cabritos, e ela fez o guisado. Vestiu Jacó com as melhores roupas de Esaú e pôs as peles dos cabritos sobre as suas mãos e o pescoço, onde não tinha pelos.', kid:'Rebeca preparou a comida e vestiu Jacó com as roupas de Esaú e com peles de cabrito nas mãos.', ref:'Gn 27:9-17'},
    {game:'objetos', prompt:'O que Rebeca usou para disfarçar Jacó? Marque só o que o texto cita.', ref:'Gn 27:15-16', done:'As melhores roupas de Esaú e as peles dos cabritos.', items:[{t:'As roupas de Esaú', ok:true},{t:'Peles de cabrito', ok:true},{t:'Um arco de caça', ok:false},{t:'Uma barba falsa', ok:false},{t:'Perfume de mirra', ok:false}]},
    {who:'Jacó', t:'Eu sou Esaú, teu primogênito. Fiz como me disseste; levanta-te, assenta-te e come da minha caça, para que a tua alma me abençoe.', kid:'Eu sou Esaú. Coma da minha caça e me abençoe.', ref:'Gn 27:19'},
    {who:'Isaque', t:'A voz é a voz de Jacó, porém as mãos são as mãos de Esaú.', ref:'Gn 27:22'},
    {nar:'E Isaque o abençoou: Deus te dê do orvalho dos céus e da fartura da terra; sirvam-te povos; sê senhor de teus irmãos; malditos os que te amaldiçoarem, e benditos os que te abençoarem.', kid:'Isaque abençoou Jacó: que você tenha fartura, e que os seus irmãos o sirvam.', ref:'Gn 27:27-29'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'O brado de Esaú', ref:'Gn 27:30-45', bg:'tendas', cue:'luto', flags:{gente:[ISAV, ESAU]}, hot:[{n:'engano', x:120, y:250, label:'Quem engana'}, {n:'hebreus12', x:290, y:300, label:'Hebreus 12', tipo:'teo'}], beats:[
    {nar:'Mal Jacó tinha saído, Esaú chegou da caça. Isaque estremeceu muito, e Esaú bradou com grande e amargo brado:', kid:'Logo depois, Esaú chegou. Isaque tremeu, e Esaú gritou de tristeza:', ref:'Gn 27:30-34'},
    {who:'Esaú', t:'Abençoa-me também a mim, meu pai!', ref:'Gn 27:34'},
    {who:'Isaque', t:'Veio teu irmão com astúcia e tomou a tua bênção.', ref:'Gn 27:35'},
    {game:'ordem', prompt:'Ponha em ordem como a bênção chegou a Jacó.', items:['Esaú vende a primogenitura por um guisado','Isaque pede a Esaú que cace e prepare um guisado','Jacó leva ao pai o guisado que Rebeca fez','Esaú chega da caça e pede uma bênção'], ref:'Gn 25:33; 27:1-34', done:'Tudo aconteceu como o Senhor tinha dito a Rebeca: o maior servirá ao menor.'},
    {nar:'Esaú odiou Jacó por causa da bênção, e disse no seu coração que mataria o irmão depois do luto pelo pai. Rebeca soube e mandou Jacó fugir para a casa de Labão, seu irmão, em Harã.', kid:'Esaú ficou com raiva e quis matar Jacó. Então Rebeca mandou Jacó fugir para a casa de Labão, em Harã.', ref:'Gn 27:41-45'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2},
    {game:'quem', ref:'Gn 25:23 – 27:35', ops:['O Senhor','Esaú','Jacó','Isaque'], done:'O Senhor anunciou, Esaú desprezou, Jacó enganou, e Isaque percebeu tarde demais.', items:[
      {t:'O maior servirá ao menor.', who:'O Senhor', ref:'Gn 25:23'},
      {t:'Para que me servirá a primogenitura?', who:'Esaú', ref:'Gn 25:32'},
      {t:'Eu sou Esaú, teu primogênito.', who:'Jacó', ref:'Gn 27:19'},
      {t:'A voz é a voz de Jacó, porém as mãos são as mãos de Esaú.', who:'Isaque', ref:'Gn 27:22'}]},
    {game:'versiculo', v:'e o maior servirá ao menor', ref:'Gn 25:23'}
  ]},
  {place:'', ref:'', bg:'tendas', cue:'tapete', flags:{gente:[REB]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  eleicao:{tipo:'teo', t:'O maior servirá ao menor', p:['Antes de os meninos nascerem, Deus anunciou que o mais velho serviria ao mais novo (Gn 25:23). Paulo explica: não tendo eles ainda nascido, nem tendo feito bem ou mal, para que o propósito de Deus, segundo a eleição, ficasse firme, não por causa das obras, mas por aquele que chama (Rm 9:10-13).','A linha da promessa não segue o costume humano do primogênito, nem os méritos de Jacó, que o texto mostra cheio de falhas. Segue a escolha de Deus.'], kid:'Deus escolheu Jacó antes de ele nascer, não porque Jacó fosse melhor. A promessa depende da escolha de Deus (Rm 9:11-12).', src:'Gn 25:23; Ml 1:2-3; Rm 9:10-16.'},
  gemeos:{tipo:'hist', t:'Os gêmeos', p:['Rebeca também era estéril, como Sara, e Isaque orou por ela (Gn 25:21). Isaque se casou aos quarenta e foi pai aos sessenta: vinte anos de espera (Gn 25:20,26).','O nome Jacó está ligado a calcanhar, porque ele nasceu agarrado ao calcanhar do irmão (Gn 25:26). Esaú depois diz que o nome combina com ele: me enganou duas vezes (Gn 27:36).'], kid:'Isaque e Rebeca esperaram vinte anos pelos filhos, e Deus respondeu à oração.', src:'Gn 25:20-26; 27:36.'},
  primogenitura:{tipo:'hist', t:'A primogenitura', p:['O primogênito recebia a parte dobrada da herança e a liderança da família (Dt 21:17). Esaú a trocou por uma refeição (Gn 25:33-34).','Hebreus 12:16-17 usa Esaú como aviso: profano, que por uma refeição vendeu o seu direito de primogenitura.'], kid:'O filho mais velho recebia a maior parte da herança. Esaú trocou isso por comida.', src:'Gn 25:31-34; Dt 21:17; Hb 12:16-17.'},
  edom:{tipo:'hist', t:'Edom', p:['Esaú pediu o guisado vermelho, e por isso se chamou Edom, que lembra vermelho (Gn 25:30). Os edomitas, descendentes de Esaú, moraram em Seir, ao sul do mar Morto (Gn 36:8-9).','Israel e Edom, os dois povos irmãos, viveram em conflito durante séculos (Nm 20:14-21; Ob 1:10-12).'], kid:'Esaú também ficou conhecido como Edom, que quer dizer vermelho.', src:'Gn 25:30; 36:8-9; Nm 20:14-21; Ob 1:10-12.'},
  'gerar-isaque':{tipo:'hist', t:'Os poços de Isaque', p:['Em Gerar, Isaque repetiu o erro do pai: disse que Rebeca era sua irmã (Gn 26:7). Depois reabriu os poços que Abraão tinha cavado e que os filisteus tinham entupido, e cavou outros (Gn 26:15-22).','Em Berseba, o Senhor lhe apareceu de noite, e Isaque edificou ali um altar e invocou o nome do Senhor (Gn 26:23-25).'], kid:'Isaque reabriu os poços do pai e fez um altar a Deus em Berseba.', src:'Gn 26:7,15-25.'},
  disfarce:{tipo:'hist', t:'O disfarce', p:['Rebeca planejou, e Jacó executou: roupas de Esaú, peles de cabrito e uma mentira dita ao pai quase cego (Gn 27:6-24). O texto conta tudo sem elogiar ninguém.','Deus já tinha dito que o maior serviria ao menor (Gn 25:23). O plano de Deus se cumpriu, mas o engano trouxe ódio, fuga e anos de separação (Gn 27:41-45).'], kid:'Jacó mentiu para o pai. A promessa de Deus se cumpriu, mas a mentira trouxe muita tristeza à família.', src:'Gn 25:23; 27:6-24,41-45.'},
  engano:{tipo:'hist', t:'Quem engana é enganado', p:['Jacó enganou o pai com roupas e cabritos. Mais tarde, Labão o enganará na noite do casamento (Gn 29:23-25), e os filhos de Jacó o enganarão com a túnica de José tingida no sangue de um cabrito (Gn 37:31-33).','A Escritura não esconde as falhas dos patriarcas. A promessa avança apesar deles, não por causa deles.'], kid:'Jacó enganou, e depois também foi enganado. A Bíblia mostra que a mentira traz consequências.', src:'Gn 27:15-24; 29:23-25; 37:31-33.'},
  hebreus12:{tipo:'teo', estudo:true, t:'Esaú em Hebreus 12', p:['Hebreus 12:16-17 diz que Esaú, depois, querendo herdar a bênção, foi rejeitado, porque não achou lugar de arrependimento, ainda que a buscasse com lágrimas.','O aviso é para os que desprezam as coisas de Deus por algo passageiro: buscar a bênção depois de desprezá-la não é o mesmo que se arrepender.'], src:'Gn 27:34-38; Hb 12:15-17.'}
 },
 endTitle:'A promessa segue por Jacó',
 endText:'Antes de nascerem, Deus disse que o maior serviria ao menor. Esaú desprezou a primogenitura, e Jacó tomou a bênção com engano. A promessa seguiu por Jacó, pela escolha de Deus, mas Jacó saiu de casa fugindo.',
 events:[['Isaque ora, e Rebeca concebe gêmeos','Gn 25:21'],['O Senhor diz: o maior servirá ao menor','Gn 25:23'],['Esaú vende a primogenitura por um guisado','Gn 25:33-34'],['O Senhor confirma a Isaque a promessa de Abraão','Gn 26:3-5'],['Jacó se disfarça e recebe a bênção de Isaque','Gn 27:15-29'],['Rebeca manda Jacó fugir para Harã','Gn 27:43']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Não tendo os gêmeos nascido, nem feito bem ou mal, foi dito: o maior servirá o menor.','Rm 9:11-12'],['Pela fé, Isaque abençoou Jacó e Esaú, no tocante às coisas futuras.','Hb 11:20']]},
 promessa:{t:'O maior servirá ao menor: a promessa segue por Jacó, por escolha de Deus', ref:'Gn 25:23; Rm 9:11-12'},
 versiculo:{v:'e o maior servirá ao menor', ref:'Gn 25:23'},
 conversa:['O que o Senhor disse a Rebeca antes de os gêmeos nascerem? (Gn 25:23)','O que Esaú desprezou, e por quê? (Gn 25:32-34)','A mentira de Jacó deu certo? O que veio depois? (Gn 27:41-45)'],
 read:'Leiam Gênesis 25:19-34 e Romanos 9:10-16. Perguntem: por que a promessa seguiu por Jacó, se ele tinha tantas falhas?'});
