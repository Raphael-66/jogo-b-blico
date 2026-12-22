"use strict";
/* ESTUDO BÍBLICO INTERATIVO — cada capítulo vira um estudo em quatro passos:
   1. Observar: o texto, cena por cena (com a gravura da cena), os registros de história e teologia
      e exercícios sobre o que o texto diz. Leitura no próprio ritmo, sem tocar para avançar.
   2. Interpretar: perguntas com comentário e comparação de passagens (CAP.estudo).
   3. Cristo nesta passagem.
   4. Aplicar e guardar: perguntas com resposta no caderno, versículo e linha do tempo.
   A ARC é o texto de referência: o estudo pede a leitura na Bíblia da pessoa; aqui entram só citações curtas. */

const ESTUDOS = window.ESTUDOS || {};
let EST = null;   // estado do estudo aberto: {cap, n}

function abrirEstudo(id, aosPoucos){
  const c = capById(id); if(!c) return openMenu();
  calaEstudo();
  CAP = c; S.cap = id; S.scene = 0; save();
  corrida = {ok: 0, tot: 0}; trilha = {ini: Date.now(), desafios: []};
  const est = EST = {cap: c, n: 0};
  try { setCue(c.scenes[0].cue || 'titulo'); } catch(e){}
  show('estudo'); $('#estudo').scrollTop = 0; if($('#eProg')) $('#eProg').style.width = '0';
  $('#estTit').textContent = `${c.num}. ${c.title}`;
  const h = htmlEstudo(c), k = h.indexOf(CORTE), body = $('#estBody');
  if(!aosPoucos || k < 0){ body.innerHTML = h; ligaEstudo(c); return; }
  /* no toque, a primeira cena aparece logo; o resto da página entra depois da primeira pintura */
  body.innerHTML = h.slice(0, k);
  requestAnimationFrame(() => setTimeout(() => {
    if(EST !== est || !body.querySelector('#p-obs')) return;
    const resto = h.slice(k + CORTE.length), f = resto.indexOf('</section>');
    body.querySelector('#p-obs').insertAdjacentHTML('beforeend', resto.slice(0, f));
    body.insertAdjacentHTML('beforeend', resto.slice(f + 10)); ligaEstudo(c);
  }));
}
const CORTE = '<!--corte-->';

