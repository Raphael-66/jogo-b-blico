"use strict";
/* VOZES DOS BICHOS — síntese por fonte e filtro, como a voz humana:
   uma fonte de pulsos glotais (com tremor, irregularidade e aspereza, que é o que faz um balido
   soar vivo) passa por ressonadores de formantes que mudam no tempo (a boca abrindo e fechando).
   Batidas de madeira, pedra e metal usam modos de vibração (senoides amortecidas).
   Tudo é calculado uma vez em amostras e guardado; funciona igual no navegador e no node (testes). */
const VOZES = (() => {
  const TAU = Math.PI * 2;
  /* ruído determinístico, para que cada variação seja sempre a mesma */
  const rng = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  /* interpola uma curva [[t, v], ...] (t de 0 a 1); v pode ser número ou lista */
  const curva = (pts, t) => {
    if(t <= pts[0][0]) return pts[0][1];
    for(let i = 1; i < pts.length; i++) if(t <= pts[i][0]){
      const [t0, a] = pts[i - 1], [t1, b] = pts[i], k = (t - t0) / ((t1 - t0) || 1), e = k * k * (3 - 2 * k);
      return Array.isArray(a) ? a.map((x, j) => x + (b[j] - x) * e) : a + (b - a) * e;
    }
    return pts[pts.length - 1][1];
  };

  /* voz: f0, formantes e envelope como curvas no tempo */
  function voz(sr, o){
    const N = Math.floor(sr * o.dur), out = new Float32Array(N), r = rng(o.seed || 7);
    const bw = o.bw || [90, 130, 190, 260, 330];
    let fase = 0, T = 0, periodo = 0, ampP = 1, jit = 1, prev = 0;
    const st = bw.map(() => [0, 0]); let coef = [];
    const tremF = o.trem ? o.trem[0] : 0, tremP = o.trem ? o.trem[1] : 0, tremA = o.trem ? o.trem[2] : 0;
    let tremFase = r() * TAU, quebra = 0;
    for(let n = 0; n < N; n++){
      const t = n / N;
      if(n % 32 === 0){
        const F = curva(o.form, t);
        coef = F.map((f, i) => { const R = Math.exp(-Math.PI * bw[i] / sr), B = 2 * R * Math.cos(TAU * Math.min(f, sr * .45) / sr), C = -R * R; return [1 - B - C, B, C]; });
      }
      tremFase += TAU * (tremF * (1 + .08 * Math.sin(n / sr * 2.3))) / sr;
      const tr = Math.sin(tremFase);
      const f0 = curva(o.f0, t) * (1 + tremP * tr) * jit;
      /* fonte glotal (pulso de Rosenberg derivado), um período por vez */
      fase += f0 / sr;
      if(fase >= 1){
        fase -= 1; periodo++;
        jit = 1 + (r() - .5) * 2 * (o.jitter || .012);
        ampP = 1 + (r() - .5) * 2 * (o.shimmer || .08);
        /* aspereza: períodos alternados mais fracos (sub-harmônico) e, às vezes, um tropeço */
        if(o.aspero){ ampP *= (periodo % 2 ? 1 - o.aspero * .6 : 1); if(r() < o.aspero * .08) quebra = 2; }
      }
      const oq = o.oq || .6, tp = oq * .7, tn = oq * .3;
      let g;
      if(fase < tp) g = .5 * (1 - Math.cos(Math.PI * fase / tp));
      else if(fase < tp + tn) g = Math.cos(Math.PI * (fase - tp) / (2 * tn));
      else g = 0;
      let src = (g - prev) * sr / Math.max(60, f0) * .25; prev = g;
      if(quebra > 0 && fase < .02){ quebra--; src *= .2; }
      src *= ampP;
      /* sopro: ruído modulado pela abertura da glote */
      const sopro = (r() * 2 - 1) * (curva(o.sopro || [[0, .06]], t)) * (.4 + g);
      let x = src * (1 - (o.puroSopro ? curva(o.puroSopro, t) : 0)) + sopro;
      /* formantes em cascata */
      for(let i = 0; i < coef.length; i++){ const [A, B, C] = coef[i], s = st[i], y = A * x + B * s[0] + C * s[1]; s[1] = s[0]; s[0] = y; x = y; }
      const env = curva(o.env, t) * (1 - tremA * (.5 + .5 * tr));
      out[n] = x * env;
    }
    /* radiação pelos lábios (realce dos agudos) */
    for(let n = N - 1; n > 0; n--) out[n] = out[n] - .92 * out[n - 1];
    return normaliza(out, o.vol || .8);
  }

  /* batida: modos amortecidos [razão, amplitude, decaimento s] sobre uma frequência base */
  function batida(sr, {f, modos, dur = .4, ruido = .3, ruidoDur = .01, seed = 3, vol = .8, toques = [[0, 1]]}){
    const N = Math.floor(sr * dur), out = new Float32Array(N), r = rng(seed);
    for(const [t0, a0] of toques){
      const n0 = Math.floor(t0 * sr), fx = f * (1 + (r() - .5) * .06);
      for(const [k, a, d] of modos){ const w = TAU * fx * k / sr, ph = r() * TAU; for(let n = n0; n < N; n++){ const tt = (n - n0) / sr; out[n] += a0 * a * Math.exp(-tt / d) * Math.sin(w * (n - n0) + ph); } }
      const nr = Math.floor(ruidoDur * sr); let lp = 0; for(let i = 0; i < nr && n0 + i < N; i++){ lp = lp * .5 + (r() * 2 - 1) * .5; out[n0 + i] += a0 * ruido * lp * (1 - i / nr); }
    }
    return normaliza(out, vol);
  }
  function normaliza(a, v){ let m = 0; for(const x of a) m = Math.max(m, Math.abs(x)); if(m > 0) for(let i = 0; i < a.length; i++) a[i] *= v / m;
    const fade = Math.min(a.length, 220); for(let i = 0; i < fade; i++) a[a.length - 1 - i] *= i / fade; return a; }
  function junta(sr, partes){ const N = Math.max(...partes.map(([t, a]) => Math.floor(t * sr) + a.length)), out = new Float32Array(N);
    for(const [t, a, g = 1] of partes){ const n0 = Math.floor(t * sr); for(let i = 0; i < a.length; i++) out[n0 + i] += a[i] * g; } return normaliza(out, .85); }

  /* "mééé": começa fechado (nasal, como um m), abre num é largo, treme e cai no fim */
  const balido = (sr, {f0 = 230, dur = .95, trem = [7.5, .045, .38], aspero = .38, seed = 1, F = [720, 1750, 2600, 3500, 4300]} = {}) => voz(sr, {
    dur, seed, aspero, jitter: .024, shimmer: .14, trem, oq: .55,
    f0: [[0, f0 * .82], [.12, f0 * 1.04], [.35, f0], [.75, f0 * .97], [1, f0 * .8]],
    form: [[0, [260, 1050, 2300, 3300, 4200]], [.09, [300, 1250, 2400, 3400, 4200]], [.2, F], [.8, F], [1, [F[0] * .7, F[1] * .92, F[2], F[3], F[4]]]],
    bw: [110, 150, 220, 300, 380],
    env: [[0, 0], [.04, .35], [.12, 1], [.75, .9], [.92, .5], [1, 0]],
    sopro: [[0, .04], [.5, .07], [1, .15]], vol: .85
  });

  const GERA = {
    ovelha: (sr, s) => balido(sr, {seed: s, f0: [228, 214, 245][s % 3], dur: [.95, .85, 1.05][s % 3]}),
    cabra: (sr, s) => balido(sr, {seed: s, f0: [330, 310][s % 2], dur: .75, trem: [10.5, .06, .55], aspero: .35, F: [800, 1900, 2800, 3700, 4500]}),
    carneiro: (sr, s) => balido(sr, {seed: s, f0: [148, 138][s % 2], dur: 1.05, trem: [6, .035, .3], aspero: .4, F: [620, 1500, 2400, 3300, 4100]}),
    /* camelo: gemido grave, áspero e borbulhante, com a boca quase fechada */
    camelo: (sr, s) => voz(sr, {dur: 1.3, seed: s, aspero: .75, jitter: .05, shimmer: .3, trem: [13, .06, .45], oq: .7,
      f0: [[0, 70], [.25, 92], [.6, 84], [1, 62]], form: [[0, [320, 800, 2000, 3000, 3800]], [.3, [480, 950, 2100, 3000, 3800]], [1, [360, 820, 2000, 3000, 3800]]],
      bw: [140, 180, 260, 340, 420], env: [[0, 0], [.1, .9], [.5, 1], [.85, .7], [1, 0]], sopro: [[0, .15], [1, .25]], vol: .9}),
    /* jumento: "ii" puxando o ar (agudo e soprado) e "ó" soltando (grave e áspero), duas vezes */
    jumento: (sr, s) => {
      const ii = k => voz(sr, {dur: .32, seed: s * 7 + k, aspero: .2, jitter: .03, oq: .5, f0: [[0, 420], [.5, 560], [1, 520]],
        form: [[0, [500, 2100, 2900, 3800, 4500]], [1, [520, 2200, 3000, 3800, 4500]]], env: [[0, 0], [.15, .8], [.85, .8], [1, 0]], sopro: [[0, .45], [1, .45]], puroSopro: [[0, .4], [1, .4]], vol: .7});
      const oo = k => voz(sr, {dur: .42, seed: s * 11 + k, aspero: .55, jitter: .04, shimmer: .2, oq: .7, f0: [[0, 240], [.3, 210], [1, 160]],
        form: [[0, [750, 1200, 2500, 3400, 4200]], [1, [600, 1000, 2400, 3300, 4200]]], env: [[0, 0], [.1, 1], [.8, .85], [1, 0]], sopro: [[0, .12], [1, .2]], vol: .9});
      return junta(sr, [[0, ii(0)], [.33, oo(0)], [.8, ii(1)], [1.13, oo(1)], [1.6, ii(2), .7], [1.93, oo(2), .7]]);
    },
    /* boi: "mmm" fechado, abre em "uuó" e fecha de novo */
    boi: (sr, s) => voz(sr, {dur: 1.5, seed: s, aspero: .15, jitter: .01, oq: .65, f0: [[0, 120], [.2, 140], [.7, 132], [1, 100]],
      form: [[0, [250, 900, 2200, 3000, 3800]], [.25, [420, 820, 2300, 3100, 3800]], [.55, [620, 1050, 2400, 3100, 3800]], [1, [300, 780, 2200, 3000, 3800]]],
      bw: [90, 120, 200, 280, 350], env: [[0, 0], [.08, .5], [.3, 1], [.8, .85], [1, 0]], sopro: [[0, .03], [1, .06]], vol: .9}),
    /* cavalo: relincho agudo com vibrato rápido que vai descendo, e um bufo no fim */
    cavalo: (sr, s) => {
      const rel = voz(sr, {dur: 1.1, seed: s, aspero: .3, jitter: .02, trem: [14, .07, .35], oq: .5,
        f0: [[0, 700], [.08, 1150], [.3, 1000], [.6, 820], [1, 520]], form: [[0, [900, 2000, 3000, 3900, 4600]], [1, [800, 1800, 2900, 3800, 4600]]],
        bw: [160, 220, 300, 380, 450], env: [[0, 0], [.05, 1], [.6, .8], [1, 0]], sopro: [[0, .1], [1, .25]], vol: .8});
      const bufo = voz(sr, {dur: .35, seed: s + 5, f0: [[0, 90], [1, 80]], form: [[0, [500, 1200, 2500, 3500, 4300]], [1, [400, 1100, 2400, 3400, 4300]]],
        env: [[0, 0], [.1, 1], [1, 0]], sopro: [[0, 1], [1, 1]], puroSopro: [[0, .95], [1, .95]], vol: .7});
      return junta(sr, [[0, rel], [1.12, bufo, .8]]);
    },
    /* madeira oca (cajado, arca, vara): modos curtos e secos, dois toques */
    madeira: (sr, s) => batida(sr, {f: [520, 610, 470][s % 3], modos: [[1, 1, .05], [2.6, .5, .025], [4.1, .3, .015], [6.3, .15, .01]], ruido: .5, dur: .35, seed: s, toques: [[0, 1], [.16, .75]]}),
    /* pedra: estalo seco, agudo, quase sem cauda, com um baque grave */
    pedra: (sr, s) => batida(sr, {f: [1500, 1300][s % 2], modos: [[.12, .5, .03], [1, 1, .012], [1.7, .7, .008], [2.9, .5, .006], [4.3, .3, .004]], ruido: .9, ruidoDur: .015, dur: .3, seed: s, toques: [[0, 1], [.13, .7]]}),
    /* bronze e ouro: modos inarmônicos longos */
    metal: (sr, s) => batida(sr, {f: [880, 990][s % 2], modos: [[1, 1, .9], [2.76, .5, .5], [5.4, .3, .3], [8.93, .15, .15], [1.003, .6, .8]], ruido: .2, dur: 1.4, seed: s}),
    /* barro (cântaro, tijolo): toque oco e grave */
    barro: (sr, s) => batida(sr, {f: [310, 360][s % 2], modos: [[1, 1, .09], [1.9, .4, .04], [3.2, .2, .02]], ruido: .6, ruidoDur: .008, dur: .4, seed: s, toques: [[0, 1], [.18, .6]]}),
    osso: (sr, s) => batida(sr, {f: 1700, modos: [[1, 1, .02], [2.3, .5, .012], [3.9, .3, .008]], ruido: .4, dur: .25, seed: s, toques: [[0, 1], [.09, .8]]})
  };
  const VARIAS = {ovelha: 3, cabra: 2, carneiro: 2, madeira: 3, pedra: 2, metal: 2, barro: 2};
  const cache = {};
  return {
    tem: k => !!GERA[k],
    /* devolve as amostras de uma variação (sorteada, sem repetir a anterior) */
    amostras(k, sr, ultima){ const n = VARIAS[k] || 1; let s = Math.floor(Math.random() * n); if(n > 1 && s === ultima) s = (s + 1) % n;
      const ch = k + s + '@' + sr; return {s, a: cache[ch] ||= GERA[k](sr, s)}; },
    GERA
  };
})();
if(typeof module !== 'undefined') module.exports = VOZES;
