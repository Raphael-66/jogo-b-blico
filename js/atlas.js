"use strict";
/* ATLAS BÍBLICO — a geografia da história da salvação, era por era.
   O mapa é um só (js/dados/geo.js, desenhado por js/mapa.js, com zoom): cada era abre na vista do mundo
   ou da terra e acrescenta os seus impérios, rotas e lugares. As fronteiras são aproximadas; o texto diz quando um lugar é discutido.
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

  const dentro = (v, ll) => ll[0] <= v[0] && ll[0] >= v[2] && ll[1] >= v[1] && ll[1] <= v[3];
  const lugares = (era, k) => era.lugares.filter(p => (p.m ?? 'w').includes(k) && LL[p.k]);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  return { LL, NM, lugares };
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
const TRIBOS_ERA = ['juizes', 'reino', 'reinos'];
function cfgEra(era, k){
  const LL = ATLAS.LL, D = AT.des, alvo = D && D.mostra && D.fila[D.n] ? D.fila[D.n][0] : null;
  const pontos = ATLAS.lugares(era, k).map(p => ({k: p.k, n: p.rot || p.n || ATLAS.NM[p.k], ll: LL[p.k], lado: p.lado, dy: p.dy, sel: AT.sel === p.k, anel: alvo === p.k ? 2 : 0}));
  const reg = (era.regioes || []).filter(r => r.m === k);
  const rotulos = [...reg.map(r => [r.n, r.lab, r.tam || 1.15, r.cor]), ...(((era.rotulos || {})[k]) || []).map(([t, ll, tam]) => [t, ll, tam || 1, '#6e5537'])];
  const rotas = (era.rotas || []).filter(r => r.m === k).map(r => ({pts: r.pts.map(p => typeof p === 'string' ? LL[p] : p), cor: r.cor || '#9E3324'}));
  return {vista: era.vista[k], pontos, rotulos, regioes: reg.map(r => ({pts: r.pts, cor: r.cor})), rotas, tribos: k === 't' && TRIBOS_ERA.includes(era.id)};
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
    <div class="atl-mapa">${tabs}<div class="atl-svgbox" id="atlSvg"></div>
      ${leg ? `<div class="atl-leg">${leg}</div>` : ''}
      <div class="lugar-info" id="atlInfo"${AT.sel ? '' : ' hidden'}></div>
      <div id="atlDesBox">${des}</div>
      <p class="hint atl-dica">Arraste para mover e use dois dedos (ou os botões + e −) para aproximar: os nomes de montes, rios, vales e cidades aparecem conforme o zoom. Toque num lugar para ler a ficha dele. O botão ≡ liga as estradas antigas e as doze tribos.${era.vista.w && era.vista.t ? ' Troque entre o mundo e a terra no alto do mapa.' : ''} Fronteiras aproximadas.</p></div>
    ${era.nota ? `<p class="hint atl-nota">${esc(era.nota)}</p>` : ''}
    <section class="atl-sec"><h3 class="serif">Linha do tempo</h3><ol class="atl-tl">${era.tempo.map(([q, t, r]) => `<li><b>${esc(q)}</b><span>${esc(t)}${r ? ` <span class="refv">${esc(r)}</span>` : ''}</span></li>`).join('')}</ol></section>
    <section class="atl-sec"><h3 class="serif">O mundo naquele tempo</h3><ul class="atl-fat">${era.fatores.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>
    <section class="atl-sec vers atl-cristo"><div class="kick">Cristo nesta era</div><p>${esc(era.cristo)}</p></section>
    <p class="read">${esc(era.ler)}</p>
    <div class="row atl-nav">${AT.i > 0 ? `<button class="btn ghost" id="atlAnt">‹ ${esc(E[AT.i - 1].curto)}</button>` : ''}${AT.i < E.length - 1 ? `<button class="btn" id="atlProx">${esc(E[AT.i + 1].curto)} ›</button>` : `<button class="btn" id="atlFim">Voltar aos estudos</button>`}</div>`;
  const chave = era.id + AT.k, vista = AT.mv && AT.mvKey === chave ? AT.mv.v : null;
  AT.mv = MAPA.criar($('#atlSvg'), {...cfgEra(era, AT.k), aoTocar: k => tocaAtlas(era, k), bgToque: k => fichaFundo(k), rotulo: 'Mapa: ' + era.n});
  AT.mvKey = chave; if(vista) AT.mv.restaura(vista);
  if(AT.sel) cartaoAtlas(era, AT.sel);
  ligaAtlas(era);
}
function cartaoAtlas(era, k){
  const p = era.lugares.find(x => x.k === k), box = $('#atlInfo'); if(!p || !box) return;
  box.hidden = false; box.innerHTML = FICHA.html(k, {n: p.n || ATLAS.NM[k], t: p.t, h: p.h, ref: p.ref}); FICHA.liga(box);
  box.classList.remove('abre'); void box.offsetWidth; box.classList.add('abre');
}
/* um monte, rio ou cidade do fundo do mapa */
function fichaFundo(k){
  const box = $('#atlInfo'); if(!box || (AT.des && AT.des.n < AT.des.fila.length)) return;
  const h = FICHA.html(k); if(!h) return; AT.sel = null; AT.mv.set({pontos: cfgEra(erasAtlas()[AT.i], AT.k).pontos});
  box.hidden = false; box.innerHTML = h; FICHA.liga(box); sfx('tap'); vib(10);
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
function ligaMapa(era){}
function tocaAtlas(era, k){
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
  AT.mv.set({pontos: cfgEra(era, AT.k).pontos}); cartaoAtlas(era, k);
}
window.__A = { ATLAS, abrirAtlas, AT, erasAtlas };