/* ---------- montagem ---------- */
/* cada gravura é um svg separado na mesma página: os ids (gradientes, filtros) ganham sufixo para não se misturarem */
let nGrav = 0;
function idsUnicos(svg){ const n = ++nGrav, ids = [...new Set([...svg.matchAll(/id="([^"]+)"/g)].map(m => m[1]))];
  for(const id of ids){ svg = svg.split(`id="${id}"`).join(`id="${id}-g${n}"`).split(`url(#${id})`).join(`url(#${id}-g${n})`); } return svg; }
function htmlEstudo(c){
  const e = c.estudo || {}, lido = (S.lido || {})[c.id];
  const min = Math.max(8, Math.round(palavrasCap(c) / 160 + 6));
  let h = `<header class="ehead"><div class="kick">${(L => L ? `${esc(L.nome)} · ${esc(L.secao)}` : esc(c.eraName))(livroDe(c.ref))} · Estudo ${c.num}</div><h2 class="serif">${esc(c.title)}</h2>
    <p class="eref">${esc(c.ref)} · cerca de ${min} minutos</p>
    <div class="passo0"><b>Antes de tudo, leia na sua Bíblia:</b> <span class="serif">${esc(e.leitura || c.ref)}</span> (ARC).
    <label class="lido"><input type="checkbox" id="eLido"${lido ? ' checked' : ''}> Já li o texto</label></div>
    <nav class="passos"><a href="#p-obs">1 Observar</a><a href="#p-int">2 Interpretar</a><a href="#p-cri">3 Cristo</a><a href="#p-apl">4 Aplicar</a></nav></header>`;

  /* a capa mostra outro lugar do estudo, para não repetir logo abaixo o desenho da primeira cena */
  { const cs = c.scenes.filter(x => ARTE.BG[x.bg]), sc = cs.find(x => x.bg !== cs[0].bg) || cs[0] || c.scenes[0]; let f = {...(sc.flags || {})}; const b0 = sc.beats.find(b => b.set); if(b0 && sc.beats.indexOf(b0) < 2) Object.assign(f, b0.set);
    let svg = ''; try { svg = idsUnicos(ARTE.BG[sc.bg](f)); } catch(err){}
    if(svg) h = h.replace('<header class="ehead">', `<div class="hero"><svg viewBox="0 120 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ARTE.DEFS}${svg}</svg></div><header class="ehead">`); }
  h += `<section class="passo" id="p-obs"><h3 class="ph"><span>1</span> Observar: o que o texto diz</h3>`;
  /* os exercícios de completar e de "quem disse" ficam no fim da leitura: logo abaixo do verso, a resposta estava à vista */
  const memoria = [];
  c.scenes.forEach((sc, si) => {
    const falas = sc.beats.filter(b => b.nar || b.t);
    if(!falas.length) return;
    let flags = {...(sc.flags || {})}; const b0 = sc.beats.find(b => b.set); if(b0 && sc.beats.indexOf(b0) < 2) Object.assign(flags, b0.set);
    let svg = '', vb = '0 255 400 205'; try { const m = CENA.monta(sc, c.id + ':' + si, flags); svg = m.svg ? idsUnicos(m.svg) : ''; vb = m.vb; } catch(err){ svg = ''; }
    h += `<article class="cena"><div class="grav"><svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ARTE.DEFS}${svg}</svg></div>
      <h4 class="serif">${esc(sc.place)} <span class="refv">${esc(sc.ref)}</span></h4>${'speechSynthesis' in window ? `<button class="btn ghost ouvir" data-cena="${si}" aria-pressed="false" aria-label="Ouvir a cena: ${esc(sc.place)}">Ouvir</button>` : ''}`;
    sc.beats.forEach((b, bi) => {
      if(b.nar) h += `<p class="ln serif">${esc(b.nar)} <span class="refv">${esc(b.ref || '')}</span></p>`;
      else if(b.t) h += `<p class="ln serif fala"><b>${esc(b.who)}:</b> ${esc(b.t)} <span class="refv">${esc(b.ref || '')}</span></p>`;
      else if(b.game === 'lacuna' || b.game === 'quem'){ const x = exercicio(b, sc, bi, c); if(x) memoria.push(x); }
      else if(b.game) h += exercicio(b, sc, bi, c);
    });
    const ks = [...new Set([...(sc.hot || []).map(x => x.n), ...sc.beats.filter(b => b.note).map(b => b.note)])].filter(k => c.notes[k]);
    ks.forEach(k => { const m = c.notes[k], teo = m.tipo === 'teo';
      const fig = (typeof FIG !== 'undefined') ? FIG.de(k) : '';
      const viva = fig && fig.includes('data-info');
      h += `<details class="reg${teo ? ' teo' : ''}${fig ? ' comfig' : ''}" data-note="${esc(k)}"><summary>${fig ? `<span class="mini" aria-hidden="true">${fig.replace(/data-info=/g, 'data-x=')}</span>` : ''}<span class="rt"><span class="rk">${teo ? 'Teologia' : (m.estudo ? 'Pergunta de estudo' : 'História')}</span> ${esc(m.t)}</span></summary>${fig ? `<div class="figg${viva ? ' viva' : ''}">${fig}</div>${viva ? '<p class="dicamapa">Toque em cada figura para saber o que era.</p><div class="lugar-info" hidden></div>' : ''}` : ''}${m.p.map(x => `<p>${esc(x)}</p>`).join('')}<div class="src">${esc(m.src)}</div></details>`; });
    h += `</article>`;
    if(si === 0) h += CORTE;
  });
  if(memoria.length) h += `<div class="memoria"><h4 class="serif">Agora sem olhar</h4><p class="hint">Responda de memória, sem voltar ao texto. Se errar, releia a cena e tente de novo.</p>${memoria.join('')}</div>`;
  h += `</section>`;

  h += `<section class="passo" id="p-int"><h3 class="ph"><span>2</span> Interpretar: o que o texto significa</h3>`;
  (e.interpretar || []).forEach((q, i) => { h += q.ops ? mcCard(q.q, q.ops, 0, q.com, null, q.refs, `int${i}`) : abertaCard(q, `int${i}`); });
  if(e.comparar) h += compararCard(e.comparar);
  if(!e.interpretar && !e.comparar) h += `<p class="hint">As perguntas de interpretação deste capítulo estão em preparação. Use as perguntas do passo 4 e os registros de teologia acima.</p>`;
  h += `</section>`;

  h += `<section class="passo" id="p-cri"><h3 class="ph"><span>3</span> Cristo nesta passagem</h3>`;
  if(e.cristo) h += `<p class="serif cristo">${esc(e.cristo)}</p>`;
  { const figs = [], fig = (q, cred, cls) => figs.push(cred.split(',')[0] + '§' + `<figure class="mack${cls || ''}"><blockquote class="serif">“${esc(q.t)}”</blockquote><figcaption>${cred} (tradução livre)</figcaption></figure>`);
    const mk = (typeof MACKINTOSH !== 'undefined') && MACKINTOSH[c.id];
    if(mk) (Array.isArray(mk) ? mk : [mk]).forEach(q => fig(q, `C. H. Mackintosh, <i>Notas sobre o Pentateuco</i>, ${esc(q.cap)}`));
    const mh = (typeof HENRY !== 'undefined') && HENRY[c.id];
    if(mh) (Array.isArray(mh) ? mh : [mh]).forEach(q => fig(q, `Matthew Henry, <i>Comentário bíblico</i>, ${esc(q.cap)}`));
    const vz = (typeof IGREJA !== 'undefined') && IGREJA[c.id];
    if(vz) vz.forEach(q => { const a = AUTORES[q.a]; fig(q, `${esc(a.n)} (${esc(a.d)}), <i>${esc(q.obra || a.obra)}</i>${q.cap ? ', ' + esc(q.cap) : ''}`, ' voz'); });
    /* as duas primeiras ficam à vista; as demais numa gaveta, para o passo não virar uma parede de citações */
    { const j = figs.findIndex((x, k) => k > 0 && x.split('§')[0] !== (figs[0] || '').split('§')[0]); if(j > 1) figs.splice(1, 0, figs.splice(j, 1)[0]); }
    figs.forEach((x, k) => figs[k] = x.slice(x.indexOf('§') + 1));
    h += figs.slice(0, 2).join('');
    if(figs.length > 2) h += `<details class="vozes"><summary>Mais vozes da igreja sobre esta passagem (${figs.length - 2})</summary>${figs.slice(2).join('')}</details>`; }
  if(c.promessa) h += `<div class="prom1"><b>A linha da promessa:</b> ${esc(c.promessa.t)} <span class="refv">${esc(c.promessa.ref)}</span></div>`;
  h += `<ul class="ntl">${c.nt.p.map(x => `<li>${esc(x[0])} <span class="refv">${esc(x[1])}</span></li>`).join('')}</ul></section>`;

  h += `<section class="passo" id="p-apl"><h3 class="ph"><span>4</span> Aplicar e guardar</h3>`;
  const qs = [...(c.conversa || []), ...(e.aplicar || [])], cad = ((S.caderno || {})[c.id]) || {};
  qs.forEach((q, i) => { h += `<div class="ap"><label for="cad${i}">${esc(q)}</label><textarea id="cad${i}" data-i="${i}" rows="3" maxlength="1500" placeholder="Escreva aqui. Fica salvo no seu caderno.">${esc(cad[i] || '')}</textarea></div>`; });
  h += `<div class="row"><button class="btn ghost" id="eExport">Exportar meu caderno</button></div>`;
  if(c.versiculo) h += `<div class="vers"><div class="kick">Versículo para guardar</div><p class="serif vbig" id="eVers">${c.versiculo.v.split(' ').map((w, i) => `<span class="vw" style="--i:${i}">${esc(w)}</span>`).join(' ')}</p><span class="refv">${esc(c.versiculo.ref)} (ARC)</span><div class="row"><button class="btn ghost vmem" id="eMem">Treinar de memória</button></div></div>`;
  if(c.events && c.events.length > 2) h += ordemCard({prompt: 'Linha do tempo: toque nos fatos na ordem em que aconteceram.', items: c.events.map(x => x[0]), refs: c.events.map(x => x[1]), ref: livroCap(c.ref), done: 'Essa é a ordem do texto.'}, 'tl');
  if(c.read) h += `<p class="read"><b>Para estudar em grupo:</b> ${esc(c.read.replace(/^Leiam em família/, 'Leiam'))}</p>`;
  h += `<div class="row"><button class="btn" id="eFim">Concluir o estudo</button><button class="btn ghost" id="eRefaz"${Object.keys((S.ex || {})[c.id] || {}).length ? '' : ' hidden'}>Refazer os exercícios</button></div><div id="eFimBox"></div></section>`;
  return h;
}

function palavrasCap(c){ let w = 0; c.scenes.forEach(s => s.beats.forEach(b => { const t = b.nar || b.t; if(t) w += t.split(/\s+/).length; })); return w; }

/* exercícios do texto (observação), a partir dos desafios que o capítulo já tinha */
function exercicio(b, sc, bi, c){
  const id = `x${sc.place.length}-${bi}-${c.scenes.indexOf(sc)}`;
  if(b.game === 'texto') return mcCard(b.q, b.ops, 0, b.ok || b.done || '', b.tip, b.ref, id);
  if(b.game === 'lacuna'){ const src = fonteLacuna(sc.beats, bi, b.w, false); if(!src) return '';
    const q = `Complete: “${src.t.slice(0, src.i)}____${src.t.slice(src.i + src.m.length)}”`;
    return mcCard(q, [src.m, ...b.ops], 0, '', null, src.ref, id); }
  if(b.game === 'quem') return b.items.map((it, j) => mcCard(`Quem disse: “${it.t}”`, [it.who, ...b.ops.filter(o => o !== it.who)].slice(0, 4), 0, '', null, it.ref, `${id}q${j}`)).join('');
  if(b.game === 'classificar') return b.items.map((it, j) => { const cats = [it.c, ...b.cats.filter(x => x !== it.c)]; return mcCard(`${b.prompt || 'Classifique'}: “${it.t}”`, cats, 0, '', it.tip, it.ref, `${id}c${j}`); }).join('');
  if(b.game === 'ordem') return ordemCard(b, id);
  if(b.game === 'map' && b.to){ const P = ARTE.MAPS[b.map].places, outros = Object.keys(P).filter(k => k !== b.to && !P[k].region && !P[k].minor).slice(0, 2).map(k => P[k].n);
    return `<div class="atlas">${mapaRecortado(b.map, {at: b.at, route: b.route || [b.at]})}<p class="dicamapa">Toque nas cidades para conhecer cada uma. Arraste e use dois dedos para aproximar.</p><div class="lugar-info" hidden></div></div>` + mcCard(b.prompt, [P[b.to].n, ...outros], 0, b.ok || '', b.tip, b.ref, id); }
  if(b.game === 'rota'){ const P = ARTE.MAPS[b.map].places;
    return `<div class="atlas">${mapaRecortado(b.map, {at: b.stops[b.stops.length - 1], route: [b.at, ...b.stops]})}<p class="hint">${[b.at, ...b.stops].map(k => esc(P[k].n)).join(' → ')} <span class="refv">${esc(b.ref)}</span></p><p class="dicamapa">Toque nas cidades para conhecer cada uma. Arraste e use dois dedos para aproximar.</p><div class="lugar-info" hidden></div></div>`; }
  return '';
}

/* o mapa do jogo ocupa a tela inteira; no estudo, recorta em volta dos lugares */
function mapaRecortado(key, o){ return MAPA.marca(key, o); }

/* só o livro e o capítulo (Gn 11:27-32 → Gn 11), para não entregar a ordem pelos versículos */
function livroCap(ref){ const m = String(ref).match(/^(\d?\s?[A-Za-zÀ-ú]+)\s*(\d+)/); return m ? `${m[1]} ${m[2]}` : ref; }

/* ---------- cartões ---------- */
function embaralha(arr, seed){ const R = ARTE.rng(seed); return arr.map((t, i) => ({t, i, k: R()})).sort((x, y) => x.k - y.k); }
function mcCard(q, ops, certo, com, tip, ref, id){
  const os = embaralha(ops, (q || '').length * 7 + ops.length);
  return `<div class="ex" data-ex="${esc(id)}" data-certo="${certo}"><p class="exq">${esc(q)}${ref ? ` <span class="refv">${esc(ref)}</span>` : ''}</p>
    <div class="exops">${os.map((o, j) => `<button class="exop" data-i="${o.i}" data-l="${'ABCDEF'[j]}" style="--i:${j}"><span class="exl" aria-hidden="true">${'ABCDEF'[j]}</span><span class="ext">${esc(o.t)}</span></button>`).join('')}</div>
    ${tip ? `<p class="extip" hidden>Dica: ${esc(tip)}</p>` : ''}<div class="excom" hidden>${com ? esc(com) : 'Isso mesmo.'}</div></div>`;
}
function abertaCard(q, id){
  const cad = ((S.caderno || {})[CAP.id]) || {};
  return `<div class="ex aberta" data-ex="${esc(id)}"><p class="exq">${esc(q.q)}${q.refs ? ` <span class="refv">${esc(q.refs)}</span>` : ''}</p>
    <textarea data-k="${esc(id)}" rows="3" maxlength="1500" placeholder="Pense e escreva a sua resposta antes de ver o comentário.">${esc(cad[id] || '')}</textarea>
    <button class="btn ghost vercom">Ver comentário</button><div class="excom" hidden>${esc(q.com)}</div></div>`;
}
function compararCard(cp){
  return `<div class="ex comparar" data-ex="cmp"><p class="exq"><b>Compare as passagens:</b> ${esc(cp.t)}</p>
    <div class="pass">${cp.passagens.map(p => `<div><span class="refv">${esc(p.ref)}</span><p class="serif">${esc(p.t)}</p></div>`).join('')}</div>
    <p class="exq">${esc(cp.q)}</p><textarea data-k="cmp" rows="3" maxlength="1500" placeholder="Escreva o que você percebeu.">${esc((((S.caderno || {})[CAP.id]) || {}).cmp || '')}</textarea>
    <button class="btn ghost vercom">Ver comentário</button><div class="excom" hidden>${esc(cp.com)}</div></div>`;
}
function ordemCard(b, id){
  const os = embaralha(b.items, b.items.join('').length);
  if(os.every((o, j) => o.i === j)) os.push(os.shift());
  return `<div class="ex ordem" data-ex="${esc(id)}" data-n="${b.items.length}"><p class="exq">${esc(b.prompt || 'Toque nos fatos na ordem em que aconteceram.')} <span class="refv">${esc(b.ref || '')}</span></p>
    <ol class="feito"></ol><div class="exops">${os.map((o, j) => `<button class="exop" data-i="${o.i}" style="--i:${j}"${b.refs ? ` data-r="${esc(b.refs[o.i])}"` : ''}><span class="exl" aria-hidden="true">+</span><span class="ext">${esc(o.t)}</span></button>`).join('')}</div>
    <div class="excom" hidden>${esc(b.done || 'Essa é a ordem do texto.')}</div></div>`;
}

/* ---------- narração: lê as falas da cena; uma fala por vez, porque alguns celulares cortam textos longos ---------- */
let vezNarra = 0, narrando = false;
function calaEstudo(){
  vezNarra++; if(narrando) try { speechSynthesis.cancel(); } catch(e){}
  narrando = false;
  document.querySelectorAll('.ouvir[aria-pressed=true]').forEach(b => { b.setAttribute('aria-pressed', 'false'); b.textContent = 'Ouvir'; });
}
function narraCena(c, si, segue){
  const bt = document.querySelector(`#estBody .ouvir[data-cena="${si}"]`); if(!bt) return;
  calaEstudo(); const vez = vezNarra;
  const ls = c.scenes[si].beats.filter(b => b.nar || b.t).map(b => b.nar || `${b.who}: ${b.t}`);
  narrando = true; bt.setAttribute('aria-pressed', 'true'); bt.textContent = 'Parar';
  const passo = i => { if(vez !== vezNarra) return;
    if(i >= ls.length){ calaEstudo(); if(segue){ const k = c.scenes.findIndex((s, j) => j > si && s.beats.some(b => b.nar || b.t)); if(k > 0) narraCena(c, k, true); } return; }
    try { escolheVoz(); const u = fala(ls[i]); u.onend = () => passo(i + 1); u.onerror = () => { if(vez === vezNarra) calaEstudo(); }; narraCena.u = u; speechSynthesis.speak(u); } catch(e){ calaEstudo(); } };
  passo(0);
}
addEventListener('pagehide', calaEstudo);

/* ---------- interação ---------- */
/* exercícios já resolvidos: ficam guardados (id -> quantos erros) e voltam prontos ao reabrir o estudo */
function guardaEx(c, ex, erros){ ((S.ex ||= {})[c.id] ||= {})[ex.dataset.ex] = erros; save(); const r = $('#eRefaz'); if(r) r.hidden = false; }
function feitoEx(c, ex){ const v = ((S.ex || {})[c.id] || {})[ex.dataset.ex]; return Number.isInteger(v) ? v : null; }
function conta(ok){ corrida.tot++; if(ok) corrida.ok++; }
function ligaEstudo(c){
  const body = $('#estBody');
  $('#eLido').onchange = e => { (S.lido ||= {})[c.id] = e.target.checked; save(); };
  body.querySelectorAll('.passos a').forEach(a => a.onclick = ev => { ev.preventDefault(); const t = $(a.getAttribute('href')); if(t) t.scrollIntoView({behavior: S.opts._calm ? 'auto' : 'smooth'}); });
  body.querySelectorAll('.ex:not(.ordem):not(.aberta):not(.comparar)').forEach(ex => {
    let erros = 0; const certo = +ex.dataset.certo;
    { const f = feitoEx(c, ex); if(f !== null){ ex.classList.add('feito'); const o = ex.querySelector(`.exop[data-i="${certo}"]`); if(o) o.classList.add('ok'); ex.querySelector('.excom').hidden = false; conta(f === 0); } }
    ex.querySelectorAll('.exop').forEach(bt => bt.onclick = () => {
      if(ex.classList.contains('feito')) return;
      if(+bt.dataset.i === certo){ bt.classList.add('ok'); ex.classList.add('feito'); conta(erros === 0); guardaEx(c, ex, erros); sfx('encaixa');
        trilha.desafios.push({g: 'obs', ref: ex.dataset.ex, d: 1, e: erros}); ex.querySelector('.excom').hidden = false; }
      else { erros++; bt.classList.add('no'); bt.disabled = true; sfx('wrong'); const t = ex.querySelector('.extip'); if(t) t.hidden = false; }
    });
  });
  body.querySelectorAll('.ex.ordem').forEach(ex => {
    let pos = 0, erros = 0; const n = +ex.dataset.n;
    const poe = bt => { bt.remove(); const li = document.createElement('li'); li.textContent = bt.querySelector('.ext').textContent; if(bt.dataset.r){ const r = document.createElement('span'); r.className = 'refv'; r.textContent = ' ' + bt.dataset.r; li.appendChild(r); } ex.querySelector('.feito').appendChild(li); };
    { const f = feitoEx(c, ex); if(f !== null){ [...ex.querySelectorAll('.exop')].sort((a, b) => a.dataset.i - b.dataset.i).forEach(poe); ex.classList.add('feito'); ex.querySelector('.excom').hidden = false; conta(f === 0); return; } }
    ex.querySelectorAll('.exop').forEach(bt => bt.onclick = () => {
      if(+bt.dataset.i === pos){ pos++; sfx('passo', null, pos); poe(bt);
        if(pos === n){ ex.classList.add('feito'); ex.querySelector('.excom').hidden = false; conta(erros === 0); guardaEx(c, ex, erros); trilha.desafios.push({g: 'ordem', ref: ex.dataset.ex, d: 1, e: erros}); } }
      else { erros++; sfx('wrong'); bt.classList.add('shake'); setTimeout(() => bt.classList.remove('shake'), 400); }
    });
  });
  body.querySelectorAll('.vercom').forEach(bt => bt.onclick = () => { bt.hidden = true; bt.parentElement.querySelector('.excom').hidden = false; sfx('tap'); });
  const guarda = (k, v) => { ((S.caderno ||= {})[c.id] ||= {})[k] = v; save(); };
  body.querySelectorAll('textarea[data-i]').forEach(t => t.oninput = () => guarda(t.dataset.i, t.value));
  body.querySelectorAll('textarea[data-k]').forEach(t => t.oninput = () => guarda(t.dataset.k, t.value));
  body.querySelectorAll('details.reg').forEach(d => d.ontoggle = () => { if(d.open){ const k = d.dataset.note; (S.notes[c.id] ||= []).includes(k) || S.notes[c.id].push(k); save(); } });
  /* botões vivos: aparecem quando o cartão entra na tela, afundam ao toque, com uma onda no ponto tocado */
  if('IntersectionObserver' in window){ const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target); } }), {threshold: .25});
    body.querySelectorAll('.ex').forEach(ex => io.observe(ex)); } else body.querySelectorAll('.ex').forEach(ex => ex.classList.add('vis'));
  body.onpointerdown = ev => { const bt = ev.target.closest('.exop'); if(!bt || bt.disabled || S.opts.calm) return;
    const r = bt.getBoundingClientRect(), o = document.createElement('span'); o.className = 'onda'; o.style.left = (ev.clientX - r.left) + 'px'; o.style.top = (ev.clientY - r.top) + 'px'; bt.appendChild(o); setTimeout(() => o.remove(), 600); };
  vidaEstudo(body);
  $('#eExport').onclick = () => exportarCaderno(c);
  $('#eFim').onclick = () => concluirEstudo(c);
  $('#eRefaz').onclick = () => { if(S.ex) delete S.ex[c.id]; save(); abrirEstudo(c.id); };
  body.querySelectorAll('.ouvir').forEach(b => b.onclick = () => b.getAttribute('aria-pressed') === 'true' ? calaEstudo() : narraCena(c, +b.dataset.cena, false));
  if(S.opts.tts && 'speechSynthesis' in window){ const b = body.querySelector('.ouvir'); if(b) narraCena(c, +b.dataset.cena, true); }
}

