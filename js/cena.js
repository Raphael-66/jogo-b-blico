/* CENA — monta a gravura de cada cena do estudo a partir do próprio texto.
   O cenário (ARTE.BG) continua o mesmo; aqui entram a variação e o vínculo com a passagem:
   - objetos: o que a cena cita (pão, rolo, lâmpada, espada...), no máximo dois; cântico vira harpa e julgar vira balança;
   - gesto: quem fala na cena gesticula; ergue as mãos só quando o texto fala de oração ou clamor;
   - luz: a noite só aparece quando o texto diz que era noite; manhã e tarde são só cor do céu;
   - quadro: lado do cenário, posição das pessoas e distância mudam de uma cena para outra.
   Deus nunca é desenhado (docs/diretrizes.md): a fala do Senhor não ganha figura nem gesto. */
const CENA = (() => {
  const g = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})">${d}</g>`;
  const som = (k, d) => `<g class="som" data-som="${k}">${d}</g>`;
  const sombra = r => `<ellipse cx="0" cy="1" rx="${r}" ry="4" fill="#0002"/>`;
  /* cada objeto é desenhado com a base em (0,0) e cerca de 50 de largura */
  const OBJ = {
    rolo: () => sombra(26) + `<rect x="-17" y="-32" width="34" height="28" fill="#F1E3BF" stroke="#a8865a" stroke-width="1.5"/><path d="M-11 -26h22M-11 -21h22M-11 -16h16M-11 -11h20" stroke="#7a5a3a" stroke-width="1.6"/><rect x="-24" y="-37" width="8" height="38" rx="4" fill="#E2CB98" stroke="#8a6a42" stroke-width="1.5"/><rect x="16" y="-37" width="8" height="38" rx="4" fill="#E2CB98" stroke="#8a6a42" stroke-width="1.5"/>`,
    tabuas: () => sombra(26) + [-13, 13].map(x => `<path d="M${x-12} 0V-28Q${x} -44 ${x+12} -28V0Z" fill="#a59a88" stroke="#6d6356" stroke-width="2"/><path d="M${x-6} -26h12M${x-6} -20h12M${x-6} -14h12M${x-6} -8h9" stroke="#5f564a" stroke-width="1.8"/>`).join(''),
    pao: () => sombra(28) + `<path d="M-28 -8Q0 8 28 -8L22 0Q0 8 -22 0Z" fill="#9a6a3a"/>` + [[-12,-10],[12,-10],[0,-18]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="#D9A860" stroke="#9a6a2e" stroke-width="1.5"/><path d="M${x-6} ${y-2}l4 -3M${x+1} ${y-2}l4 -3" stroke="#9a6a2e" stroke-width="1.4"/>`).join(''),
    azeite: () => sombra(16) + som('barro', `<path d="M-14 0Q-20 -20 -7 -30V-38H7V-30Q20 -20 14 0Z" fill="#B8743E" stroke="#7a4a24" stroke-width="2"/><path d="M-15 -14Q0 -8 15 -14" stroke="#E3C38A" stroke-width="2.5" fill="none"/><path d="M8 -36q12 4 6 15" stroke="#7a4a24" stroke-width="3" fill="none"/>`),
    vinha: () => sombra(20) + `<path d="M0 0Q-4 -26 2 -46" stroke="#6b4a2a" stroke-width="5" fill="none"/><path d="M-26 -46Q0 -58 28 -44" stroke="#6b4a2a" stroke-width="4" fill="none"/>` + [[-20,-44],[16,-44]].map(([x,y]) => [[0,0],[7,0],[14,0],[3,7],[10,7],[7,14]].map(([a,b]) => `<circle cx="${x+a-7}" cy="${y+b+6}" r="4.4" fill="#6A3560"/>`).join('')).join('') + [[-8,-54],[24,-50],[-28,-50]].map(([x,y]) => `<path d="M${x} ${y}q-9 -9 0 -14q9 5 0 14z" fill="#6f8a3e"/>`).join(''),
    trigo: () => sombra(18) + [-12,-7,-2,3,8,13].map((x, i) => `<path d="M${x*.4} -2Q${x*.6} -22 ${x*1.3} -${40 + (i%3)*4}" stroke="#C79A3E" stroke-width="2.4" fill="none"/><ellipse cx="${x*1.35}" cy="-${44 + (i%3)*4}" rx="3.4" ry="8" fill="#DDB24E" transform="rotate(${x} ${x*1.35} -44)"/>`).join('') + `<path d="M-8 -18Q0 -13 8 -18" stroke="#8a5a2e" stroke-width="4" fill="none"/>`,
    espada: () => sombra(24) + som('metal', `<g transform="rotate(58 0 -8)"><path d="M-3 -42L0 -50L3 -42V2H-3Z" fill="#C9CDD2" stroke="#7d848c" stroke-width="1.2"/><rect x="-10" y="0" width="20" height="4" rx="2" fill="#B8862A"/><rect x="-2.5" y="4" width="5" height="12" fill="#6b4a2a"/><circle cy="18" r="3.6" fill="#B8862A"/></g>`),
    harpa: () => sombra(18) + `<path d="M-14 -2Q-24 -34 -10 -48Q6 -40 18 -46Q22 -20 12 -2Z" fill="none" stroke="#8a5a2e" stroke-width="5" stroke-linejoin="round"/>` + [-8,-2,4,10].map(x => `<path d="M${x} -4L${x-1} -42" stroke="#E9D7AE" stroke-width="1.4"/>`).join(''),
    trombeta: () => sombra(26) + `<path d="M-30 -4Q-26 -20 -8 -22Q12 -24 22 -40Q28 -48 34 -44Q30 -32 22 -22Q8 -6 -24 2Z" fill="#E6D2A2" stroke="#8a6a42" stroke-width="2"/>`,
    fogo: () => sombra(22) + `<path d="M-20 -2L18 -8M-18 -8L20 -2" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/><g class="chama"><path d="M-14 -8Q-18 -26 -4 -34Q-4 -46 4 -52Q4 -40 12 -30Q18 -18 12 -8Z" fill="#E0812A"/><path d="M-7 -8Q-8 -20 1 -28Q8 -20 6 -8Z" fill="#F4C64A"/></g>`,
    agua: () => sombra(26) + som('agua', `<path d="M-24 0V-20H24V0Q0 8 -24 0Z" fill="#9c8a70" stroke="#6d6356" stroke-width="2"/><path d="M-24 -10H24M-10 -20V-10M10 -20V-10M0 -10V3" stroke="#6d6356" stroke-width="1.5"/><ellipse cx="0" cy="-20" rx="24" ry="7" fill="#6F9DB0" stroke="#6d6356" stroke-width="3"/><path d="M-11 -20q6 -3 12 0" stroke="#CFE6EF" stroke-width="2" fill="none"/>`),
    ouro: () => sombra(26) + som('metal', `<rect x="-22" y="-20" width="44" height="20" rx="2" fill="#7a4a24" stroke="#D4A93A" stroke-width="2"/><path d="M-22 -11H22" stroke="#D4A93A" stroke-width="2"/>` + [-15,-5,5,15].map((x, i) => `<circle cx="${x}" cy="${-23 - (i%2)*3}" r="6" fill="${i%2 ? '#D6DADF' : '#E9C25A'}" stroke="#8a6a1e" stroke-width="1"/>`).join('')),
    coroa: () => sombra(20) + `<rect x="-18" y="-12" width="36" height="12" rx="4" fill="#9E3324"/><path d="M-16 -12L-19 -36L-8 -24L0 -40L8 -24L19 -36L16 -12Z" fill="#E0B040" stroke="#8a6a1e" stroke-width="1.8" stroke-linejoin="round"/>` + [[-19,-37],[0,-41],[19,-37]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#9E3324"/>`).join(''),
    ovelha: () => ARTE.bichos.sheep(-14, 0, 1.15) + ARTE.bichos.sheep(20, 6, .85),
    pomba: () => som('pomba', `<path d="M-22 -30Q-6 -40 6 -30Q14 -38 20 -32L26 -30L19 -27Q12 -14 -6 -18Z" fill="#F8F4EA" stroke="#a89a80" stroke-width="1.4"/><path d="M-4 -30Q-8 -50 -22 -52Q-18 -38 -10 -28Z" fill="#fff" stroke="#a89a80" stroke-width="1.4"/><circle cx="18" cy="-32" r="1.4" fill="#2a1d16"/>`),
    jumento: () => ARTE.bichos.donkey(0, 2, .95), camelo: () => ARTE.bichos.camel(0, 2, .85), bode: () => ARTE.bichos.bode(0, -4, 1.4),
    lampada: () => sombra(14) + `<path d="M0 0V-26M-10 0H10" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><path d="M-18 -30Q-16 -20 0 -20Q16 -20 22 -32Q10 -30 0 -31Z" fill="#B8743E" stroke="#7a4a24" stroke-width="1.6"/><circle cx="22" cy="-42" r="17" fill="#FFE7A8" opacity=".4"/><path class="chama" d="M18 -33Q16 -42 22 -50Q28 -42 26 -33Z" fill="#F4B13A"/>`,
    balanca: () => sombra(18) + som('metal', `<path d="M0 0V-46M-12 0H12M-24 -42H24" stroke="#9a7434" stroke-width="4" stroke-linecap="round"/><path d="M-24 -42L-32 -22M-24 -42L-16 -22M24 -42L16 -22M24 -42L32 -22" stroke="#7a5a2a" stroke-width="1.4"/><path d="M-34 -22H-14Q-24 -10 -34 -22ZM14 -22H34Q24 -10 14 -22Z" fill="#D4A93A" stroke="#7a5a2a" stroke-width="1.4"/>`),
    pedra: () => som('pedra', `<path d="M-30 2Q-32 -16 -16 -20Q-10 -34 8 -30Q26 -28 30 2Z" fill="#9a8d7a" stroke="#6d6356" stroke-width="2"/><path d="M-16 -20Q-4 -14 -2 2M8 -30Q14 -18 10 -8" stroke="#7d7262" stroke-width="2" fill="none"/>`),
    figueira: () => sombra(22) + `<path d="M0 0Q-4 -20 0 -34M0 -20L-14 -34M0 -24L14 -38" stroke="#6b4a2a" stroke-width="6" fill="none" stroke-linecap="round"/>` + [[-18,-44,16],[14,-48,18],[-2,-58,17]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f7d38"/>`).join('') + [[-20,-38],[10,-42],[-4,-52],[20,-54]].map(([x,y]) => `<path d="M${x} ${y-5}q-6 5 0 11q6 -6 0 -11z" fill="#6A3560"/>`).join(''),
    vaso: () => sombra(18) + som('barro', `<path d="M-10 0Q-26 -16 -12 -34L-15 -40H15L12 -34Q26 -16 10 0Z" fill="#C0804A" stroke="#7a4a24" stroke-width="2"/><path d="M-19 -20l5 -4l5 4l5 -4l5 4l5 -4l5 4l5 -4l3 3" stroke="#6b3a1c" stroke-width="2" fill="none"/>`),
    arvore: () => ARTE.bichos.oak(0, 2, .62), cavalo: () => som('madeira', `<path d="M-30 -10Q-34 -34 -6 -34H14L20 -10Z" fill="#8A3B20" stroke="#5a2a16" stroke-width="2"/><path d="M-26 -28H16" stroke="#D4A93A" stroke-width="3"/><path d="M18 -14L44 -20" stroke="#6b4a2a" stroke-width="4"/><circle cx="-6" cy="-10" r="13" fill="none" stroke="#5a3a22" stroke-width="4"/><path d="M-6 -23V3M-19 -10H7M-15 -19L3 -1M3 -19L-15 -1" stroke="#5a3a22" stroke-width="2"/>`),
    arco: () => sombra(16) + `<path d="M-10 0Q26 -24 -10 -50" stroke="#7a4a24" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-10 0L-10 -50" stroke="#E9D7AE" stroke-width="1.6"/><path d="M-24 -25H20M20 -25l-7 -4M20 -25l-7 4" stroke="#5a4030" stroke-width="2.6" fill="none"/>`,
    leao: () => sombra(30) + `<ellipse cx="-6" cy="-20" rx="26" ry="13" fill="#C58B3C"/><path d="M-24 -14V0M-12 -10V0M6 -10V0M14 -12V0" stroke="#A8702A" stroke-width="6" stroke-linecap="round"/><path d="M-30 -24Q-44 -30 -40 -44" stroke="#C58B3C" stroke-width="3.5" fill="none"/><circle cx="-40" cy="-45" r="4" fill="#7a4a1e"/><circle cx="20" cy="-32" r="17" fill="#8a5420"/><circle cx="22" cy="-31" r="10.5" fill="#D39A48"/><circle cx="19" cy="-34" r="1.5" fill="#2a1d16"/><circle cx="27" cy="-34" r="1.5" fill="#2a1d16"/><path d="M21 -29h5l-2.500 3z" fill="#2a1d16"/>`
  };
  /* palavras do texto que pedem cada objeto; a ordem é a preferência (do mais específico ao mais comum) */
  const PEDE = [['pomba', /\bpombas?\b/], ['leao', /\ble(ao|oes|aozinho)\b/], ['camelo', /\bcamelos?\b/], ['jumento', /\bjument/], ['figueira', /\bfigueiras?\b|\bfigos?\b/], ['arco', /\bflechas?\b|\bsetas?\b/], ['bode', /\bbodes?\b|\bcabritos?\b/], ['vaso', /\bvasos?\b|\bbarro\b|\boleiro\b|\bcantaros?\b/], ['trombeta', /\btrombetas?\b|\bbuzinas?\b/], ['trigo', /\btrigo\b|\bceif|\bcolheita|\bespigas?\b|\bcevada\b|\bsemea/], ['espada', /\bespadas?\b/], ['cavalo', /\bcarros?\b/], ['harpa', /\bharpas?\b|\bsalterio|\bcant(ai|arei|ou|aram|ico)\b|\bcanticos?\b/], ['balanca', /\bbalancas?\b|\bjulgara?\b|\bjuiz\b/], ['lampada', /\blampadas?\b|\bcandeias?\b|\bcandelabro|\bcastical/], ['azeite', /\bazeite\b|\bungi/], ['vinha', /\bvinhas?\b|\bvinho\b|\buvas?\b|\bvideira/], ['pao', /\bpao\b|\bpaes\b|\bmana\b/], ['rolo', /\blivros?\b|\brolos?\b|\bescrev|\bescrit[ao]|\bcartas?\b/], ['ouro', /\bouro\b|\bprata\b|\btesouros?\b/], ['ovelha', /\bovelhas?\b|\bcordeiros?\b|\brebanhos?\b|\bpastor/], ['tabuas', /\btabuas\b|\bmandamentos?\b|\bestatutos?\b|\ba lei\b|\btua lei\b/], ['fogo', /\bfogo\b|\bfogueira\b/], ['agua', /\bpocos?\b|\bfontes?\b|\bcisternas?\b/], ['coroa', /\bcoroas?\b|\btrono\b/], ['arvore', /\barvores?\b|\bcarvalhos?\b|\boliveiras?\b|\bcedros?\b/], ['pedra', /\brochas?\b|\bpedras?\b/]];
  /* o que o cenário já mostra não se repete */
  const JA_TEM = {templo:['fogo','ouro'], tabernaculo:['fogo','ouro'], palacio:['coroa','ouro'], santuario:['lampada','pao','ouro','fogo','tabuas'], eden:['arvore'], cevada:['trigo'], escol:['vinha'], siquem:['arvore'], manre:['arvore'], hebrom:['arvore','ovelha'], campo:['ovelha'], tendas:['arvore'], caravana:['camelo','jumento'], estrada:['jumento','ovelha'], bezerros:['ouro','fogo'], jordao:['agua'], nilo:['agua'], sarca:['fogo'], moria:['pedra','bode'], olaria:['pedra'], jerico:['pedra'], carmelo:['fogo','pedra']};
  const DENTRO = new Set(['luto','palacio','prisao','caverna','cisternaVazia','santuario','dagom','ceu','sonho','portas','redemoinho','criacao','babel','arca']);
  const FIXO = new Set(['criacao','eden','arca','babel','redemoinho','sodoma','moria','sarca','ur','hara']);  /* cenários com história própria: ficam como estão */
  const semente = s => { let h = 2166136261; for(const ch of s){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  /* sem acentos: o \b das expressões regulares não reconhece "á" como letra */
  const plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const texto = sc => plano([sc.place, ...sc.beats.map(b => b.nar || b.t || '')].join(' '));

  function objetos(sc, max = 2){ const t = texto(sc), ja = JA_TEM[sc.bg] || []; return PEDE.filter(([k, rx]) => !ja.includes(k) && rx.test(t)).slice(0, max).map(x => x[0]); }

  /* braços: mangas na cor da roupa e a mão; ficam por cima do corpo */
  const SK = '#A0704A';
  const braco = (robe, d, hx, hy) => `<path d="${d}" stroke="${robe}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#0002" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="4.6" fill="${SK}"/>`;
  const GESTO = {
    ora: r => braco(r, 'M-13 -78Q-27 -84 -27 -106', -27, -113) + braco(r, 'M13 -78Q27 -84 27 -106', 27, -113),
    fala: r => braco(r, 'M13 -78Q24 -70 33 -80', 38, -84) + braco(r, 'M-13 -78Q-21 -64 -18 -50', -18, -44),
    aponta: r => braco(r, 'M13 -79Q27 -88 38 -94', 44, -97) + braco(r, 'M-13 -78Q-21 -64 -18 -50', -18, -44),
    junto: r => braco(r, 'M-14 -78Q-22 -60 -7 -56', -2, -57) + braco(r, 'M14 -78Q22 -60 7 -56', 2, -59),
    rolo: r => braco(r, 'M-14 -78Q-24 -62 -14 -56', -11, -57) + braco(r, 'M14 -78Q24 -62 14 -56', 11, -57) + `<rect x="-11" y="-70" width="22" height="20" fill="#F1E3BF" stroke="#a8865a"/><path d="M-7 -65h14M-7 -61h14M-7 -57h9" stroke="#7a5a3a" stroke-width="1.2"/><rect x="-15" y="-73" width="5" height="26" rx="2.500" fill="#E2CB98" stroke="#8a6a42"/><rect x="10" y="-73" width="5" height="26" rx="2.500" fill="#E2CB98" stroke="#8a6a42"/>`,
    cajado: r => `<path d="M32 2L28 -112Q26 -124 16 -120" stroke="#6b4a2a" stroke-width="4" fill="none" stroke-linecap="round"/>` + braco(r, 'M13 -78Q24 -72 28 -66', 30, -63) + braco(r, 'M-13 -78Q-21 -64 -18 -50', -18, -44)
  };
  const DE_PE = new Set(['man', 'old', 'woman', 'trader']);

  function pessoas(sc, lista, R, t){
    const n = lista.length, um = n === 1, so = um && lista[0].x == null;
    /* uma pessoa sozinha não fica sempre no meio: vai para um dos terços do quadro */
    const x0 = so ? [128, 160, 236, 268][Math.floor(R() * 4)] : 200 - (n - 1) * 26;
    const quemFala = new Set(sc.beats.filter(b => b.t).map(b => b.who));
    const ora = /\borou\b|\borac|\bor(ai|ando|arei)\b|\bclam(ou|o|ei|aram|ai)\b|\bsuplica|\blevant\w+ (as )?(minhas |suas )?maos/.test(t);
    const le = /\blivros?\b|\brolo\b|\bescrev|\bleu\b/.test(t);
    const pos = []; let falou = false;
    const svg = lista.map((p, i) => {
      const x = p.x || x0 + i * 52, y = 430 + (i % 2) * 4, k = p.k || 'man', s = p.s || 1, robe = `url(#${p.r || 'laA'})`;
      pos.push(x);
      let out = ARTE.person({x, y, s, kind: k, robe, beard: p.b !== false, flip: !!p.flip, bow: p.bow, id: p.id, nm: p.nm, ex: p.ex});
      const fala = p.nm && quemFala.has(p.nm);
      if(DE_PE.has(k) && !p.bow && (fala || um) && !falou){ falou = true;
        const op = ora ? ['ora'] : le ? ['rolo'] : k === 'old' ? ['fala', 'aponta'] : k === 'woman' ? ['junto', 'fala'] : ['fala', 'aponta', 'cajado', 'junto'];
        let gs = op[Math.floor(R() * op.length)];
        /* o ancião já segura o cajado do lado direito: o gesto vai para o outro lado */
        const lado = (x > 200 ? -1 : 1) * (p.flip ? -1 : 1), vira = k === 'old' && gs !== 'ora' && gs !== 'rolo' ? -1 : lado;
        const e = s * 1.22;
        const br = `<g transform="translate(${x} ${y}) scale(${e * vira} ${e})">${GESTO[gs](robe)}</g>`;
        /* dentro do grupo da pessoa, antes da etiqueta com o nome, para o toque continuar valendo */
        const j = out.indexOf('<g class="ptag">'); out = j > 0 ? out.slice(0, j) + br + out.slice(j) : out.replace(/<\/g>$/, br + '</g>');
      }
      return out; }).join('');
    return {svg, pos};
  }

  function luz(sc, R, t){
    if(DENTRO.has(sc.bg) || FIXO.has(sc.bg)) return '';
    const f = sc.flags || {}; if(f.noite || f.chuva || f.fogo || f.gloria || f.nuvem || f.granizo) return '';
    if(/\bde noite\b|\bnaquela noite\b|\bmeia-noite\b|\ba noite\b/.test(t)){ const r = ARTE.rng(Math.floor(R() * 9999)); let e = '';
      if(!['egito','templo','tabernaculo','jerico'].includes(sc.bg)) for(let i = 0; i < 34; i++) e += `<circle cx="${(r() * 400).toFixed(0)}" cy="${(130 + r() * 190).toFixed(0)}" r="${(r() * 1.2 + .5).toFixed(1)}" fill="#fff" opacity="${(.4 + r() * .6).toFixed(1)}"/>`;
      return `<rect width="400" height="700" fill="#101a3a" opacity=".62"/>${e}`; }
    const q = Math.floor(R() * 5), deg = (a, oa, b, ob) => `<defs><linearGradient id="luz" x1="0" y1=".2" x2="0" y2=".62"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></linearGradient></defs><rect width="400" height="700" fill="url(#luz)"/>`;
    return [ '', deg('#7FB0CF', .55, '#F4E6BE', .1), deg('#D9683C', .5, '#F3B05C', .14), deg('#8C93A6', .45, '#CFC3A6', .12), deg('#F7C98A', .5, '#FFF0C8', .1) ][q];
  }

  /* devolve {svg, vb}: o desenho e o recorte (viewBox) da gravura */
  function monta(sc, chave, flags){
    const BG = ARTE.BG[sc.bg]; if(!BG) return {svg: '', vb: '0 255 400 205'};
    const padrao = {svg: BG(flags), vb: '0 255 400 205'};
    if(FIXO.has(sc.bg) || !Array.isArray(flags.gente)) return padrao;
    const R = ARTE.rng(semente(chave)); R(); R(); const t = texto(sc);
    let fundo = BG({...flags, gente: []}); if(R() < .5) fundo = `<g transform="translate(400 0) scale(-1 1)">${fundo}</g>`;
    const P = pessoas(sc, flags.gente, R, t);
    /* os objetos ocupam os espaços livres do chão, longe das pessoas */
    const livres = [64, 104, 144, 200, 256, 296, 336].filter(x => P.pos.every(p => Math.abs(p - x) >= 56)); let ob = '';
    for(const k of objetos(sc)){ if(!livres.length) break;
      const perto = [...livres].sort((a, b) => Math.min(...P.pos.map(p => Math.abs(p - a)), 400) - Math.min(...P.pos.map(p => Math.abs(p - b)), 400));
      const x = perto[Math.min(perto.length - 1, Math.floor(R() * 2))];
      ob += g(x, 440, 1.12, OBJ[k]()); P.pos.push(x); for(let i = livres.length - 1; i >= 0; i--) if(Math.abs(livres[i] - x) < 66) livres.splice(i, 1); }
    /* de perto ou de longe, conforme o espaço que as figuras ocupam */
    const a = Math.min(...P.pos) - 40, b = Math.max(...P.pos) + 40, pert = P.pos.length && b - a < 310 && R() < .6;
    /* 360 é o mais perto que dá sem cortar a cabeça das pessoas */
    const w = pert ? 360 : 400, h = w * .5125, x = pert ? Math.max(0, Math.min(400 - w, (a + b) / 2 - w / 2)) : 0;
    return {svg: fundo + luz(sc, R, t) + ob + P.svg, vb: `${x.toFixed(0)} ${(460 - h).toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`};
  }
  return {monta, objetos, OBJ, PEDE};
})();
