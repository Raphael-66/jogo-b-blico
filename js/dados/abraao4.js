/* Era dos patriarcas — Abraão, Gênesis 18 a 22. Mesmas regras de abraao3.js. */
window.CAPS = window.CAPS || [];

/* ============ 9. Os visitantes e Sodoma ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'sodoma', num:9, title:'Os visitantes e Sodoma', ref:'Gn 18–19',
 scenes:[
  {place:'Os carvalhais de Manre', ref:'Gn 18:1-8', bg:'manre', cue:'abraao', flags:{sarai:false, novos:true, velho:true}, hot:[{n:'hospitalidade', x:290, y:300, label:'Receber hóspedes'}], beats:[
    {nar:'O Senhor apareceu a Abraão nos carvalhais de Manre, quando ele estava assentado à porta da tenda, no calor do dia.', kid:'O Senhor apareceu a Abraão perto da sua tenda, num dia quente.', ref:'Gn 18:1'},
    {nar:'Levantou os olhos e viu três homens em pé diante dele. Correu ao encontro deles e inclinou-se até a terra.', ref:'Gn 18:2'},
    {game:'lacuna', w:'três', ops:['dois', 'doze']},
    {who:'Abraão', t:'Meu Senhor, se achei graça aos teus olhos, não passes do teu servo. Traga-se um pouco de água, lavai os vossos pés e descansai debaixo desta árvore; trarei um bocado de pão.', kid:'Meu Senhor, fiquem um pouco. Vou trazer água para os seus pés e um pouco de pão.', ref:'Gn 18:3-5'},
    {nar:'Abraão apressou-se: pediu a Sara bolos de flor de farinha, correu às vacas e tomou um bezerro tenro e bom, e trouxe manteiga e leite. Ele ficou em pé junto deles, debaixo da árvore, e eles comeram.', kid:'Abraão correu e preparou pão, carne de bezerro, manteiga e leite, e serviu os visitantes.', ref:'Gn 18:6-8'},
    {game:'objetos', prompt:'O que Abraão serviu aos visitantes? Marque só o que o texto cita.', ref:'Gn 18:6-8', done:'Bolos de flor de farinha, um bezerro tenro, manteiga e leite.', items:[{t:'Bolos de flor de farinha', ok:true},{t:'Bezerro tenro', ok:true},{t:'Manteiga', ok:true},{t:'Leite', ok:true},{t:'Vinho', ok:false},{t:'Peixe', ok:false},{t:'Mel', ok:false}]},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'À porta da tenda', ref:'Gn 18:9-15', bg:'manre', cue:'abraao', flags:{novos:true, velho:true}, hot:[{n:'nada-dificil', x:200, y:220, label:'Nada é difícil', tipo:'teo'}], beats:[
    {nar:'Eles perguntaram: Onde está Sara, tua mulher? Ele respondeu: Ela está na tenda.', ref:'Gn 18:9'},
    {nar:'E um deles disse: Certamente voltarei a ti daqui a um ano, e Sara, tua mulher, terá um filho. Sara escutava à porta da tenda, atrás dele.', kid:'O visitante disse: daqui a um ano, Sara terá um filho. Sara estava escutando atrás da porta.', ref:'Gn 18:10'},
    {game:'lacuna', w:'Sara', ops:['Agar', 'Rebeca']},
    {nar:'Abraão e Sara eram velhos, de idade avançada. Sara riu-se consigo mesma, pensando: Depois de velha terei ainda esse prazer, sendo também o meu senhor já velho?', kid:'Sara riu sozinha e pensou: eu e Abraão já somos velhinhos!', ref:'Gn 18:11-12'},
    {who:'O Senhor', t:'Por que se riu Sara? Haveria coisa alguma difícil ao Senhor? No tempo determinado voltarei a ti, e Sara terá um filho.', kid:'Por que Sara riu? Existe alguma coisa difícil demais para o Senhor? Sara terá um filho.', ref:'Gn 18:13-14'},
    {who:'Sara', t:'Não me ri.', ref:'Gn 18:15'},
    {nar:'Ela negou, porque teve medo. Mas ele disse: Não; antes te riste.', ref:'Gn 18:15'},
    {game:'texto', q:'Que pergunta o Senhor fez sobre o riso de Sara?', ops:['Haveria coisa alguma difícil ao Senhor?','Por que tens medo de mim?','Onde está o cordeiro?','Quem te disse isso?'], ref:'Gn 18:14', tip:'É uma pergunta sobre o poder de Deus.'},
    {explore:'Toque no ponto para ler a nota.', minHot:1}
  ]},
  {place:'Diante do Senhor', ref:'Gn 18:16-33', bg:'campina', cue:'luto', flags:{lo:false, novos:true, velho:true}, hot:[{n:'clamor', x:290, y:240, label:'O clamor de Sodoma'}, {n:'juiz', x:200, y:300, label:'O Juiz de toda a terra', tipo:'teo'}, {n:'intercessao', x:110, y:250, label:'Interceder', tipo:'teo'}], beats:[
    {who:'O Senhor', t:'O clamor de Sodoma e Gomorra se tem multiplicado, e o pecado delas se agravou muito. Descerei agora e verei.', ref:'Gn 18:20-21'},
    {nar:'Os homens partiram dali e foram para Sodoma; mas Abraão ficou ainda em pé diante do Senhor.', ref:'Gn 18:22'},
    {who:'Abraão', t:'Destruirás também o justo com o ímpio? Se houver cinquenta justos na cidade, não pouparás o lugar por amor deles? Não faria justiça o Juiz de toda a terra?', kid:'Vais destruir os justos junto com os maus? Se houver cinquenta justos, não vais poupar a cidade? O Juiz de toda a terra faz o que é justo!', ref:'Gn 18:23-25'},
    {game:'lacuna', w:'cinquenta', ops:['cem', 'sete']},
    {nar:'Abraão continuou pedindo: quarenta e cinco, quarenta, trinta, vinte. E o Senhor respondia que pouparia a cidade.', kid:'Abraão continuou pedindo, por menos e menos justos, e o Senhor sempre respondia que pouparia a cidade.', ref:'Gn 18:26-31'},
    {who:'Abraão', t:'Não se ire o Senhor, que só mais esta vez falarei: se se acharem ali dez?', ref:'Gn 18:32'},
    {who:'O Senhor', t:'Não a destruirei por amor dos dez.', ref:'Gn 18:32'},
    {game:'lacuna', w:'dez', ops:['cinquenta', 'cem']},
    {explore:'Toque nos pontos para ler o registro e as notas.', minHot:3}
  ]},
  {place:'Sodoma', ref:'Gn 19:1-16', bg:'sodoma', cue:'dota', flags:{lo:true}, hot:[{n:'zoar', x:110, y:250, label:'Zoar'}], beats:[
    {nar:'Os dois anjos chegaram a Sodoma à tarde, e Ló estava assentado à porta de Sodoma. Ló insistiu com eles, e eles entraram em sua casa.', kid:'Dois anjos chegaram a Sodoma à tarde, e Ló os levou para a sua casa.', ref:'Gn 19:1-3'},
    {game:'lacuna', w:'porta', ops:['janela', 'fonte']},
    {nar:'Antes que se deitassem, os homens da cidade, desde o moço até o velho, cercaram a casa e exigiram que os hóspedes saíssem para fazerem mal a eles.', kid:'À noite, os homens maus de Sodoma cercaram a casa de Ló e quiseram fazer mal aos visitantes.', ref:'Gn 19:4-5'},
    {nar:'Os visitantes puxaram Ló para dentro, fecharam a porta e feriram de cegueira os homens que estavam à porta.', ref:'Gn 19:10-11'},
    {who:'Os anjos', t:'Tira deste lugar os teus, porque nós vamos destruir este lugar; o clamor deles tem crescido diante do Senhor.', ref:'Gn 19:12-13'},
    {nar:'Ló avisou os seus genros, mas eles acharam que ele estava brincando.', ref:'Gn 19:14'},
    {game:'lacuna', w:'brincando', ops:['mentindo', 'sonhando']},
    {nar:'Ao amanhecer, os anjos apressaram Ló. Como ele se demorava, pegaram pela mão a ele, à sua mulher e às suas duas filhas, sendo o Senhor misericordioso para com ele, e o tiraram para fora da cidade.', kid:'De manhã, Ló demorou. Os anjos pegaram Ló e a família pela mão e os tiraram da cidade, porque o Senhor teve misericórdia dele.', ref:'Gn 19:15-16'},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Fogo do céu', ref:'Gn 19:17-29', bg:'sodoma', cue:'luto', flags:{fogo:true, lo:false}, hot:[{n:'sal', x:290, y:300, label:'A mulher de Ló'}, {n:'lembrou', x:120, y:250, label:'Deus se lembrou', tipo:'teo'}, {n:'moabe', x:200, y:210, label:'Depois de Sodoma'}], beats:[
    {who:'Os anjos', t:'Escapa-te por tua vida; não olhes para trás, nem pares em toda esta campina.', ref:'Gn 19:17'},
    {nar:'Então o Senhor fez chover enxofre e fogo, da parte do Senhor, desde os céus, sobre Sodoma e Gomorra, e destruiu aquelas cidades e toda a campina.', kid:'O Senhor fez cair fogo do céu sobre Sodoma e Gomorra.', ref:'Gn 19:24-25'},
    {nar:'E a mulher de Ló olhou para trás e ficou convertida numa estátua de sal.', ref:'Gn 19:26'},
    {game:'lacuna', w:'sal', ops:['pedra', 'cinza']},
    {nar:'Abraão levantou-se de madrugada e foi ao lugar onde tinha estado diante do Senhor. Olhou para Sodoma e Gomorra e viu subir da terra fumaça, como a fumaça de uma fornalha.', kid:'De manhã, Abraão olhou de longe e viu a fumaça subindo da campina.', ref:'Gn 19:27-28'},
    {nar:'Assim, quando Deus destruiu as cidades da campina, Deus se lembrou de Abraão e tirou Ló do meio da destruição.', ref:'Gn 19:29'},
    {game:'map', map:'canaa', at:'hebrom', to:'campina', route:['hebrom'], note:'clamor', prompt:'De onde estava, para qual região Abraão olhou e viu a fumaça?', tip:'É a planície do Jordão, onde Ló tinha armado as tendas.', ok:'Abraão olhou para a campina, onde ficavam Sodoma e Gomorra.', wrong:'Não é ali: o texto diz que ele olhou para Sodoma e Gomorra, na campina.', ref:'Gn 19:28'},
    {explore:'Toque nos pontos para ler o registro e a nota.', minHot:2},
    {game:'quem', ref:'Gn 18:3 – 19:17', ops:['Abraão','Sara','O Senhor','Os anjos'], done:'Abraão recebe e intercede, Sara ri, o Senhor promete e julga, e os anjos tiram Ló.', items:[
      {t:'Haveria coisa alguma difícil ao Senhor?', who:'O Senhor', ref:'Gn 18:14'},
      {t:'Não me ri.', who:'Sara', ref:'Gn 18:15'},
      {t:'Não faria justiça o Juiz de toda a terra?', who:'Abraão', ref:'Gn 18:25'},
      {t:'Escapa-te por tua vida; não olhes para trás.', who:'Os anjos', ref:'Gn 19:17'}]},
    {game:'versiculo', v:'Haveria coisa alguma difícil ao Senhor?', ref:'Gn 18:14'}
  ]},
  {place:'', ref:'', bg:'sodoma', cue:'tapete', flags:{fogo:true}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  hospitalidade:{tipo:'hist', t:'Receber os hóspedes', p:['Abraão corre, se inclina, lava os pés e serve o melhor que tem (Gn 18:2-8). Ló faz o mesmo em Sodoma (Gn 19:1-3).','Hebreus 13:2 lembra esta cena: não vos esqueçais da hospitalidade, porque por ela alguns, sem o saberem, hospedaram anjos.'], kid:'Abraão recebeu os visitantes com carinho e serviu o melhor que tinha (Hb 13:2).', src:'Gn 18:2-8; 19:1-3; Hb 13:2.'},
  'nada-dificil':{tipo:'teo', t:'Nada é difícil ao Senhor', p:['Sara riu porque, para ela, um filho na velhice era impossível (Gn 18:11-12). A resposta do Senhor é uma pergunta: Haveria coisa alguma difícil ao Senhor? (Gn 18:14).','Jeremias repete a mesma confissão (Jr 32:17,27), e o anjo diz a Maria, antes do nascimento de Jesus: para Deus nada é impossível (Lc 1:37).'], kid:'Para Deus, nada é impossível. O anjo disse isso também a Maria, antes de Jesus nascer (Lc 1:37).', src:'Gn 18:11-14; Jr 32:17,27; Lc 1:37.'},
  clamor:{tipo:'hist', t:'O pecado de Sodoma', p:['O Senhor diz que o clamor de Sodoma era grande e o seu pecado gravíssimo (Gn 18:20). A cidade já tinha sido descrita como má e grande pecadora (Gn 13:13), e o capítulo 19 mostra a violência dos seus homens (Gn 19:4-9).','Ezequiel acrescenta soberba, fartura, ociosidade e falta de ajuda ao pobre e ao necessitado (Ez 16:49-50), e Judas fala da sua imoralidade (Jd 7).'], kid:'Sodoma era cheia de maldade: orgulho, violência e falta de cuidado com os pobres.', src:'Gn 13:13; 18:20; 19:4-9; Ez 16:49-50; Jd 7.'},
  juiz:{tipo:'teo', t:'O Juiz de toda a terra', p:['Abraão apela para o caráter de Deus: Não faria justiça o Juiz de toda a terra? (Gn 18:25). Deus não destrói o justo com o ímpio, e o capítulo 19 mostra isso: Ló é tirado antes do fogo.','Pedro usa esta história como exemplo: Deus condenou Sodoma e livrou o justo Ló; assim sabe livrar os piedosos e guardar os injustos para o juízo (2Pe 2:6-9).'], kid:'Deus é o Juiz justo. Ele castiga o mal e livra os que são dele (2Pe 2:9).', src:'Gn 18:25; 19:15-16; 2Pe 2:6-9.'},
  intercessao:{tipo:'teo', t:'Abraão intercede', p:['Abraão fica diante do Senhor e pede pela cidade, seis vezes, com humildade: eu sou pó e cinza (Gn 18:27). O Senhor ouve cada pedido.','Tiago diz que a oração do justo pode muito (Tg 5:16). E o NT apresenta Cristo como aquele que vive sempre para interceder pelos que por ele se chegam a Deus (Hb 7:25).'], kid:'Abraão orou pelas pessoas da cidade. Jesus também ora por nós (Hb 7:25).', src:'Gn 18:22-33; Tg 5:16; Hb 7:25.'},
  zoar:{tipo:'hist', t:'Zoar', p:['Ló pediu para fugir para uma cidade pequena ali perto, e ela foi poupada; por isso se chamou Zoar, que quer dizer pequena (Gn 19:20-22). Zoar era a Bela de Gn 14:2.'], kid:'Ló fugiu para uma cidade pequena chamada Zoar.', src:'Gn 14:2; 19:20-23.'},
  sal:{tipo:'hist', t:'A mulher de Ló', p:['Os anjos tinham mandado não olhar para trás (Gn 19:17). A mulher de Ló olhou e virou uma estátua de sal (Gn 19:26).','Jesus usa essa cena como aviso para o dia em que ele voltar: Lembrai-vos da mulher de Ló (Lc 17:32).'], kid:'Jesus disse: lembrem-se da mulher de Ló. Não olhem para trás (Lc 17:32).', src:'Gn 19:17,26; Lc 17:28-33.'},
  lembrou:{tipo:'teo', t:'Deus se lembrou de Abraão', p:['O texto não diz que Ló foi salvo por ser bom. Diz que o Senhor foi misericordioso com ele (Gn 19:16) e que Deus se lembrou de Abraão (Gn 19:29).','Lembrar, na Bíblia, é agir por fidelidade à aliança, como quando Deus se lembrou de Noé (Gn 8:1) e da sua aliança com Abraão no Egito (Êx 2:24).'], kid:'Deus livrou Ló por misericórdia e por amor de Abraão.', src:'Gn 8:1; 19:16,29; Êx 2:24.'},
  moabe:{tipo:'hist', estudo:true, t:'Depois de Sodoma', p:['O capítulo termina com Ló e as filhas numa caverna, e com a origem dos moabitas e dos amonitas (Gn 19:30-38). O texto conta o fato sem aprovar; o jogo deixa esse trecho para a leitura dos adultos.','Séculos depois, Rute, uma moabita, entra na linhagem de Davi e de Cristo (Rt 4:13-17; Mt 1:5).'], src:'Gn 19:30-38; Rt 4:13-17; Mt 1:5.'}
 },
 endTitle:'O Juiz de toda a terra',
 endText:'Abraão recebe os visitantes e ouve a promessa: em um ano, Sara terá um filho. Depois intercede por Sodoma. A cidade é destruída, mas Deus se lembra de Abraão e tira Ló de lá.',
 events:[['Abraão recebe três visitantes em Manre','Gn 18:1-8'],['Sara ri ao ouvir que terá um filho','Gn 18:10-12'],['Abraão intercede por Sodoma até dez justos','Gn 18:23-32'],['Os anjos tiram Ló e a família da cidade','Gn 19:15-16'],['Fogo e enxofre caem sobre Sodoma e Gomorra','Gn 19:24'],['A mulher de Ló olha para trás','Gn 19:26']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Por ela alguns, sem o saberem, hospedaram anjos.','Hb 13:2'],['O Senhor sabe livrar da tentação os piedosos.','2Pe 2:9'],['Lembrai-vos da mulher de Ló.','Lc 17:32']]},
 promessa:{t:'Haveria coisa alguma difícil ao Senhor? Sara terá um filho', ref:'Gn 18:14'},
 versiculo:{v:'Haveria coisa alguma difícil ao Senhor?', ref:'Gn 18:14'},
 conversa:['Como Abraão recebeu os visitantes? (Gn 18:2-8)','Por que Sara riu, e o que o Senhor respondeu? (Gn 18:12-14)','Por quem Abraão orou, e como Deus mostrou misericórdia a Ló? (Gn 18:23-32; 19:16,29)'],
 read:'Leiam Gênesis 18 e 2 Pedro 2:6-9. Perguntem: o que esta história ensina sobre a justiça e a misericórdia de Deus?'});

/* ============ 10. Isaque nasce ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'isaque', num:10, title:'Isaque nasce', ref:'Gn 20–21',
 scenes:[
  {place:'O tempo determinado', ref:'Gn 21:1-7', bg:'manre', cue:'abraao', flags:{novos:true, velho:true}, hot:[{n:'gerar', x:290, y:250, label:'Antes: Gerar'}, {n:'cem-anos', x:120, y:300, label:'Cem anos'}], beats:[
    {nar:'O Senhor visitou Sara, como tinha dito, e fez a Sara como tinha prometido.', ref:'Gn 21:1'},
    {nar:'Sara concebeu e deu a Abraão um filho na sua velhice, no tempo determinado que Deus lhe tinha dito.', ref:'Gn 21:2'},
    {nar:'Abraão chamou o nome do filho que Sara lhe deu Isaque, e o circuncidou ao oitavo dia, como Deus lhe tinha ordenado.', kid:'Abraão deu ao menino o nome de Isaque, como Deus tinha mandado.', ref:'Gn 21:3-4'},
    {nar:'Abraão tinha cem anos quando lhe nasceu Isaque, seu filho.', ref:'Gn 21:5'},
    {who:'Sara', t:'Deus me fez rir; todo aquele que o ouvir se rirá comigo. Quem diria a Abraão que Sara daria de mamar a filhos? Pois lhe dei um filho na sua velhice!', kid:'Deus me fez rir de alegria! Quem diria que eu teria um filho velhinha assim?', ref:'Gn 21:6-7'},
    {game:'texto', q:'Quantos anos Abraão tinha quando Isaque nasceu?', ops:['Cem anos','Setenta e cinco anos','Oitenta e seis anos','Noventa anos'], ref:'Gn 21:5', tip:'É um número redondo.'},
    {explore:'Toque nos pontos para ler os registros.', minHot:2}
  ]},
  {place:'O dia do banquete', ref:'Gn 21:8-13', bg:'manre', cue:'luto', flags:{agar:true, novos:true, velho:true}, hot:[{n:'em-isaque', x:200, y:220, label:'Em Isaque', tipo:'teo'}], beats:[
    {nar:'O menino cresceu e foi desmamado, e Abraão fez um grande banquete no dia em que Isaque foi desmamado.', ref:'Gn 21:8'},
    {nar:'Sara viu que o filho de Agar, a egípcia, zombava.', ref:'Gn 21:9'},
    {who:'Sara', t:'Deita fora esta serva e o seu filho, porque o filho desta serva não herdará com Isaque, meu filho.', ref:'Gn 21:10'},
    {nar:'Essa palavra pareceu muito má aos olhos de Abraão, por causa do seu filho.', ref:'Gn 21:11'},
    {who:'Deus', t:'Não te pareça mal por causa do moço e da tua serva. Em tudo o que Sara te disser, ouve a sua voz; porque em Isaque será chamada a tua descendência. Mas também do filho desta serva farei uma nação, porque é da tua descendência.', kid:'Não fique triste. A promessa vai continuar por meio de Isaque. Mas eu também vou cuidar de Ismael.', ref:'Gn 21:12-13'},
    {game:'lacuna', w:'Isaque', ops:['Ismael', 'Eliézer']},
    {explore:'Toque no ponto para ler a nota.', minHot:1}
  ]},
  {place:'O deserto de Berseba', ref:'Gn 21:14-21', bg:'deserto', cue:'alianca', flags:{menino:true, poco:false}, hot:[{n:'ouviu', x:200, y:220, label:'Deus ouviu', tipo:'teo'}, {n:'para', x:290, y:300, label:'Parã'}], beats:[
    {nar:'De madrugada, Abraão tomou pão e um odre de água e os deu a Agar, pondo-os sobre o seu ombro; deu-lhe também o menino e a despediu. Ela andou errante pelo deserto de Berseba.', kid:'Abraão deu pão e água a Agar e a mandou embora com o menino. Ela se perdeu no deserto.', ref:'Gn 21:14'},
    {game:'objetos', prompt:'O que Abraão deu a Agar para a viagem? Marque só o que o texto cita.', ref:'Gn 21:14', done:'Pão e um odre de água.', items:[{t:'Pão', ok:true},{t:'Um odre de água', ok:true},{t:'Um camelo', ok:false},{t:'Moedas de prata', ok:false},{t:'Ovelhas', ok:false}]},
    {set:{menino:false}, nar:'Quando a água do odre acabou, ela pôs o menino debaixo de um arbusto e foi assentar-se longe, a um tiro de arco, porque dizia:', kid:'A água acabou. Agar deixou o menino debaixo de um arbusto e se sentou longe, dizendo:', ref:'Gn 21:15-16'},
    {who:'Agar', t:'Que eu não veja morrer o menino.', ref:'Gn 21:16'},
    {set:{ex:{agar:'chora'}}, nar:'E levantou a voz e chorou.', ref:'Gn 21:16'},
    {nar:'Deus ouviu a voz do menino, e o Anjo de Deus chamou Agar desde os céus:', ref:'Gn 21:17'},
    {who:'O Anjo de Deus', t:'Que tens, Agar? Não temas, porque Deus ouviu a voz do menino desde o lugar onde está. Levanta-te, ergue o menino e pega-lhe pela mão, porque dele farei uma grande nação.', kid:'Não tenha medo, Agar. Deus ouviu a voz do menino. Levante-se e pegue o menino pela mão.', ref:'Gn 21:17-18'},
    {game:'lacuna', w:'ouviu', ops:['viu', 'esqueceu']},
    {set:{ex:{}, menino:true, poco:true}, nar:'Deus abriu os olhos de Agar, e ela viu um poço de água. Encheu o odre e deu de beber ao menino.', ref:'Gn 21:19'},
    {game:'achar', x:250, y:418, r:44, prompt:'Deus abriu os olhos de Agar, e ela viu algo. Toque nele.', done:'Um poço de água: Deus abriu os olhos dela.', ref:'Gn 21:19'},
    {nar:'Deus era com o menino, que cresceu, habitou no deserto e foi flecheiro. Habitou no deserto de Parã, e sua mãe lhe tomou mulher da terra do Egito.', kid:'Deus estava com Ismael. Ele cresceu no deserto e virou um bom flecheiro.', ref:'Gn 21:20-21'},
    {explore:'Toque nos pontos para ler a nota e o registro.', minHot:2}
  ]},
  {place:'Berseba', ref:'Gn 21:22-34', bg:'neguebe', cue:'abraao', flags:{familia:false, gente:[{id:'abrao', nm:'Abraão', k:'old', r:'laA'}, {id:'abimeleque', nm:'Abimeleque', r:'laE', flip:true}]}, hot:[{n:'berseba', x:200, y:250, label:'Berseba'}], beats:[
    {nar:'Abimeleque, rei de Gerar, fez aliança com Abraão em Berseba, junto a um poço que os servos de Abraão tinham cavado.', kid:'O rei Abimeleque fez um acordo com Abraão perto de um poço em Berseba.', ref:'Gn 21:22-32'},
    {game:'lacuna', w:'Berseba', ops:['Sodoma', 'Harã']},
    {nar:'Abraão plantou um bosque em Berseba e invocou ali o nome do Senhor, Deus eterno. E peregrinou muitos dias na terra dos filisteus.', kid:'Abraão plantou árvores em Berseba e orou ao Senhor, o Deus eterno.', ref:'Gn 21:33-34'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ref:'Gn 21:6-17', ops:['Sara','Deus','Agar','O Anjo de Deus'], done:'Sara se alegra e depois pede; Deus confirma Isaque; Agar chora; e o Anjo de Deus consola.', items:[
      {t:'Deus me fez rir.', who:'Sara', ref:'Gn 21:6'},
      {t:'Em Isaque será chamada a tua descendência.', who:'Deus', ref:'Gn 21:12'},
      {t:'Que eu não veja morrer o menino.', who:'Agar', ref:'Gn 21:16'},
      {t:'Não temas, porque Deus ouviu a voz do menino.', who:'O Anjo de Deus', ref:'Gn 21:17'}]},
    {game:'versiculo', v:'Mas nós, irmãos, somos filhos da promessa, como Isaque', ref:'Gl 4:28'}
  ]},
  {place:'', ref:'', bg:'neguebe', cue:'tapete', flags:{familia:false, gente:[{id:'abrao', nm:'Abraão', k:'old', r:'laA'}]}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  gerar:{tipo:'hist', t:'Antes: Abraão em Gerar', p:['Gênesis 20 conta que, em Gerar, Abraão repetiu o que tinha feito no Egito: disse que Sara era sua irmã, e o rei Abimeleque a tomou. Deus apareceu ao rei em sonho e o impediu de tocar nela (Gn 20:2-7).','De novo, quem guarda Sara, mãe do filho prometido, é Deus, logo antes do nascimento de Isaque.'], kid:'Pouco antes de Isaque nascer, Abraão errou de novo, e Deus protegeu Sara mais uma vez (Gn 20).', src:'Gn 20:1-18; 12:10-20.'},
  'cem-anos':{tipo:'hist', t:'Cem anos', p:['Abraão tinha cem anos, e Sara, noventa (Gn 17:17; 21:5). Paulo diz que Abraão não duvidou, embora o seu corpo já estivesse amortecido e Sara fosse estéril (Rm 4:19-21).','Hebreus diz que, pela fé, a própria Sara recebeu força para conceber, porque teve por fiel aquele que lho tinha prometido (Hb 11:11).'], kid:'Abraão tinha cem anos e Sara noventa. Só Deus poderia fazer isso.', src:'Gn 17:17; 21:5; Rm 4:19-21; Hb 11:11-12.'},
  'em-isaque':{tipo:'teo', t:'Em Isaque será chamada a tua descendência', p:['Deus confirma que a linha da promessa segue por Isaque (Gn 21:12). Paulo cita esse versículo para mostrar que os filhos da promessa são contados como descendência, e não todos os filhos da carne (Rm 9:7-8).','Hebreus volta ao mesmo versículo para mostrar o tamanho da prova do capítulo seguinte: Deus pede justamente Isaque (Hb 11:17-18).'], kid:'A promessa de Deus continua pela família de Isaque, até chegar a Jesus.', src:'Gn 21:12; Rm 9:7-8; Hb 11:17-18.'},
  ouviu:{tipo:'teo', t:'Deus ouviu a voz do menino', p:['O nome Ismael quer dizer Deus ouve (Gn 16:11), e aqui o texto repete: Deus ouviu a voz do menino (Gn 21:17). Mesmo fora da linha da promessa, Ismael não é esquecido: Deus era com ele (Gn 21:20).','O Senhor que viu Agar na primeira fuga (Gn 16:13) agora abre os olhos dela para ver a água.'], kid:'Deus ouviu o menino chorando no deserto, e cuidou dele.', src:'Gn 16:11,13; 21:17-20.'},
  para:{tipo:'hist', t:'O deserto de Parã', p:['Parã é o grande deserto ao sul de Canaã, entre o Neguebe e o Sinai. Séculos depois, Israel acampou ali, e de lá Moisés enviou os espias a Canaã (Nm 10:12; 13:3).'], kid:'Ismael foi morar no deserto de Parã, ao sul de Canaã.', src:'Gn 21:21; Nm 10:12; 13:3.'},
  berseba:{tipo:'hist', t:'Berseba', p:['Berseba ficava no sul de Canaã, no Neguebe. O texto liga o nome ao poço e ao juramento entre Abraão e Abimeleque (Gn 21:31). Isaque e Jacó também viveram ali (Gn 26:23-33; 46:1).','Mais tarde, a terra de Israel será descrita de Dã até Berseba, do norte ao sul (Jz 20:1).'], kid:'Berseba era o lugar de um poço no sul de Canaã.', src:'Gn 21:31-33; 26:23-33; 46:1; Jz 20:1.'}
 },
 endTitle:'Deus me fez rir',
 endText:'No tempo determinado, Deus cumpriu a promessa: Isaque nasceu, quando Abraão tinha cem anos. Em Isaque seguiria a descendência prometida. E, no deserto, Deus também ouviu a voz de Ismael.',
 events:[['O Senhor visita Sara, como tinha dito','Gn 21:1'],['Nasce Isaque; Abraão tem cem anos','Gn 21:2-5'],['Sara diz: Deus me fez rir','Gn 21:6'],['Abraão despede Agar e Ismael','Gn 21:14'],['Deus ouve o menino e mostra um poço a Agar','Gn 21:17-19'],['Abraão invoca o Senhor em Berseba','Gn 21:33']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé, também a própria Sara recebeu força para conceber.','Hb 11:11'],['Nós, irmãos, somos filhos da promessa, como Isaque.','Gl 4:28']]},
 promessa:{t:'Em Isaque será chamada a tua descendência', ref:'Gn 21:12'},
 versiculo:{v:'Mas nós, irmãos, somos filhos da promessa, como Isaque', ref:'Gl 4:28'},
 conversa:['O que Sara disse quando Isaque nasceu? (Gn 21:6)','Por que Deus disse a Abraão que a descendência seria chamada em Isaque? (Gn 21:12)','Como Deus cuidou de Agar e Ismael no deserto? (Gn 21:17-19)'],
 read:'Leiam Gênesis 21:1-21 e Romanos 4:18-21. Perguntem: o que significa crer em Deus quando a promessa parece impossível?'});

/* ============ 11. O monte Moriá ============ */
CAPS.push({era:'patriarcas', eraName:'Os patriarcas', id:'moria', num:11, title:'O monte Moriá', ref:'Gn 22',
 scenes:[
  {place:'Berseba, de madrugada', ref:'Gn 22:1-5', bg:'neguebe', cue:'alianca', flags:{familia:false, gente:[{id:'moco1', nm:'Um moço', r:'laB', s:.9}, {id:'abrao', nm:'Abraão', k:'old', r:'laA'}, {id:'isaque', nm:'Isaque', r:'laD', b:false, s:.82}, {id:'moco2', nm:'Um moço', r:'laC', s:.9}]}, hot:[{n:'terceiro-dia', x:290, y:250, label:'Ao terceiro dia'}], beats:[
    {nar:'Depois destas coisas, Deus provou a Abraão e lhe disse: Abraão! E ele respondeu: Eis-me aqui.', ref:'Gn 22:1'},
    {who:'Deus', t:'Toma agora o teu filho, o teu único filho, Isaque, a quem amas, e vai-te à terra de Moriá, e oferece-o ali em holocausto sobre um dos montes que eu te disser.', kid:'Pegue o seu filho, o seu único filho, Isaque, que você ama, e vá ao monte Moriá oferecê-lo a mim.', ref:'Gn 22:2'},
    {nar:'Abraão levantou-se de madrugada, preparou o jumento, tomou dois dos seus moços e Isaque, seu filho; rachou lenha para o holocausto e partiu para o lugar que Deus lhe tinha dito.', kid:'Abraão obedeceu logo cedo: preparou a lenha e partiu com Isaque e dois servos.', ref:'Gn 22:3'},
    {nar:'Ao terceiro dia, Abraão levantou os olhos e viu o lugar de longe.', ref:'Gn 22:4'},
    {who:'Abraão', t:'Ficai-vos aqui com o jumento, e eu e o moço iremos até ali; e, havendo adorado, voltaremos a vós.', kid:'Fiquem aqui. Eu e o menino vamos adorar e depois voltamos.', ref:'Gn 22:5'},
    {game:'lacuna', w:'voltaremos', ops:['voltarei', 'ficaremos']},
    {explore:'Toque no ponto para ler o registro.', minHot:1}
  ]},
  {place:'Subindo o monte', ref:'Gn 22:6-8', bg:'moria', cue:'alianca', flags:{lenha:false, lenhaIsaque:true}, hot:[{n:'cordeiro', x:200, y:220, label:'O cordeiro', tipo:'teo'}], beats:[
    {nar:'Abraão tomou a lenha do holocausto e a pôs sobre Isaque, seu filho; e tomou na mão o fogo e o cutelo. E foram ambos juntos.', kid:'Isaque carregou a lenha, e Abraão levou o fogo e a faca. Os dois subiram juntos.', ref:'Gn 22:6'},
    {game:'objetos', prompt:'O que eles levaram monte acima? Marque só o que o texto cita.', ref:'Gn 22:6-7', done:'A lenha, o fogo e o cutelo. O cordeiro não estava com eles.', items:[{t:'A lenha', ok:true},{t:'O fogo', ok:true},{t:'O cutelo', ok:true},{t:'Um cordeiro', ok:false},{t:'Um odre de água', ok:false}]},
    {who:'Isaque', t:'Meu pai!', ref:'Gn 22:7'},
    {who:'Abraão', t:'Eis-me aqui, meu filho.', ref:'Gn 22:7'},
    {who:'Isaque', t:'Eis aqui o fogo e a lenha, mas onde está o cordeiro para o holocausto?', ref:'Gn 22:7'},
    {who:'Abraão', t:'“Deus proverá para si o cordeiro para o holocausto, meu filho.” (ARC)', ref:'Gn 22:8'},
    {nar:'E foram ambos juntos.', ref:'Gn 22:8'},
    {explore:'Toque no ponto para ler a nota.', minHot:1}
  ]},
  {place:'O monte que Deus disse', ref:'Gn 22:9-14', bg:'moria', cue:'luto', flags:{altar:true, lenha:true}, hot:[{n:'unico', x:110, y:250, label:'O único filho', tipo:'teo'}, {n:'ressurreicao', x:290, y:250, label:'Ressurreição', tipo:'teo'}, {n:'jeova-jire', x:200, y:300, label:'O Senhor proverá'}], beats:[
    {nar:'Chegaram ao lugar que Deus lhe tinha dito. Abraão edificou ali um altar, pôs em ordem a lenha, amarrou Isaque, seu filho, e o deitou sobre o altar, em cima da lenha.', kid:'No monte, Abraão fez o altar, arrumou a lenha e deitou Isaque sobre ela.', ref:'Gn 22:9'},
    {nar:'E Abraão estendeu a mão e tomou o cutelo.', ref:'Gn 22:10'},
    {nar:'Mas o Anjo do Senhor lhe bradou desde os céus: Abraão, Abraão! E ele disse: Eis-me aqui.', ref:'Gn 22:11'},
    {who:'O Anjo do Senhor', t:'Não estendas a tua mão sobre o moço e não lhe faças nada; porque agora sei que temes a Deus, pois não me negaste o teu filho, o teu único.', kid:'Pare! Não faça nada ao menino. Agora sei que você teme a Deus.', ref:'Gn 22:12'},
    {set:{carneiro:true}, nar:'Abraão levantou os olhos e viu atrás de si um carneiro preso pelos chifres num mato.', ref:'Gn 22:13'},
    {game:'achar', x:320, y:410, r:46, prompt:'Abraão levantou os olhos e viu algo preso no mato. Toque nele.', done:'Um carneiro, preso pelos chifres num mato.', ref:'Gn 22:13'},
    {nar:'Abraão foi, tomou o carneiro e o ofereceu em holocausto, em lugar de seu filho.', ref:'Gn 22:13'},
    {nar:'E Abraão chamou o nome daquele lugar: O Senhor proverá. Por isso se diz até hoje: No monte do Senhor se proverá.', kid:'Abraão chamou aquele lugar de O Senhor proverá.', ref:'Gn 22:14'},
    {game:'texto', q:'O que Abraão ofereceu em lugar de seu filho?', ops:['Um carneiro preso pelos chifres','Um cordeiro que Isaque trouxe','Um bezerro tenro','Uma rola e um pombinho'], ref:'Gn 22:13', tip:'Estava preso num mato, atrás de Abraão.'},
    {explore:'Toque nos pontos para ler as notas e o registro.', minHot:3}
  ]},
  {place:'O juramento', ref:'Gn 22:15-19', bg:'moria', cue:'abraao', flags:{altar:true}, hot:[{n:'moria-lugar', x:200, y:250, label:'Moriá'}], beats:[
    {nar:'O Anjo do Senhor bradou a Abraão pela segunda vez desde os céus:', ref:'Gn 22:15'},
    {who:'O Anjo do Senhor', t:'Por mim mesmo jurei, diz o Senhor: porque fizeste isto e não me negaste o teu filho, o teu único, deveras te abençoarei e multiplicarei a tua descendência como as estrelas dos céus e como a areia da praia do mar.', kid:'Jurei por mim mesmo: vou abençoar você e dar a você tantos descendentes como as estrelas do céu.', ref:'Gn 22:16-17'},
    {game:'lacuna', w:'estrelas', ops:['montes', 'rios']},
    {who:'O Anjo do Senhor', t:'E em tua descendência serão benditas todas as nações da terra, porquanto obedeceste à minha voz.', ref:'Gn 22:18'},
    {nar:'Então Abraão voltou aos seus moços, e foram juntos a Berseba; e Abraão habitou em Berseba.', ref:'Gn 22:19'},
    {game:'map', map:'canaa', at:'neguebe', to:'jerusalem', route:['neguebe'], note:'moria-lugar', prompt:'Segundo 2 Crônicas 3:1, o monte Moriá fica em qual cidade?', tip:'É a cidade de Melquisedeque, nos montes de Judá.', ok:'Salomão edificou o templo em Jerusalém, no monte Moriá.', wrong:'Não é ali: 2 Crônicas 3:1 diz que Moriá fica em Jerusalém.', ref:'2Cr 3:1'},
    {explore:'Toque no ponto para ler o registro.', minHot:1},
    {game:'quem', ref:'Gn 22:2-12', ops:['Deus','Abraão','Isaque','O Anjo do Senhor'], done:'Deus pede, Isaque pergunta, Abraão confia, e o Anjo do Senhor detém a mão.', items:[
      {t:'Toma agora o teu filho, o teu único filho, Isaque.', who:'Deus', ref:'Gn 22:2'},
      {t:'Onde está o cordeiro para o holocausto?', who:'Isaque', ref:'Gn 22:7'},
      {t:'Deus proverá para si o cordeiro.', who:'Abraão', ref:'Gn 22:8'},
      {t:'Não estendas a tua mão sobre o moço.', who:'O Anjo do Senhor', ref:'Gn 22:12'}]},
    {game:'versiculo', v:'Deus proverá para si o cordeiro para o holocausto, meu filho', ref:'Gn 22:8'}
  ]},
  {place:'', ref:'', bg:'moria', cue:'tapete', flags:{altar:true}, hot:[], beats:[{end:true}]}
 ],
 notes:{
  'terceiro-dia':{tipo:'hist', t:'Três dias de caminho', p:['De Berseba até o lugar havia três dias de viagem (Gn 22:4). Abraão teve tempo de pensar a cada passo, e mesmo assim continuou.','O texto não conta o que ele sentia. Conta o que ele fez: levantou-se de madrugada e foi (Gn 22:3).'], kid:'A viagem durou três dias, e Abraão continuou obedecendo.', src:'Gn 22:3-4.'},
  cordeiro:{tipo:'teo', t:'Deus proverá o cordeiro', p:['Isaque pergunta pelo cordeiro, e Abraão responde: Deus proverá para si o cordeiro (Gn 22:8). Naquele dia, Deus proveu um carneiro em lugar de Isaque (Gn 22:13).','Séculos depois, João Batista aponta para Jesus e diz: Eis o Cordeiro de Deus, que tira o pecado do mundo (Jo 1:29). Pedro diz que fomos resgatados pelo precioso sangue de Cristo, como de um cordeiro imaculado (1Pe 1:19).'], kid:'Deus deu um carneiro no lugar de Isaque. Depois, Deus deu Jesus, o Cordeiro de Deus, no nosso lugar (Jo 1:29).', src:'Gn 22:7-8,13; Jo 1:29; 1Pe 1:18-19.'},
  unico:{tipo:'teo', t:'O teu filho, o teu único', p:['O texto repete três vezes: o teu filho, o teu único (Gn 22:2,12,16). Isaque era o filho da promessa (Gn 21:12).','Paulo usa palavras que lembram esta cena ao falar do Pai: Aquele que nem mesmo a seu próprio Filho poupou, antes o entregou por todos nós (Rm 8:32). E João: Deus amou o mundo de tal maneira que deu o seu Filho unigênito (Jo 3:16). Abraão foi poupado de entregar o filho; Deus não poupou o seu.'], kid:'Abraão não precisou entregar Isaque. Mas Deus entregou o seu próprio Filho, Jesus, por nós (Rm 8:32).', src:'Gn 22:2,12,16; Jo 3:16; Rm 8:32.'},
  ressurreicao:{tipo:'teo', t:'Poderoso para ressuscitar', p:['Hebreus explica a fé de Abraão nesta prova: ele considerou que Deus era poderoso para até dentre os mortos ressuscitar Isaque; e daí, em figura, também o recobrou (Hb 11:17-19).','Por isso Abraão podia dizer aos moços: voltaremos a vós (Gn 22:5). Tiago usa a mesma cena para mostrar que a fé de Abraão se viu em obras (Tg 2:21-23).'], kid:'Abraão confiou que Deus podia até trazer Isaque de volta à vida (Hb 11:19).', src:'Gn 22:5; Hb 11:17-19; Tg 2:21-23.'},
  'jeova-jire':{tipo:'hist', t:'O Senhor proverá', p:['Abraão deu ao lugar um nome: O Senhor proverá (Gn 22:14), em hebraico, Javé-Jiré. E o texto acrescenta um ditado que ainda se repetia quando Gênesis foi escrito: No monte do Senhor se proverá.'], kid:'Abraão chamou o lugar de O Senhor proverá.', src:'Gn 22:14.'},
  'moria-lugar':{tipo:'hist', t:'O monte Moriá', p:['A Escritura só cita Moriá mais uma vez: Salomão começou a edificar a casa do Senhor em Jerusalém, no monte Moriá (2Cr 3:1).','O lugar onde Deus proveu o carneiro em lugar de Isaque é o lugar onde, por séculos, Israel ofereceria os sacrifícios do templo.'], kid:'No monte Moriá, mais tarde, foi construído o templo de Jerusalém (2Cr 3:1).', src:'Gn 22:2; 2Cr 3:1.'}
 },
 endTitle:'Deus proverá',
 endText:'Deus pediu a Abraão o filho da promessa, e Abraão obedeceu, crendo que Deus proveria. No monte, Deus proveu um carneiro em lugar de Isaque e jurou por si mesmo: na descendência de Abraão seriam benditas todas as nações.',
 events:[['Deus prova Abraão e pede Isaque','Gn 22:1-2'],['Abraão parte de madrugada','Gn 22:3'],['Isaque pergunta: onde está o cordeiro?','Gn 22:7'],['O Anjo do Senhor detém a mão de Abraão','Gn 22:11-12'],['Um carneiro é oferecido em lugar de Isaque','Gn 22:13'],['Deus jura abençoar todas as nações na descendência de Abraão','Gn 22:16-18']],
 nt:{t:'O que o Novo Testamento diz sobre este ponto', p:[['Pela fé, Abraão ofereceu Isaque, considerando que Deus era poderoso para ressuscitá-lo.','Hb 11:17-19'],['Aquele que nem mesmo a seu próprio Filho poupou, antes o entregou por todos nós.','Rm 8:32'],['Eis o Cordeiro de Deus, que tira o pecado do mundo.','Jo 1:29']]},
 promessa:{t:'Deus proverá o cordeiro; e na tua descendência serão benditas todas as nações', ref:'Gn 22:8,18'},
 versiculo:{v:'Deus proverá para si o cordeiro para o holocausto, meu filho', ref:'Gn 22:8'},
 conversa:['O que Isaque perguntou, e o que Abraão respondeu? (Gn 22:7-8)','O que foi oferecido em lugar de Isaque? (Gn 22:13)','Quem é o Cordeiro que Deus proveu para nós? (Jo 1:29; Rm 8:32)'],
 read:'Leiam Gênesis 22:1-19 e João 1:29. Perguntem: o que o carneiro no lugar de Isaque nos ensina sobre Jesus?'});