/* ---------- vida: o estudo reage à leitura e ao toque ---------- */
function vidaEstudo(body){
  const calm = () => S.opts._calm;
  /* aparece ao rolar: linhas, cenas, registros, mapas, seções */
  const alvos = body.querySelectorAll('.cena, .ln, details.reg, .atlas, .ph, .cristo, .prom1, .vers, .ap, .pass > div');
  if('IntersectionObserver' in window){ const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target);
        if(e.target.classList.contains('ph') && !calm()) sfx('tap', null, .4); } }), {threshold: .15, rootMargin: '0px 0px -8% 0px'});
    alvos.forEach(a => { a.classList.add('surge'); io.observe(a); }); }
  /* progresso da leitura e passo atual */
  const sc = $('#estudo'), prog = $('#eProg'), links = [...body.querySelectorAll('.passos a')], secs = links.map(a => $(a.getAttribute('href')));
  sc.onscroll = () => { const max = sc.scrollHeight - sc.clientHeight; if(prog) prog.style.width = (max > 0 ? Math.min(100, sc.scrollTop / max * 100) : 0) + '%';
    let at = -1; secs.forEach((s, i) => { if(s && s.getBoundingClientRect().top < 140) at = i; }); links.forEach((a, i) => a.classList.toggle('aqui', i === at)); };
  requestAnimationFrame(() => sc.onscroll());
  body.querySelectorAll('.grav').forEach(g => g.classList.toggle('compp', !!g.querySelector('.pp')));
  /* toque nos personagens da gravura: o nome aparece e ele "responde" */
  body.querySelectorAll('.grav, .hero').forEach(g => g.addEventListener('click', ev => { const p = ev.target.closest('.pp'); if(!p) return;
    p.classList.remove('toque'); void p.getBBox(); p.classList.add('toque'); sfx('tap'); vib(10); setTimeout(() => p.classList.remove('toque'), 1600); }));
  /* cidades do mapa e figuras dos deuses: tocar mostra o que a Bíblia diz e o que a história sabe */
  const cartao = (box, d) => { box.hidden = false; box.innerHTML = `<h5 class="serif">${esc(d.n)}</h5><p><b>Na Bíblia:</b> ${esc(d.biblia)}</p><p><b>Na história:</b> ${esc(d.hist)}</p><div class="src">${esc(d.src)}</div>`;
    box.classList.remove('abre'); void box.offsetWidth; box.classList.add('abre'); };
  const fichaEm = (host, k) => { const box = host.closest('.atlas').querySelector('.lugar-info'), h = FICHA.html(k); if(!box || !h) return;
    box.hidden = false; box.innerHTML = h; FICHA.liga(box); box.classList.remove('abre'); void box.offsetWidth; box.classList.add('abre'); sfx('tap'); vib(10); };
  MAPA.monta(body, (k, el, host) => { const c = host._mv, pts = MAPA.cfgDoJogo(host.dataset.mapa, {...JSON.parse(host.dataset.o || '{}'), todos: true, semAnel: true}).pontos;
    c.set({pontos: pts.map(p => ({...p, sel: p.k === k}))}); fichaEm(host, k); }, (k, host) => fichaEm(host, k));
  body.querySelectorAll('.figg.viva').forEach(fg => fg.addEventListener('click', ev => { const g = ev.target.closest('[data-info]'); if(!g) return;
    const k = g.dataset.info, d = (typeof DEUSES !== 'undefined' && DEUSES[k]) || (typeof OBJETOS !== 'undefined' && OBJETOS[k]); if(!d) return;
    fg.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); g.classList.add('sel');
    cartao(fg.parentElement.querySelector('.lugar-info'), d); sfx('tap'); vib(10); }));
  /* abrir um registro: som de página */
  body.querySelectorAll('details.reg').forEach(d => d.addEventListener('toggle', () => { if(d.open) sfx('pagina'); }));
  /* "Já li": pequena comemoração */
  const lido = $('#eLido'); if(lido) lido.addEventListener('change', () => { if(lido.checked){ sfx('encaixa'); const r = lido.getBoundingClientRect(); brilho(r.left + 12, r.top + 12, 10); } });
  /* versículo: treinar de memória escondendo palavras; tocar numa palavra a revela */
  const mem = $('#eMem'), vv = $('#eVers');
  if(mem && vv){ let nivel = 0; const ws = [...vv.querySelectorAll('.vw')];
    mem.onclick = () => { nivel = (nivel + 1) % 4; const R = ARTE.rng(ws.length * 7 + nivel);
      ws.forEach((w, i) => w.classList.toggle('oculta', nivel > 0 && (nivel === 3 || R() < nivel / 3) && i > 0));
      mem.textContent = ['Treinar de memória', 'Esconder mais', 'Esconder tudo', 'Mostrar o versículo'][nivel]; sfx('tap'); };
    ws.forEach(w => w.onclick = () => { if(w.classList.contains('oculta')){ w.classList.remove('oculta'); w.classList.add('lembrou'); sfx('encaixa'); } }); }
}

