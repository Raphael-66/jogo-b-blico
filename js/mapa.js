"use strict";
/* MAPA — o visor de mapas do jogo: arrastar, pinçar, roda do mouse, duplo toque e botões.
   A base (js/dados/geo.js) é desenhada uma vez; os nomes são refeitos a cada zoom, do tamanho da tela,
   e só aparecem quando cabem (como num mapa de rua): primeiro os lugares do estudo, depois a paisagem,
   depois as cidades de fundo. Unidade do mapa: 150 por grau de latitude (1 unidade ≈ 0,74 km). */
const MAPA = (() => {
  const K = 150, CX = .848, KM = 111.2 / K;
  const P = (lat, lon) => [(lon - 8) * CX * K, (46 - lat) * K];
  const LIM = {x0: 0, y0: 0, x1: (63 - 8) * CX * K, y1: (46 - 13.5) * K};
  const SMIN = .045, SMAX = 26;
  const COR = {terra:'#ECDDB3', verde:'#DCDAA6', lv:['', '#E2CE9D', '#D7BE8C', '#CCAE7C'], bordaLv:['', '#d3bb8a', '#c4a676', '#b39466'],
    deserto:'#EFDFB4', ponto:'#C9AD78', agua:'#A9C4CF', borda:'#7FA3B4', rio:'#6F9DB0', azul:'#4F7387', marrom:'#6B4A2A', halo:'#F1E6C8'};
  const f1 = n => (Math.round(n * 10) / 10).toString();
  /* contorno liso: curvas pelos pontos médios (relevo, terras férteis, desertos, lagos) */
  const liso = pts => { const q = pts.map(p => P(p[0], p[1])), n = q.length, m = i => { const a = q[i % n], b = q[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    let d = 'M' + m(0).map(f1).join(' '); for(let i = 1; i <= n; i++){ const c = q[i % n], e = m(i); d += 'Q' + f1(c[0]) + ' ' + f1(c[1]) + ' ' + f1(e[0]) + ' ' + f1(e[1]); } return d + 'Z'; };
  const path = (pts, z) => pts.map((p, i) => { const [x, y] = P(p[0], p[1]); return (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }).join('') + (z ? 'Z' : '');
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s*\(.*\)/, '').trim();
  let N = 0, BASE = null;

  /* ---------- a base desenhada uma vez ---------- */
  function base(){
    if(BASE) return BASE;
    const G = window.GEO; let terra = `<rect x="-3000" y="-3000" width="13000" height="11000" fill="${COR.terra}"/>`;
    terra += G.desertos.map(d => `<path d="${liso(d)}" fill="url(#mvDes@)"/>`).join('');
    terra += G.verde.map(d => `<path d="${liso(d)}" fill="${COR.verde}"/>`).join('');
    for(const lv of [1, 2, 3]) terra += G.relevo.filter(r => r.lv === lv).map(r => `<path d="${liso(r.pts)}" fill="${COR.lv[lv]}" stroke="${COR.bordaLv[lv]}" stroke-width=".7" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`).join('');
    let agua = G.mares.map(m => `<path d="${path(m, 1)}"/>`).join('') + G.lagos.map(m => `<path d="${liso(m)}"/>`).join('');
    agua = `<g fill="${COR.agua}" stroke="${COR.borda}" stroke-width=".9" vector-effect="non-scaling-stroke" stroke-linejoin="round">${agua}</g>`;
    agua += `<g fill="${COR.terra}" stroke="${COR.borda}" stroke-width=".9">${G.ilhas.map(m => `<path d="${path(m, 1)}" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
    agua += `<g fill="none" stroke="${COR.rio}" stroke-linecap="round" stroke-linejoin="round">${G.rios.map(r => `<path d="${path(r.pts)}" stroke-width="${r.w}" vector-effect="non-scaling-stroke"/>`).join('')}</g>`;
    const estradas = G.estradas.map(e => `<path d="${path(e.pts)}" fill="none" stroke="#9A5B33" stroke-opacity=".75" stroke-linecap="round" stroke-linejoin="round" data-sw="1.6" data-da="6 4"/>`).join('');
    const tribos = G.tribos.map(t => `<path d="${path(t.pts, 1)}" fill="${t.cor}" fill-opacity=".09" stroke="${t.cor}" stroke-opacity=".45" stroke-linejoin="round" data-sw=".9" data-da="4 3"/>`).join('');
    return BASE = {terra, agua, estradas, tribos};
  }

  /* ---------- um visor ---------- */
  function criar(host, cfg){
    const id = ++N, B = base();
    const st = {cfg: Object.assign({estradas: true, tribos: false}, cfg), v: null, s: 1, bw: 0, bh: 0, moveu: 0, fitado: false};
    host.innerHTML = `<div class="mv${cfg.cheio ? ' mv-cheio' : ''}"><svg class="mv-svg" role="img" aria-label="${esc(cfg.rotulo || 'Mapa')}" viewBox="0 0 400 400">
      <defs><pattern id="mvDes${id}" patternUnits="userSpaceOnUse" width="9" height="9"><rect width="9" height="9" fill="${COR.deserto}"/><circle cx="2" cy="2" r=".8" fill="${COR.ponto}"/><circle cx="6.5" cy="6.5" r=".8" fill="${COR.ponto}"/></pattern>
      <marker id="mvSeta${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>
      <g class="mv-terra">${B.terra.replace(/@/g, id)}</g><g class="mv-reg"></g><g class="mv-agua">${B.agua}</g>
      <g class="mv-trib">${B.tribos}</g><g class="mv-est">${B.estradas}</g><g class="mv-ov"></g><g class="mv-lb"></g></svg>
      <div class="mv-ctl"><button type="button" data-z="+" aria-label="Aproximar">+</button><button type="button" data-z="-" aria-label="Afastar">−</button><button type="button" data-z="0" aria-label="Ver tudo">⤢</button><button type="button" data-z="c" aria-label="Camadas" aria-expanded="false">≡</button></div>
      <div class="mv-cam" hidden><button type="button" data-cam="estradas">Estradas antigas</button><button type="button" data-cam="tribos">As doze tribos</button></div>
      <div class="mv-esc" aria-hidden="true"><i></i><span></span></div></div>`;
    const root = host.firstElementChild, svg = root.querySelector('svg'), lb = svg.querySelector('.mv-lb'), ov = svg.querySelector('.mv-ov'), reg = svg.querySelector('.mv-reg');
    const pat = svg.querySelector('pattern'), esc$ = root.querySelector('.mv-esc');

    /* ---- vista ---- */
    const medir = () => { const r = svg.getBoundingClientRect(); st.bw = r.width; st.bh = r.height; return r.width > 0 && r.height > 0; };
    const caixaVista = () => {
      const c = st.cfg;
      if(c.vista){ const [a, b] = [P(c.vista[0], c.vista[1]), P(c.vista[2], c.vista[3])]; return [a[0], a[1], b[0], b[1]]; }
      const pts = (c.pontos || []).map(p => P(...p.ll)).concat((c.extra || []).map(ll => P(...ll)));
      if(!pts.length) return [LIM.x0, LIM.y0, LIM.x1, LIM.y1];
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const m = Math.max(40, (x1 - x0) * .08, (y1 - y0) * .08); return [x0 - m, y0 - m, x1 + m, y1 + m];
    };
    function ajusta(){
      if(!medir()) return false;
      const [x0, y0, x1, y1] = caixaVista(), pd = Object.assign({t: .06, r: .06, b: .06, l: .06}, st.cfg.pad);
      const aw = st.bw * (1 - pd.l - pd.r), ah = st.bh * (1 - pd.t - pd.b);
      let s = Math.min(aw / Math.max(1, x1 - x0), ah / Math.max(1, y1 - y0)); s = Math.max(SMIN, Math.min(st.cfg.zmax || 6, s));
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      st.s = s; st.v = {x: cx - (pd.l * st.bw + aw / 2) / s, y: cy - (pd.t * st.bh + ah / 2) / s, w: st.bw / s, h: st.bh / s};
      st.fitado = true; aplica(true); return true;
    }
    function prende(){ const v = st.v, mx = v.w * .5, my = v.h * .5;
      v.x = Math.max(LIM.x0 - mx, Math.min(LIM.x1 - v.w + mx, v.x)); v.y = Math.max(LIM.y0 - my, Math.min(LIM.y1 - v.h + my, v.y)); }
    function aplica(nomes){
      if(!st.v) return; prende();
      svg.setAttribute('viewBox', `${f1(st.v.x)} ${f1(st.v.y)} ${f1(st.v.w)} ${f1(st.v.h)}`);
      if(nomes) desenha();
    }
    function zoom(f, sx, sy){ /* sx, sy: ponto da tela que fica parado */
      const s2 = Math.max(SMIN, Math.min(SMAX, st.s * f)); if(s2 === st.s) return;
      const mx = st.v.x + sx / st.s, my = st.v.y + sy / st.s;
      st.s = s2; st.v.w = st.bw / s2; st.v.h = st.bh / s2; st.v.x = mx - sx / s2; st.v.y = my - sy / s2;
    }

    /* ---- traços que dependem do zoom (estradas, tribos, rotas, regiões) ---- */
    function tracos(){
      const s = st.s;
      svg.querySelectorAll('[data-sw]').forEach(e => { e.setAttribute('stroke-width', (+e.dataset.sw / s).toFixed(3));
        if(e.dataset.da) e.setAttribute('stroke-dasharray', e.dataset.da.split(' ').map(n => (n / s).toFixed(2)).join(' ')); });
      pat.setAttribute('patternTransform', `scale(${(1 / Math.max(s, .2)).toFixed(3)})`);
      svg.querySelector('.mv-trib').style.display = st.cfg.tribos ? '' : 'none';
      svg.querySelector('.mv-est').style.display = st.cfg.estradas ? '' : 'none';
      /* escala em km */
      const alvo = 80 / s * KM, nice = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find(k => k >= alvo * .5) || 2000, px = nice / KM * s;
      esc$.querySelector('i').style.width = px.toFixed(0) + 'px'; esc$.querySelector('span').textContent = `${nice} km`;
    }

    /* ---- sobreposições do estudo/era ---- */
    function sobrepoe(){
      const c = st.cfg;
      reg.innerHTML = (c.regioes || []).map(r => `<path d="${path(r.pts, 1)}" fill="${r.cor}" fill-opacity=".18" stroke="${r.cor}" stroke-opacity=".6" data-sw="1.2" data-da="6 4"/>`).join('');
      ov.innerHTML = (c.rotas || []).map(r => `<path class="rota" d="${path(r.pts)}" stroke="${r.cor || '#9E3324'}" fill="none" stroke-linecap="round" stroke-linejoin="round" data-sw="${r.sw || 2.8}" data-da="${r.da || '8 5'}"${r.seta === false ? '' : ` marker-end="url(#mvSeta${id})"`}/>`).join('');
    }

    /* ---- os nomes ---- */
    function desenha(){
      tracos();
      const c = st.cfg, s = st.s, v = st.v, G = window.GEO, caixas = [], out = [];
      const tela = ll => { const [X, Y] = P(ll[0], ll[1]); return [(X - v.x) * s, (Y - v.y) * s, X, Y]; };
      const dentro = (x, y, m) => x > -m && y > -m && x < st.bw + m && y < st.bh + m;
      const livre = (x, y, w, h) => { const b = [x - 2, y - 2, x + w + 2, y + h + 2]; return !caixas.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]); };
      const cabe = (x, y, w, h, forca) => { const b = [x - 2, y - 2, x + w + 2, y + h + 2];
        if(!forca && caixas.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) return false; caixas.push(b); return true; };
      const U = px => (px / s).toFixed(2);
      const tam = c.grande ? 14 : 12.5;
      const usados = new Set();
      /* 1) lugares do estudo (sempre) */
      const pts = [];
      for(const p of (c.pontos || [])){ usados.add(norm(p.n)); if(p.k) usados.add(p.k); const [x, y] = tela(p.ll); if(dentro(x, y, 200)){ const r = c.grande && p.anel ? 15 : 7; cabe(x - r, y - r, 2 * r, 2 * r, true); } }
      for(const p of (c.pontos || [])){
        const [x, y, X, Y] = tela(p.ll), nome = p.n, w = nome.length * tam * .56 + 16, h = tam + 9;
        if(!dentro(x, y, 200)) continue;
        const pref = p.lado === 'l' || (p.lado !== 'r' && x + 12 + w > st.bw - 6) ? 'l' : 'r', outro = pref === 'l' ? 'r' : 'l', d0 = p.dy || 0;
        const cands = [[pref, d0], [outro, d0], [pref, d0 - h * .85], [pref, d0 + h * .85], [outro, d0 - h * .85], [outro, d0 + h * .85]];
        const gap = c.grande && p.anel ? 17 : 12, lxDe = L => L === 'l' ? x - gap - w : x + gap;
        let [lado, dy] = cands.find(([L, dd]) => livre(lxDe(L), y - h / 2 + dd, w, h) && (L === 'r' ? x + gap + w < st.bw + 30 : x - gap - w > -30)) || cands[0];
        const lx = lxDe(lado);
        if(!p.mudo) cabe(lx, y - h / 2 + dy, w, h, true);
        pts.push({p, X, Y, lx, w, h, dy});
      }
      /* 2) rótulos da era (sempre) */
      for(const [t, ll, tm, cor, rot] of (c.rotulos || [])){
        const [x, y, X, Y] = tela(ll); if(!dentro(x, y, 120)) continue; const fs = 12 * (tm || 1);
        usados.add(norm(t)); cabe(x - t.length * fs * .28, y - fs, t.length * fs * .56, fs * 1.3, true);
        out.push(`<text x="${f1(X)}" y="${f1(Y)}" font-size="${U(fs)}" fill="${cor || '#6e5537'}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" class="mv-t" stroke-width="${U(3)}">${esc(t)}</text>`);
      }
      /* 3) paisagem */
      const ESTILO = {mar: [COR.azul, 13, 'i', .12], lago: [COR.azul, 11, 'i', 0], rio: [COR.azul, 10.5, 'i', 0], monte: [COR.marrom, 10.5, '', 0],
        vale: ['#5E6A2C', 10.5, 'i', 0], deserto: ['#8A6A3A', 11, 'i', .06], regiao: ['#866A48', 10, 'u', .2]};
      const feats = G.feat.filter(f => s >= f.z && !(f.ate && s > f.ate) && !(f.k && usados.has(f.k)) && !usados.has(norm(f.n)));
      if(c.tribos) for(const t of G.tribos) if(s >= (t.peq ? 2 : .75)) feats.push({n: t.n, t: 'tribo', ll: t.lab, cor: t.cor});
      if(c.estradas) for(const e of G.estradas) if(s >= .8) feats.push({n: e.n, t: 'estrada', ll: e.lab, rot: e.rot});
      for(const f of feats){
        const [x, y, X, Y] = tela(f.ll); if(!dentro(x, y, 60)) continue;
        let [cor, fs, est, ls] = f.t === 'tribo' ? [f.cor, 10.5, 'b', .16] : f.t === 'estrada' ? ['#8A4A28', 10, 'i', .02] : ESTILO[f.t];
        fs *= (f.tam || 1); const txt = est === 'u' || est === 'b' ? f.n.toUpperCase() : f.n;
        let w = txt.length * fs * (.56 + ls), h = fs * 1.25; const vert = Math.abs(f.rot || 0) > 45;
        const mt = f.t === 'monte' ? fs : 0;
        if(!cabe(vert ? x - h / 2 : x - w / 2 - mt / 2, vert ? y - w / 2 : y - h * .8, vert ? h : w + mt, vert ? w : h)) continue;
        const rot = f.rot ? ` transform="rotate(${f.rot} ${f1(X)} ${f1(Y)})"` : '';
        const ff = est === 'i' ? 'Georgia,serif' : 'system-ui,sans-serif', fst = est === 'i' ? ' font-style="italic"' : '', fw = est === 'b' ? ' font-weight="700"' : '';
        const glifo = f.t === 'monte' ? `<tspan fill="#7a5a34" font-size="${U(fs * .8)}">▲ </tspan>` : '';
        out.push(`<text x="${f1(X)}" y="${f1(Y)}" font-size="${U(fs)}" fill="${cor}" text-anchor="middle" font-family="${ff}"${fst}${fw} letter-spacing="${U(fs * ls)}" class="mv-t" stroke-width="${U(3)}"${rot}${f.k && c.bgToque ? ` data-f="${f.k}"` : ''}>${glifo}${esc(txt)}</text>`);
      }
      /* 4) cidades de fundo */
      for(const k in G.lugares){
        const g = G.lugares[k]; if(s < g.z || usados.has(k) || usados.has(norm(g.n))) continue;
        const [x, y, X, Y] = tela(g.ll); if(!dentro(x, y, 30)) continue;
        const fs = 11, w = g.n.length * fs * .55;
        if(!cabe(x - 3, y - 3, 6, 6)) continue;
        const ok = cabe(x + 7, y - fs * .75, w, fs * 1.2);
        const toq = c.bgToque ? ` class="bg-pt" data-b="${k}"` : ' pointer-events="none"';
        out.push(`<g${toq}>${c.bgToque ? `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${U(13)}" fill="transparent"/>` : ''}<circle cx="${f1(X)}" cy="${f1(Y)}" r="${U(2.8)}" fill="#5A4632" stroke="${COR.halo}" stroke-width="${U(1)}"/>${ok ? `<text x="${f1(X + 7 / s)}" y="${f1(Y + 3.8 / s)}" font-size="${U(fs)}" fill="#4A3A2A" font-family="system-ui,sans-serif" class="mv-t" stroke-width="${U(2.6)}">${esc(g.n)}</text>` : ''}</g>`);
      }
      /* lugares do estudo por cima de tudo */
      for(const {p, X, Y, lx, w, h, dy} of pts){
        const cls = ['place-pt', p.sel ? 'sel' : '', p.here ? 'here' : ''].filter(Boolean).join(' ');
        const ring = p.anel ? `<circle class="pr${p.anel === 2 ? ' forte' : ''}" cx="${f1(X)}" cy="${f1(Y)}" r="${U(c.grande ? 15 : 12)}"/>` : '';
        const cor = p.here || p.sel ? '#9E3324' : '#2A1E17';
        out.push(`<g class="${cls}" data-p="${p.k}" tabindex="0" role="button" aria-label="${esc(p.n)}"><circle cx="${f1(X)}" cy="${f1(Y)}" r="${U(c.grande ? 24 : 18)}" fill="transparent"/>${ring}<circle cx="${f1(X)}" cy="${f1(Y)}" r="${U(c.grande ? 7.5 : 5.5)}" fill="${cor}" stroke="#F6ECD3" stroke-width="${U(1.6)}"/>`
          + (p.mudo ? '' : `<rect x="${f1(lx / s + v.x)}" y="${f1((Y - (h / 2 - dy) / s))}" width="${U(w)}" height="${U(h)}" rx="${U(h / 2)}" fill="${p.sel ? '#9E3324' : '#F6ECD3'}" stroke="#2A1E1733" stroke-width="${U(.8)}"/><text x="${f1(lx / s + v.x + 8 / s)}" y="${f1(Y + (tam * .36 + dy) / s)}" font-size="${U(tam)}" fill="${p.sel ? '#F6ECD3' : '#2A1E17'}" font-family="system-ui,sans-serif" font-weight="${c.grande ? 700 : 600}">${esc(p.n)}</text>`) + `</g>`);
      }
      lb.innerHTML = out.join('');
    }

    /* ---- gestos ---- */
    const ptr = new Map(); let g0 = null, raf = 0, toqueAnt = 0, toqueXY = [0, 0];
    const xy = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const agenda = nomes => { if(raf) return; raf = requestAnimationFrame(() => { raf = 0; aplica(nomes); }); };
    const inicio = () => { const a = [...ptr.values()]; g0 = {v: {...st.v}, s: st.s, a: a.map(p => [...p]), t: Date.now()};
      if(a.length === 2) g0.d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1; };
    svg.addEventListener('pointerdown', e => { if(!st.v) return; ptr.set(e.pointerId, xy(e)); inicio(); st.arrasto = false; });
    svg.addEventListener('pointermove', e => {
      if(!ptr.has(e.pointerId) || !g0) return; ptr.set(e.pointerId, xy(e)); const a = [...ptr.values()];
      if(a.length === 1){ const dx = a[0][0] - g0.a[0][0], dy = a[0][1] - g0.a[0][1];
        if(!st.arrasto && Math.hypot(dx, dy) < 7) return;
        if(!st.arrasto){ st.arrasto = true; try { svg.setPointerCapture(e.pointerId); } catch(_){} root.classList.add('mv-mexe'); }
        st.v.x = g0.v.x - dx / st.s; st.v.y = g0.v.y - dy / st.s; agenda(false);
      } else if(a.length === 2 && g0.d){
        st.arrasto = true; root.classList.add('mv-mexe');
        const d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), m0 = [(g0.a[0][0] + g0.a[1][0]) / 2, (g0.a[0][1] + g0.a[1][1]) / 2], m = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2];
        const s2 = Math.max(SMIN, Math.min(SMAX, g0.s * d / g0.d)), mx = g0.v.x + m0[0] / g0.s, my = g0.v.y + m0[1] / g0.s;
        st.s = s2; st.v.w = st.bw / s2; st.v.h = st.bh / s2; st.v.x = mx - m[0] / s2; st.v.y = my - m[1] / s2; agenda(false);
      }
    });
    const fim = e => {
      if(!ptr.has(e.pointerId)) return; const p = ptr.get(e.pointerId); ptr.delete(e.pointerId);
      if(st.arrasto){ if(!ptr.size){ st.moveu = Date.now(); st.arrasto = false; root.classList.remove('mv-mexe'); aplica(true); } else inicio(); return; }
      if(!ptr.size && e.type === 'pointerup' && g0 && Date.now() - g0.t < 350){
        const ag = Date.now(); if(ag - toqueAnt < 320 && Math.hypot(p[0] - toqueXY[0], p[1] - toqueXY[1]) < 30 && !e.target.closest('.place-pt,.bg-pt')){ zoom(2, p[0], p[1]); aplica(true); toqueAnt = 0; st.moveu = ag; }
        else { toqueAnt = ag; toqueXY = p; }
      }
    };
    svg.addEventListener('pointerup', fim); svg.addEventListener('pointercancel', fim);
    svg.addEventListener('wheel', e => { if(!st.v) return; e.preventDefault(); const [x, y] = xy(e); zoom(Math.exp(-e.deltaY * .0016), x, y); agenda(false);
      clearTimeout(st.tw); st.tw = setTimeout(() => aplica(true), 140); }, {passive: false});
    /* toques: ignorados logo depois de arrastar (para não contar como resposta) */
    root.addEventListener('click', e => { if(Date.now() - st.moveu < 380){ e.stopPropagation(); e.preventDefault(); } }, true);
    svg.addEventListener('click', e => {
      const pt = e.target.closest('.place-pt'); if(pt){ e.stopPropagation(); if(st.cfg.aoTocar) st.cfg.aoTocar(pt.dataset.p, pt); return; }
      const bg = e.target.closest('.bg-pt'); if(bg && st.cfg.bgToque){ e.stopPropagation(); st.cfg.bgToque(bg.dataset.b); return; }
      const ft = e.target.closest('[data-f]'); if(ft && st.cfg.bgToque){ e.stopPropagation(); st.cfg.bgToque(ft.dataset.f); }
    });
    svg.addEventListener('keydown', e => { const pt = e.target.closest && e.target.closest('.place-pt');
      if(pt && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); if(st.cfg.aoTocar) st.cfg.aoTocar(pt.dataset.p, pt); } });
    /* botões */
    const cam = root.querySelector('.mv-cam'), bc = root.querySelector('[data-z="c"]');
    const marca = () => cam.querySelectorAll('[data-cam]').forEach(b => b.setAttribute('aria-pressed', !!st.cfg[b.dataset.cam]));
    root.querySelector('.mv-ctl').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; e.stopPropagation();
      const z = b.dataset.z; if(z === 'c'){ cam.hidden = !cam.hidden; bc.setAttribute('aria-expanded', !cam.hidden); marca(); return; }
      if(z === '0'){ ajusta(); return; }
      zoom(z === '+' ? 1.7 : 1 / 1.7, st.bw / 2, st.bh / 2); aplica(true);
      if(typeof sfx === 'function') try { sfx('tap'); } catch(_){} });
    cam.addEventListener('click', e => { const b = e.target.closest('[data-cam]'); if(!b) return; e.stopPropagation(); st.cfg[b.dataset.cam] = !st.cfg[b.dataset.cam]; marca(); desenha(); });
    root.addEventListener('pointerdown', e => { if(!cam.hidden && !e.target.closest('.mv-cam,.mv-ctl')){ cam.hidden = true; bc.setAttribute('aria-expanded', 'false'); } });

    /* tamanho */
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
      const bw = st.bw, bh = st.bh; if(!medir()) return;
      if(!st.fitado) { ajusta(); return; }
      if(Math.abs(bw - st.bw) < 1 && Math.abs(bh - st.bh) < 1) return;
      const cx = st.v.x + st.v.w / 2, cy = st.v.y + st.v.h / 2; st.v.w = st.bw / st.s; st.v.h = st.bh / st.s; st.v.x = cx - st.v.w / 2; st.v.y = cy - st.v.h / 2; aplica(true);
    }) : null;
    if(ro) ro.observe(svg);
    sobrepoe(); if(!ajusta()){ /* ainda sem tamanho: uma vista provisória, para os testes e para quem lê o viewBox */
      st.bw = 360; st.bh = 360; ajusta(); st.fitado = false; }

    const ctl = {
      root, svg,
      set(c2, refit){ Object.assign(st.cfg, c2); sobrepoe(); if(refit) ajusta(); else { tracos(); desenha(); } },
      ajusta, get s(){ return st.s; }, get v(){ return {...st.v}; },
      restaura(v){ if(!v || !medir()) return; st.s = st.bw / v.w; st.v = {x: v.x + (v.w - st.bw / st.s) / 2, y: v.y + v.h / 2 - st.bh / st.s / 2, w: st.bw / st.s, h: st.bh / st.s}; st.fitado = true; aplica(true); },
      vaiPara(ll, s){ if(!medir()) return; const [X, Y] = P(...ll); if(s) st.s = s; st.v.w = st.bw / st.s; st.v.h = st.bh / st.s; st.v.x = X - st.v.w / 2; st.v.y = Y - st.v.h / 2; aplica(true); }
    };
    host._mv = ctl; return ctl;
  }

  /* ---------- os mapas dos jogos e dos estudos (ARTE.MAPS) ---------- */
  function cfgDoJogo(key, o){
    const M = ARTE.MAPS[key], pontos = [], rotulos = [];
    const usa = new Set([o.at, o.hint, ...(o.route || []), ...(o.alvos || [])]);
    for(const k in M.places){ const p = M.places[k];
      if(p.region){ rotulos.push([p.n, p.ll, 1.1, '#6e5537']); continue; }
      const menor = p.minor && !o.todos && !usa.has(k);
      pontos.push({k, n: p.n, ll: p.ll, lado: p.side === 'l' ? 'l' : undefined, here: o.at === k, anel: o.semAnel || o.at === k || menor ? 0 : (o.hint === k ? 2 : 1), mudo: false, menor});
    }
    const rotas = o.route && o.route.length > 1 ? [{pts: o.route.map(k => M.places[k].ll), cor: '#9E3324', sw: o.grande ? 3.6 : 2.8, seta: false}] : [];
    return {pontos: pontos.filter(p => !p.menor), extra: pontos.filter(p => p.menor).map(p => p.ll), rotulos, rotas};
  }
  /* o jogo de rota e de mapa: o visor fica vivo entre um toque e outro */
  function jogo(G, key, o, aoTocar){
    const c = cfgDoJogo(key, {...o, grande: true});
    const vivo = G._mv && G._mv.key === key && G.contains(G._mv.root);
    if(vivo){ G._mv.set({...c, aoTocar}); return G._mv; }
    G.innerHTML = '';
    const mv = criar(G, {...c, aoTocar, cheio: true, grande: true, estradas: true, pad: {t: .13, r: .08, b: .36, l: .08}, zmax: 4.2, rotulo: 'Mapa da viagem'});
    mv.key = key; return mv;
  }
  /* mapas dentro da página do estudo: o HTML vem primeiro, o visor é montado depois */
  function marca(key, o){ return `<div class="mv-host" data-mapa="${esc(key)}" data-o="${esc(JSON.stringify(o || {}))}"></div>`; }
  function monta(raiz, aoTocar, aoFundo){
    raiz.querySelectorAll('.mv-host[data-mapa]').forEach(h => { if(h._mv) return;
      const key = h.dataset.mapa, o = JSON.parse(h.dataset.o || '{}'), c = cfgDoJogo(key, {...o, todos: true, semAnel: true});
      criar(h, {...c, aoTocar: aoTocar ? (k, el) => aoTocar(k, el, h) : null, bgToque: aoFundo ? k => aoFundo(k, h) : null, pad: {t: .08, r: .1, b: .08, l: .1}, zmax: 3.2, rotulo: 'Mapa do estudo'}); });
  }
  return {P, criar, jogo, marca, monta, cfgDoJogo, base, norm};
})();
window.MAPA = MAPA;
