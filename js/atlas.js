"use strict";
/* ATLAS BÍBLICO — a geografia da história da salvação, era por era.
   Dois mapas de base, desenhados uma vez: o MUNDO (do Mediterrâneo à Pérsia, da Ásia Menor à Arábia)
   e a TERRA (Canaã, de Dã a Berseba, com a Transjordânia). Cada era recorta o mapa que precisa e acrescenta
   os seus impérios, rotas e lugares. As fronteiras são aproximadas; o texto diz quando um lugar é discutido.
   Os dados das eras ficam em js/dados/atlas.js (window.ATLAS_ERAS). */

const ATLAS = (() => {
  /* ---------- coordenadas (lat, lon) e nomes ---------- */
  const LL = {
    ur:[30.96,46.10], hara:[36.87,39.03], damasco:[33.51,36.29], mari:[34.55,40.89], babilonia:[32.54,44.42], ninive:[36.36,43.15],
    assur:[35.46,43.26], carquemis:[36.83,38.01], qarqar:[35.73,36.33], ribla:[34.43,36.58], goza:[36.83,40.07], quebar:[32.13,45.23],
    susa:[32.19,48.26], persepolis:[29.93,52.89], ecbatana:[34.80,48.52], sardes:[38.49,28.04], elefantina:[24.08,32.89], tema:[27.63,38.55],
    pela:[40.76,22.52], atenas:[37.97,23.72], isso:[36.84,36.20], alexandria:[31.20,29.92], antioquia:[36.20,36.16], roma:[41.90,12.50],
    hattusa:[40.02,34.62], tebas:[25.70,32.64], saba:[15.42,45.33], tifsa:[35.90,38.40], eziom:[29.55,34.97],
    menfis:[29.85,31.25], om:[30.13,31.31], ramesses:[30.80,31.83], pitom:[30.55,31.96], sucote:[30.55,32.10], mar:[30.25,32.45],
    mara:[29.45,33.02], elim:[29.15,33.12], sinai:[28.54,33.97], cades:[30.65,34.42], hor:[30.32,35.41], nebo:[31.77,35.73], midia:[28.20,35.10],
    tafnes:[30.86,32.17], gaza:[31.50,34.46], tiro:[33.27,35.20], sidom:[33.56,35.37], jope:[32.05,34.75],
    jerusalem:[31.78,35.23], belem:[31.70,35.20], hebrom:[31.53,35.10], berseba:[31.24,34.79], gerar:[31.38,34.60], siquem:[32.21,35.28],
    betel:[31.93,35.22], ai:[31.92,35.26], gibeao:[31.85,35.18], gibea:[31.82,35.23], mispa:[31.88,35.22], jerico:[31.87,35.44],
    sodoma:[31.05,35.45], peniel:[32.18,35.67], dota:[32.42,35.24], hazor:[33.02,35.57], silo:[32.06,35.29], megido:[32.59,35.18],
    tabor:[32.69,35.39], harode:[32.55,35.36], zora:[31.77,34.98], da:[33.25,35.65], laquis:[31.56,34.85], samaria:[32.28,35.20],
    jezreel:[32.56,35.33], carmelo:[32.73,35.05], engedi:[31.46,35.39], ela:[31.69,34.96], gilboa:[32.47,35.42], gate:[31.70,34.85],
    raba:[31.95,35.93], modin:[31.93,34.99], emaus:[31.84,34.99], qumran:[31.74,35.46], nazare:[32.70,35.30], cesareia:[32.50,34.89],
    herodium:[31.67,35.24], dibom:[31.50,35.78]
  };
  const NM = {
    ur:'Ur', hara:'Harã', damasco:'Damasco', mari:'Mari', babilonia:'Babilônia', ninive:'Nínive', assur:'Assur', carquemis:'Carquêmis',
    qarqar:'Qarqar', ribla:'Ribla', goza:'Gozã', quebar:'Rio Quebar (Nipur)', susa:'Susã', persepolis:'Persépolis', ecbatana:'Ecbátana (Acmetá)',
    sardes:'Sardes', elefantina:'Elefantina', tema:'Tema', pela:'Pela (Macedônia)', atenas:'Atenas', isso:'Isso', alexandria:'Alexandria',
    antioquia:'Antioquia', roma:'Roma', hattusa:'Hatusa', tebas:'Tebas', saba:'Sabá', tifsa:'Tifsa', eziom:'Eziom-Geber', menfis:'Mênfis (Nofe)',
    om:'Om', ramesses:'Ramessés', pitom:'Pitom', sucote:'Sucote', mar:'Mar Vermelho', mara:'Mara', elim:'Elim', sinai:'Monte Sinai',
    cades:'Cades-Barneia', hor:'Monte Hor', nebo:'Monte Nebo', midia:'Midiã', tafnes:'Tafnes', gaza:'Gaza', tiro:'Tiro', sidom:'Sidom',
    jope:'Jope', jerusalem:'Jerusalém', belem:'Belém', hebrom:'Hebrom', berseba:'Berseba', gerar:'Gerar', siquem:'Siquém', betel:'Betel',
    ai:'Ai', gibeao:'Gibeão', gibea:'Gibeá', mispa:'Mispa', jerico:'Jericó', sodoma:'Sodoma', peniel:'Peniel', dota:'Dotã', hazor:'Hazor',
    silo:'Siló', megido:'Megido', tabor:'Monte Tabor', harode:'Fonte de Harode', zora:'Zorá', da:'Dã', laquis:'Laquis', samaria:'Samaria',
    jezreel:'Jezreel', carmelo:'Monte Carmelo', engedi:'En-Gedi', ela:'Vale de Elá', gilboa:'Monte Gilboa', gate:'Gate', raba:'Rabá',
    modin:'Modin', emaus:'Emaús', qumran:'Qumran', nazare:'Nazaré', cesareia:'Cesareia', herodium:'Heródio', dibom:'Dibom'
  };

  const L = (P, pts) => pts.map((p, i) => { const [x, y] = P(...p); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('');
  const agua = '#9DB7C4', rio = '#6f9db0', tinta = '#3e5866';

  /* ---------- o mundo: de 8° a 63° de longitude, de 46° a 14° de latitude ---------- */
  const MUNDO = {
    w: 933, h: 640,
    proj: (lat, lon) => [(lon - 8) * 16.96, (46 - lat) * 20],
    draw(P, sc){
      let s = '';
      const mares = [
        /* Mar Grande (Mediterrâneo), com o Adriático e o Egeu */
        [[44.4,7],[44.4,8.9],[44.0,10.2],[43.0,10.5],[42.4,11.2],[41.73,12.28],[41.2,13.6],[40.8,14.2],[40.0,15.6],[39.0,16.1],[38.0,15.7],[38.9,16.6],
         [39.9,16.8],[40.4,17.2],[39.8,18.36],[40.15,18.5],[40.64,17.94],[41.12,16.87],[41.9,16.1],[43.6,13.5],[44.06,12.57],[45.4,12.3],[45.65,13.77],
         [44.8,13.9],[43.5,16.4],[42.65,18.1],[41.3,19.45],[40.45,19.5],[39.6,20.1],[38.95,20.75],[38.25,21.7],[37.6,21.4],[36.7,21.9],[36.4,22.5],
         [36.45,23.2],[37.57,22.8],[37.35,23.5],[37.94,23.64],[37.65,24.03],[38.4,24.1],[39.35,22.95],[40.63,22.94],[40.0,23.8],[40.93,24.4],
         [40.85,25.87],[40.2,26.4],[39.95,26.2],[39.3,26.7],[38.4,27.1],[37.94,27.34],[37.53,27.28],[37.03,27.43],[36.85,28.27],[36.62,29.1],
         [36.2,29.6],[36.88,30.7],[36.54,32.0],[36.02,32.8],[36.37,33.93],[36.8,34.63],[36.8,34.9],[36.58,36.17],[36.1,35.9],[35.52,35.78],
         [34.9,35.87],[34.45,35.82],[34.12,35.65],[33.9,35.48],[33.56,35.37],[33.27,35.2],[32.92,35.07],[32.83,34.97],[32.5,34.89],[32.05,34.75],
         [31.8,34.63],[31.5,34.45],[31.13,33.8],[31.04,32.55],[31.26,32.3],[31.5,31.85],[31.45,30.4],[31.2,29.9],[31.35,27.24],[32.08,23.96],
         [32.77,22.64],[32.12,20.07],[30.75,20.2],[31.2,16.6],[32.37,15.1],[32.9,13.18],[33.88,10.1],[34.74,10.76],[35.77,10.83],[37.08,11.04],
         [36.8,10.2],[37.27,9.87],[36.9,7.0]],
        /* Mar Negro e Mar de Mármara */
        [[41.25,29.1],[42.5,27.5],[43.2,27.95],[44.17,28.65],[45.2,29.7],[46.5,30.7],[46.5,33.0],[45.4,32.5],[44.6,33.5],[44.5,34.2],[45.3,36.5],
         [44.7,37.8],[43.6,39.7],[43.0,41.0],[41.6,41.6],[41.0,39.7],[41.3,36.3],[42.0,35.2],[41.45,31.8],[41.1,30.6]],
        [[40.4,26.7],[40.95,27.5],[41.0,28.97],[40.75,29.9],[40.4,29.1],[40.35,27.8],[40.15,26.4]],
        /* Mar Cáspio */
        [[46.5,48.7],[45.0,47.4],[42.98,47.5],[42.06,48.3],[40.45,50.35],[39.0,49.0],[38.43,48.87],[37.47,49.46],[36.65,51.5],[36.7,52.65],
         [36.8,54.0],[38.0,53.9],[40.0,53.0],[41.5,52.6],[42.5,52.5],[43.65,51.17],[44.6,50.3],[45.5,51.5],[46.5,52.5]],
        /* Mar Vermelho, golfos de Suez e de Ácaba */
        [[29.97,32.55],[29.6,32.35],[29.1,32.65],[28.35,33.1],[27.25,33.83],[26.75,33.95],[26.1,34.28],[25.07,34.9],[23.95,35.48],[22.0,36.8],
         [20.0,37.3],[18.0,38.5],[15.6,39.45],[13.5,41.5],[13.5,43.3],[14.8,42.95],[16.9,42.55],[19.13,41.08],[20.15,40.27],[21.5,39.17],[22.8,39.03],
         [24.09,38.06],[25.02,37.26],[26.23,36.45],[27.35,35.7],[28.0,34.8],[28.6,34.82],[29.0,34.86],[29.5,35.0],[29.55,34.95],[29.0,34.66],
         [28.5,34.5],[27.9,34.33],[27.73,34.25],[28.24,33.62],[28.9,33.18],[29.59,32.7]],
        /* Golfo Pérsico, golfo de Omã e mar da Arábia */
        [[30.05,48.6],[29.4,48.0],[28.4,48.5],[27.0,49.65],[26.43,50.1],[25.0,50.6],[24.8,50.85],[25.8,51.0],[26.15,51.25],[25.3,51.55],[24.6,51.6],
         [24.2,52.6],[24.45,54.37],[25.27,55.3],[25.8,55.95],[26.38,56.35],[25.6,56.27],[23.6,58.6],[22.5,59.8],[21.0,59.0],[19.6,57.7],[17.0,54.1],
         [15.3,52.0],[14.53,49.13],[13.5,47.0],[13.5,64],[25.2,64],[25.3,60.6],[25.65,57.8],[27.18,56.27],[26.55,54.9],[27.8,52.06],[28.97,50.83],
         [30.05,50.16],[30.25,49.0]]
      ];
      for(const m of mares) s += `<path d="${L(P, m)}Z" fill="${agua}"/>`;
      const ilhas = [
        [[38.27,15.65],[38.1,13.36],[37.8,12.44],[37.65,12.6],[37.27,13.58],[37.06,14.25],[36.69,15.13],[37.07,15.29],[37.5,15.09]],
        [[41.25,9.2],[40.9,8.2],[39.9,8.4],[39.0,8.4],[39.2,9.1],[39.2,9.6],[40.0,9.7],[40.9,9.7]],
        [[43.0,9.4],[42.55,8.75],[41.92,8.73],[41.4,9.2],[42.0,9.5],[42.7,9.45]],
        [[35.5,23.6],[35.5,24.1],[35.35,25.1],[35.2,26.3],[35.0,26.2],[34.92,24.9],[35.2,23.6]],
        [[35.2,32.3],[35.35,33.0],[35.68,34.58],[35.12,33.94],[34.65,33.0],[34.77,32.42]],
        [[36.45,27.75],[36.1,28.25],[35.9,27.8]], [[38.2,26.0],[38.6,25.85],[38.45,26.15]], [[39.2,26.0],[39.35,26.6],[38.95,26.4]]
      ];
      const terra = '#E6D3A6';
      for(const i of ilhas) s += `<path d="${L(P, i)}Z" fill="${terra}"/>`;
      const rios = [
        [[31.45,31.8],[30.6,31.25],[30.05,31.25],[29.07,31.1],[28.1,30.75],[27.18,31.18],[26.56,31.7],[26.16,32.72],[25.7,32.64],[24.09,32.9],[22.34,31.6],[20.0,30.4],[17.5,33.9],[15.6,32.5],[13.5,32.6]],
        [[31.45,30.4],[30.6,31.25]],
        [[39.0,39.6],[38.2,38.6],[37.6,38.4],[36.6,38.3],[35.9,39.0],[35.0,40.4],[34.4,40.9],[33.4,43.3],[32.6,44.0],[31.6,45.2],[30.96,46.0],[30.6,47.4],[30.05,48.4]],
        [[38.0,40.2],[37.4,42.4],[36.34,43.13],[35.0,43.5],[33.3,44.4],[32.5,45.8],[31.3,47.2],[30.8,47.5]],
        [[33.25,35.65],[32.82,35.59],[32.4,35.56],[31.77,35.55]]
      ];
      rios.forEach((r, i) => s += `<path d="${L(P, r)}" stroke="${rio}" stroke-width="${(i === 4 ? 1.2 : 2.6) * sc}" fill="none" stroke-linejoin="round"/>`);
      const [dx, dy] = P(31.45, 35.5); s += `<ellipse cx="${dx}" cy="${dy}" rx="${2.4}" ry="${7}" fill="${agua}"/>`;
      return s;
    },
    rotulos: [
      ['Mar Grande', [34.3,20.5], 1.3], ['Mar Negro', [43.4,34.5], 1.2], ['Mar Cáspio', [41.0,51.0], 1.0], ['Mar Vermelho', [20.5,38.6], 1.0, 58],
      ['Golfo Pérsico', [26.9,51.4], .9, 30], ['Mar da Arábia', [17.0,60.0], 1.0], ['Nilo', [26.6,31.0], .9], ['Eufrates', [35.2,40.0], .85, 32],
      ['Tigre', [34.3,44.2], .85, 60]
    ]
  };

  /* ---------- a terra: Canaã e a Transjordânia, de 33,65° a 29,4° N ---------- */
  const TERRA = {
    w: 389, h: 638,
    proj: (lat, lon) => [(lon - 33.85) * 127.6, (33.65 - lat) * 150],
    draw(P, sc){
      let s = '';
      s += `<path d="${L(P, [[34.0,35.55],[33.56,35.37],[33.27,35.2],[33.08,35.1],[32.92,35.07],[32.83,34.97],[32.72,34.95],[32.5,34.89],[32.05,34.75],[31.8,34.63],
        [31.5,34.45],[31.32,34.24],[31.13,33.8],[31.05,33.3],[31.0,33.0],[34.0,33.0]])}Z" fill="${agua}"/>`;
      s += `<path d="${L(P, [[29.0,34.66],[29.3,34.78],[29.55,34.95],[29.5,35.0],[29.2,34.9],[29.0,34.86],[28.6,34.85],[28.6,34.6]])}Z" fill="${agua}"/>`;
      s += `<path d="${L(P, [[31.78,35.52],[31.7,35.46],[31.46,35.40],[31.2,35.39],[31.03,35.42],[31.1,35.5],[31.3,35.53],[31.5,35.57],[31.7,35.58]])}Z" fill="${agua}"/>`;
      const [gx, gy] = P(32.82, 35.59); s += `<ellipse cx="${gx}" cy="${gy}" rx="8.3" ry="14" fill="${agua}"/>`;
      const [hx, hy] = P(33.08, 35.61); s += `<ellipse cx="${hx}" cy="${hy}" rx="3" ry="4" fill="${agua}"/>`;
      const rios = [
        [[33.25,35.65],[33.08,35.61],[32.9,35.61]], [[32.71,35.57],[32.55,35.56],[32.4,35.56],[32.1,35.53],[31.9,35.54],[31.78,35.55]],
        [[32.32,35.9],[32.22,35.75],[32.15,35.56]], [[31.45,35.95],[31.46,35.75],[31.47,35.58]], [[32.55,35.30],[32.68,35.13],[32.80,35.05]],
        [[30.5,33.95],[31.13,33.8]], [[32.75,35.95],[32.68,35.75],[32.64,35.58]]
      ];
      rios.forEach((r, i) => s += `<path d="${L(P, r)}" stroke="${rio}" stroke-width="${(i < 2 ? 2.6 : 1.5) * sc}" fill="none" stroke-linejoin="round"/>`);
      return s;
    },
    rotulos: [
      ['Mar Grande', [31.95,34.5], 1.0, -70], ['Mar Salgado', [31.35,35.49], .8, 90], ['Mar da Galileia', [32.8,35.8], .7], ['Jordão', [32.25,35.66], .75, 82],
      ['Monte Hermom', [33.36,35.98], .75], ['Neguebe', [30.75,34.85], 1.0], ['Jaboque', [32.31,35.92], .7], ['Arnom', [31.39,35.85], .7]
    ]
  };
  const BASE = {w: MUNDO, t: TERRA};

  /* ---------- montagem do mapa de uma era ---------- */
  function svg(era, k, o = {}){
    const B = BASE[k], P = B.proj, v = era.vista[k];
    const [x0, y0] = P(v[0], v[1]), [x1, y1] = P(v[2], v[3]), vw = x1 - x0, vh = y1 - y0, sc = vw / 360;
    const fs = n => (n * sc).toFixed(1);
    let s = `<svg class="atl-svg" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${vw.toFixed(0)} ${vh.toFixed(0)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa: ${esc(era.n)}">`;
    s += `<defs><marker id="seta-${k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="${4}" markerHeight="${4}" orient="auto"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>`;
    s += `<rect x="${x0 - 50}" y="${y0 - 50}" width="${vw + 100}" height="${vh + 100}" fill="#E6D3A6"/>`;
    /* impérios e reinos: por baixo da água, para que o litoral recorte as manchas */
    for(const r of (era.regioes || []).filter(r => r.m === k)) s += `<path class="reg" d="${L(P, r.pts)}Z" fill="${r.cor}" fill-opacity=".2" stroke="${r.cor}" stroke-opacity=".7" stroke-width="${fs(1.6)}" stroke-dasharray="${fs(6)} ${fs(4)}"/>`;
    s += B.draw(P, sc);
    const texto = (t, ll, tam, rot, cor, it) => { const [x, y] = P(...ll);
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs(12 * tam)}" fill="${cor}" text-anchor="middle" font-family="${it ? 'Georgia,serif' : 'system-ui'}"${it ? ' font-style="italic"' : ''}${rot ? ` transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})"` : ''} paint-order="stroke" stroke="${it ? '#E6D3A6' : 'none'}" stroke-width="${fs(3)}">${esc(t)}</text>`; };
    for(const [t, ll, tam, rot] of B.rotulos) if(dentro(v, ll)) s += texto(t, ll, tam, rot, tinta, false);
    for(const r of (era.regioes || []).filter(r => r.m === k)) s += texto(r.n, r.lab, r.tam || 1.15, 0, r.cor, true);
    for(const [t, ll, tam] of ((era.rotulos || {})[k] || [])) s += texto(t, ll, tam || 1, 0, '#6e5537', true);
    /* rotas */
    for(const r of (era.rotas || []).filter(r => r.m === k)){
      const pts = r.pts.map(p => typeof p === 'string' ? LL[p] : p);
      s += `<path class="rota" d="${L(P, pts)}" stroke="${r.cor || '#9E3324'}" stroke-width="${fs(2.6)}" stroke-dasharray="${fs(7)} ${fs(5)}" fill="none" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#seta-${k})"/>`;
    }
    /* lugares */
    for(const p of lugares(era, k)){
      const [x, y] = P(...LL[p.k]), nome = p.rot || p.n || NM[p.k], w = (nome.length * 6.9 + 14) * sc, h = 20 * sc, alvo = o.alvo === p.k, sel = o.sel === p.k;
      const esq = p.lado === 'l' || (p.lado !== 'r' && x + 10 * sc + w > x0 + vw - 4 * sc), dy = (p.dy || 0) * sc;
      const lx = esq ? x - 10 * sc - w : x + 10 * sc;
      s += `<g class="place-pt${sel ? ' sel' : ''}" data-p="${p.k}" tabindex="0" role="button" aria-label="${esc(nome)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${fs(18)}" fill="transparent"/>`
        + (alvo ? `<circle class="pr" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${fs(12)}"/>` : '')
        + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${fs(5.5)}" fill="${sel ? '#9E3324' : '#2A1E17'}" stroke="#F6ECD3" stroke-width="${fs(1.5)}"/>`
        + `<rect x="${lx.toFixed(1)}" y="${(y - h / 2 + dy).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="${sel ? '#9E3324' : '#F6ECD3'}" stroke="#2A1E1733" stroke-width="${fs(.8)}"/>`
        + `<text x="${(lx + 7 * sc).toFixed(1)}" y="${(y + 4.2 * sc + dy).toFixed(1)}" font-size="${fs(12)}" fill="${sel ? '#F6ECD3' : '#2A1E17'}" font-family="system-ui" font-weight="600">${esc(nome)}</text></g>`;
    }
    const [nx, ny] = [x1 - 18 * sc, y1 - 14 * sc];
    s += `<path d="M${nx - 6 * sc} ${ny - 4 * sc}l${6 * sc} ${-12 * sc}l${6 * sc} ${12 * sc}" stroke="#2A1E17" stroke-width="${fs(1.6)}" fill="none"/><text x="${nx}" y="${ny + 8 * sc}" font-size="${fs(11)}" text-anchor="middle" font-family="system-ui" fill="#2A1E17">N</text>`;
    return s + `</svg>`;
  }
  const dentro = (v, ll) => ll[0] <= v[0] && ll[0] >= v[2] && ll[1] >= v[1] && ll[1] <= v[3];
  const lugares = (era, k) => era.lugares.filter(p => (p.m ?? 'w').includes(k) && LL[p.k]);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  return { LL, NM, MUNDO, TERRA, svg, lugares };
})();

/* ---------- a tela do atlas ---------- */
const AT = {i: 0, k: 'w', sel: null, des: null};
function erasAtlas(){ return window.ATLAS_ERAS || []; }
function abrirAtlas(i){
  try { initAudio(); setCue('alianca'); } catch(e){}
  if(Number.isInteger(i)) AT.i = Math.max(0, Math.min(i, erasAtlas().length - 1));
  const era = erasAtlas()[AT.i]; AT.k = era.vista.w ? 'w' : 't'; AT.sel = null; AT.des = null;
  show('atlas'); desenhaAtlas(); $('#atlas').scrollTop = 0;
}
function desenhaAtlas(){
  const E = erasAtlas(), era = E[AT.i], feitos = S.atlas || {};
  const chips = E.map((e, i) => `<button class="atl-era${i === AT.i ? ' sel' : ''}${feitos[e.id] ? ' feito' : ''}" data-era="${i}" aria-pressed="${i === AT.i}"><b>${i + 1}</b><span>${esc(e.curto)}</span><small>${esc(e.quando)}</small></button>`).join('');
  const tabs = era.vista.w && era.vista.t ? `<div class="atl-tabs" role="tablist"><button class="chip${AT.k === 'w' ? ' sel' : ''}" data-k="w" role="tab" aria-selected="${AT.k === 'w'}">O mundo</button><button class="chip${AT.k === 't' ? ' sel' : ''}" data-k="t" role="tab" aria-selected="${AT.k === 't'}">A terra</button></div>` : '';
  const leg = [...(era.regioes || []).filter(r => r.m === AT.k).map(r => `<span><i style="background:${r.cor}"></i>${esc(r.n)}</span>`),
    ...(era.rotas || []).filter(r => r.m === AT.k).map(r => `<span><i class="rt" style="border-color:${r.cor || '#9E3324'}"></i>${esc(r.n)}</span>`)].join('');
  const des = AT.des ? desafioTxt(era) : `<button class="btn ghost atl-desbtn" id="atlDes">${feitos[era.id] ? '✓ Desafio feito · fazer de novo' : 'Desafio: encontre no mapa'}</button>`;
  $('#atlBody').innerHTML = `
    <div class="atl-strip" role="tablist" aria-label="Eras">${chips}</div>
    <div class="ehead"><span class="kick">Era ${AT.i + 1} de ${E.length} · ${esc(era.quando)}</span><h2 class="serif">${esc(era.n)}</h2><p class="eref">${esc(era.ref)}</p></div>
    <p class="atl-resumo">${esc(era.resumo)}</p>
    <div class="atl-mapa">${tabs}<div class="atl-svgbox" id="atlSvg">${ATLAS.svg(era, AT.k, {sel: AT.sel, alvo: AT.des && AT.des.mostra ? AT.des.fila[AT.des.n][0] : null})}</div>
      ${leg ? `<div class="atl-leg">${leg}</div>` : ''}
      <div class="lugar-info" id="atlInfo"${AT.sel ? '' : ' hidden'}></div>
      <div id="atlDesBox">${des}</div>
      <p class="hint atl-dica">Toque num lugar para ler o que a Bíblia e a história dizem dele.${era.vista.w && era.vista.t ? ' Troque entre o mundo e a terra no alto do mapa.' : ''} Fronteiras aproximadas.</p></div>
    ${era.nota ? `<p class="hint atl-nota">${esc(era.nota)}</p>` : ''}
    <section class="atl-sec"><h3 class="serif">Linha do tempo</h3><ol class="atl-tl">${era.tempo.map(([q, t, r]) => `<li><b>${esc(q)}</b><span>${esc(t)}${r ? ` <span class="refv">${esc(r)}</span>` : ''}</span></li>`).join('')}</ol></section>
    <section class="atl-sec"><h3 class="serif">O mundo naquele tempo</h3><ul class="atl-fat">${era.fatores.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>
    <section class="atl-sec vers atl-cristo"><div class="kick">Cristo nesta era</div><p>${esc(era.cristo)}</p></section>
    <p class="read">${esc(era.ler)}</p>
    <div class="row atl-nav">${AT.i > 0 ? `<button class="btn ghost" id="atlAnt">‹ ${esc(E[AT.i - 1].curto)}</button>` : ''}${AT.i < E.length - 1 ? `<button class="btn" id="atlProx">${esc(E[AT.i + 1].curto)} ›</button>` : `<button class="btn" id="atlFim">Voltar aos estudos</button>`}</div>`;
  if(AT.sel) cartaoAtlas(era, AT.sel);
  ligaAtlas(era);
}
function cartaoAtlas(era, k){
  const p = era.lugares.find(x => x.k === k), d = (typeof LUGARES !== 'undefined' && LUGARES[k]) || {}, box = $('#atlInfo'); if(!p || !box) return;
  box.hidden = false;
  box.innerHTML = `<h5 class="serif">${esc(p.n || ATLAS.NM[k])}</h5><p><b>Na Bíblia:</b> ${esc(p.t || d.biblia || '')}</p>${p.h || d.hist ? `<p><b>Na história:</b> ${esc(p.h || d.hist)}</p>` : ''}<div class="src">${esc(p.ref || d.src || '')}</div>`;
  box.classList.remove('abre'); void box.offsetWidth; box.classList.add('abre');
}
function desafioTxt(era){
  const D = AT.des;
  if(D.n >= D.fila.length) return `<div class="atl-desafio ok"><b>Desafio concluído!</b> ${D.err ? `${D.err} toque(s) errado(s) no caminho.` : 'Sem nenhum erro.'}<div class="row" style="margin:8px 0 0"><button class="btn ghost" id="atlDesSai">Explorar o mapa</button></div></div>`;
  const [k, q] = D.fila[D.n];
  return `<div class="atl-desafio"><span class="kick">Desafio ${D.n + 1} de ${D.fila.length}</span><p class="serif">${esc(q)}</p><p class="hint" id="atlDesMsg">${D.msg ? esc(D.msg) : 'Toque no lugar certo no mapa.'}</p></div>`;
}
function ligaAtlas(era){
  const B = $('#atlBody');
  B.querySelectorAll('[data-era]').forEach(b => b.onclick = () => { sfx('pagina'); abrirAtlas(+b.dataset.era); });
  B.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { AT.k = b.dataset.k; AT.sel = null; if(AT.des) AT.des.msg = ''; sfx('tap'); redesenhaMapa(era); });
  const sel = B.querySelector('.atl-era.sel'); if(sel) sel.scrollIntoView({block: 'nearest', inline: 'center'});
  ligaMapa(era);
  const dB = $('#atlDes'); if(dB) dB.onclick = () => {
    AT.des = {fila: era.desafio.slice(), n: 0, err: 0, msg: '', mostra: false}; AT.sel = null; sfx('tap'); vaiParaAlvo(era); desenhaAtlas();
    $('#atlSvg').scrollIntoView({block: 'center', behavior: 'smooth'}); };
  const sai = $('#atlDesSai'); if(sai) sai.onclick = () => { AT.des = null; desenhaAtlas(); };
  const a = $('#atlAnt'); if(a) a.onclick = () => abrirAtlas(AT.i - 1);
  const p = $('#atlProx'); if(p) p.onclick = () => abrirAtlas(AT.i + 1);
  const f = $('#atlFim'); if(f) f.onclick = () => openMenu();
}
/* o desafio troca para o mapa onde o lugar aparece */
function vaiParaAlvo(era){ const D = AT.des; if(!D || D.n >= D.fila.length) return; const m = D.fila[D.n][2]; if(m && era.vista[m]) AT.k = m; }
function redesenhaMapa(era){ desenhaAtlas(); }
function ligaMapa(era){
  const box = $('#atlSvg');
  const toca = pt => {
    const k = pt.dataset.p;
    if(AT.des && AT.des.n < AT.des.fila.length){
      const D = AT.des, alvo = D.fila[D.n][0];
      if(k === alvo){ D.n++; D.e = 0; D.msg = ''; D.mostra = false; sfx('choice'); vib(15); AT.sel = k;
        if(D.n >= D.fila.length){ S.atlas = {...(S.atlas || {}), [era.id]: Date.now()}; save(); }
        else vaiParaAlvo(era);
        desenhaAtlas(); return; }
      D.err++; D.e = (D.e || 0) + 1; D.msg = `Ainda não: isso é ${ATLAS.NM[k]}.` + (D.e >= 2 ? ' O lugar certo está piscando.' : ''); D.mostra = D.e >= 2; sfx('wrong'); vib(30);
      AT.sel = k; desenhaAtlas(); return;
    }
    AT.sel = k; sfx('tap'); vib(10);
    box.innerHTML = ATLAS.svg(era, AT.k, {sel: k}); ligaMapa(era); cartaoAtlas(era, k);
  };
  box.querySelectorAll('.place-pt').forEach(pt => {
    pt.addEventListener('click', e => { e.stopPropagation(); toca(pt); });
    pt.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toca(pt); } });
  });
}
window.__A = { ATLAS, abrirAtlas, AT, erasAtlas };