function concluirEstudo(c){
  S.done[c.id] = true; if(corrida.tot) S.stats[c.id] = {ok: corrida.ok, tot: corrida.tot};
  if(c.versiculo && !S.rev[c.id]) S.rev[c.id] = {n: 0, t: Date.now()};
  marcaDia(); save(); sfx('star', null, 7); brilho(innerWidth / 2, 200, 20); if(!S.opts._calm) [0, 1, 2].forEach(k => setTimeout(() => brilho(innerWidth * (.2 + .3 * k), 160 + 60 * k, 16, ['#F3C969', '#8fc06a', '#e9a6a0'][k]), 220 * (k + 1)));
  const idx = CAPS.indexOf(c), prox = CAPS[idx + 1], st = S.stats[c.id];
  $('#eFimBox').innerHTML = `<div class="box fimest"><h3>Estudo concluído</h3>
    <div class="carimbo">${seloSVG(c, {grande: true})}<div><p class="kick">Selo no seu caderno</p><p>${esc(c.title)} está marcado no caminho do Éden a Belém.</p></div></div>
    ${st ? `<p>${st.ok} de ${st.tot} exercícios acertados de primeira.</p>` : ''}
    <p>${prox ? `Próximo estudo: <b>${esc(prox.title)}</b> (${esc(prox.ref)}).` : 'Você chegou ao fim dos estudos disponíveis desta era.'}</p>
    <div class="row">${prox ? `<button class="btn" id="eProx">Próximo estudo</button>` : ''}<button class="btn ghost" id="eMenu">Estudos</button></div></div><div id="avalia"></div>`;
  if(prox) $('#eProx').onclick = () => abrirEstudo(prox.id);
  $('#eMenu').onclick = () => openMenu();
  formAvaliacao();
  $('#eFimBox').scrollIntoView({behavior: 'auto', block: 'start'});
}

