"use strict";
/* FICHA — o cartão de um lugar: o que a Bíblia diz, o que a história sabe, em que estudos ele aparece,
   a linha do tempo, onde fica hoje (com a distância de Jerusalém), a altitude e a geografia.
   Dados: LUGARES (js/lugares.js) e LINFO (js/dados/lugares-info*.js). */
const FICHA = (() => {
  const JER = [31.78, 35.23];
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const LG = k => (typeof LUGARES !== 'undefined' && LUGARES[k]) || null;
  function info(k){ const L = window.LINFO || {}, a = (window.LALIAS || {})[k]; return Object.assign({}, a ? L[a] : {}, L[k] || {}); }
  const feat = k => window.GEO ? GEO.feat.find(f => f.k === k) : null;
  function mapsPlace(k){ if(typeof ARTE === 'undefined') return null; for(const m in ARTE.MAPS){ const p = ARTE.MAPS[m].places[k]; if(p) return p; } return null; }
  function coord(k){
    if(typeof ATLAS !== 'undefined' && ATLAS.LL[k]) return ATLAS.LL[k];
    if(window.GEO && GEO.lugares[k]) return GEO.lugares[k].ll;
    const f = feat(k); if(f) return f.ll; const m = mapsPlace(k); return m ? m.ll : null;
  }
  function nome(k){ const d = LG(k), i = info(k), f = feat(k), m = mapsPlace(k);
    return (d && d.n) || i.n || (window.GEO && GEO.lugares[k] && GEO.lugares[k].n) || (f && f.n) || (typeof ATLAS !== 'undefined' && ATLAS.NM[k]) || (m && m.n) || k; }
  function distancia(ll){
    const R = 6371, r = x => x * Math.PI / 180, [a1, o1] = JER, [a2, o2] = ll;
    const d = 2 * R * Math.asin(Math.sqrt(Math.sin(r(a2 - a1) / 2) ** 2 + Math.cos(r(a1)) * Math.cos(r(a2)) * Math.sin(r(o2 - o1) / 2) ** 2));
    if(d < 3) return 'Em Jerusalém ou ao lado dela.';
    const y = Math.sin(r(o2 - o1)) * Math.cos(r(a2)), x = Math.cos(r(a1)) * Math.sin(r(a2)) - Math.sin(r(a1)) * Math.cos(r(a2)) * Math.cos(r(o2 - o1));
    const b = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    const dir = ['ao norte', 'a nordeste', 'a leste', 'a sudeste', 'ao sul', 'a sudoeste', 'a oeste', 'a noroeste'][Math.round(b / 45) % 8];
    const km = d < 20 ? Math.round(d) : d < 100 ? Math.round(d / 5) * 5 : Math.round(d / 10) * 10;
    return `Cerca de ${km.toLocaleString('pt-BR')} km ${dir} de Jerusalém, em linha reta.`;
  }
  /* em que estudos o nome aparece (texto das cenas, títulos, fim e eventos) */
  let TXT = null;
  function textos(){
    if(TXT) return TXT; const C = (window.__T && __T.CAPS) || window.CAPS || [];
    TXT = C.filter(c => c && c.id && c.title).map(c => ({c, t: [c.title, c.endText || '', JSON.stringify(c.events || []),
      ...(c.scenes || []).map(s => [s.place || '', ...(s.beats || []).map(b => [b.nar || '', b.t || '', b.prompt || '', b.q || ''].join(' '))].join(' '))].join(' ')}));
    return TXT;
  }
  function estudos(k){
    const nomes = (info(k).busca || [nome(k).replace(/\s*\(.*\)/, '')]).filter(n => n && n.length > 1);
    if(!nomes.length) return [];
    const rx = new RegExp('(^|[^\\p{L}])(' + nomes.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}])', 'u');
    return textos().filter(x => rx.test(x.t)).map(x => x.c);
  }
  function html(k, o = {}){
    const d = LG(k) || {}, i = info(k), n = o.n || nome(k);
    const f = feat(k), ponto = !f || ['monte', 'lago'].includes(f.t) || (window.GEO && GEO.lugares[k]) || (typeof ATLAS !== 'undefined' && ATLAS.LL[k]);
    const b = o.t || d.biblia || i.b, h = o.h || d.hist || i.h, src = o.ref || d.src || i.src, ll = ponto ? coord(k) : null;
    if(!b && !h && !i.hoje && !i.tempo) return '';
    let s = `<h5 class="serif">${esc(n)}</h5>`;
    if(b) s += `<p><b>Na Bíblia:</b> ${esc(b)}</p>`;
    if(h) s += `<p><b>Na história:</b> ${esc(h)}</p>`;
    const est = estudos(k);
    if(est.length){ const mostra = est.slice(0, 6), tt = c => { const t = c.title.replace(/^[^:]+:\s*/, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
      s += `<div class="ficha-sec"><h6>Nos estudos (${est.length})</h6><div class="ficha-est">${mostra.map(c => `<button type="button" data-cap="${esc(c.id)}">${esc(tt(c))}<small>${esc(c.ref || '')}</small></button>`).join('')}</div>`
        + (est.length > mostra.length ? `<button type="button" class="ficha-mais" data-mais="${esc(k)}">Ver todos os ${est.length} estudos</button>` : '') + `</div>`; }
    if(i.tempo && i.tempo.length) s += `<div class="ficha-sec"><h6>Linha do tempo</h6><ol class="ficha-tl">${i.tempo.map(([q, t, r]) => `<li><b>${esc(q)}</b>${esc(t)}${r ? ` <span class="refv">${esc(r)}</span>` : ''}</li>`).join('')}</ol></div>`;
    const dados = [i.alt ? `<span>⛰ Altitude: ${esc(i.alt)}</span>` : '', ll ? `<span>📍 ${ll[0].toFixed(2)}° N, ${ll[1].toFixed(2)}° L</span>` : ''].join('');
    if(i.hoje || ll || i.geo) s += `<div class="ficha-sec"><h6>Hoje e a geografia</h6>${i.hoje ? `<p>${esc(i.hoje)}</p>` : ''}${ll && k !== 'jerusalem' ? `<p>${esc(distancia(ll))}</p>` : ''}${dados ? `<div class="ficha-dados">${dados}</div>` : ''}${i.geo ? `<p>${esc(i.geo)}</p>` : ''}</div>`;
    if(src) s += `<div class="src">${esc(src)}</div>`;
    return s;
  }
  function liga(box){
    box.querySelectorAll('[data-cap]').forEach(bt => bt.onclick = e => { e.stopPropagation(); try { initAudio(); } catch(_){} goCap(bt.dataset.cap, 0); });
    const m = box.querySelector('[data-mais]'); if(m) m.onclick = e => { e.stopPropagation(); const k = m.dataset.mais, est = estudos(k);
      box.querySelector('.ficha-est').innerHTML = est.map(c => `<button type="button" data-cap="${esc(c.id)}">${esc(c.title.replace(/^[^:]+:\s*/, ''))}<small>${esc(c.ref || '')}</small></button>`).join(''); m.remove(); liga(box); };
  }
  return {html, liga, estudos, coord, nome, distancia, info};
})();
window.FICHA = FICHA;