function exportarCaderno(c){
  const cad = ((S.caderno || {})[c.id]) || {}, e = c.estudo || {};
  const qs = [...(c.conversa || []), ...(e.aplicar || [])];
  const l = [`Caderno de estudo · ${c.title} (${c.ref})`, ''];
  (e.interpretar || []).forEach((q, i) => { if(!q.ops && cad[`int${i}`]) l.push(q.q, '→ ' + cad[`int${i}`], ''); });
  if(e.comparar && cad.cmp) l.push(e.comparar.q, '→ ' + cad.cmp, '');
  qs.forEach((q, i) => { if(cad[i]) l.push(q, '→ ' + cad[i], ''); });
  if(l.length === 2) l.push('(Ainda sem anotações.)');
  const t = l.join('\n');
  const mostra = () => openModal(`<div class="kick">Meu caderno</div><h2 class="serif">${esc(c.title)}</h2><textarea readonly style="width:100%;min-height:260px;box-sizing:border-box;font:15px system-ui,sans-serif">${esc(t)}</textarea><p class="hint">Selecione o texto e copie.</p><div class="row"><button class="btn" data-close>Fechar</button></div>`);
  if(navigator.share) navigator.share({title: `Caderno: ${c.title}`, text: t}).catch(() => {});
  else if(navigator.clipboard) navigator.clipboard.writeText(t).then(() => { $('#eExport').textContent = 'Copiado'; }).catch(mostra);
  else mostra();
  return t;
}

/* o menu e o "Continuar" abrem o estudo */
goCap = function(id){ abrirEstudo(id, true); };
$('#bEstVolta').onclick = () => openMenu();
$('#bEstOpts').onclick = () => openOptions(false);
window.__E = { abrirEstudo, concluirEstudo, exportarCaderno, htmlEstudo };
