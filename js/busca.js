/* BUSCA — procura nos 617 estudos por passagem (Gn 22, Salmo 23), pessoa, tema ou palavra.
   O índice só é montado quando a pessoa toca no campo, em pedaços, para não atrasar a abertura.
   Ignora acentos e maiúsculas. Tudo roda no aparelho e funciona sem internet. */
const BUSCA = (() => {
  const lim = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  /* temas de hoje que a ARC diz com outras palavras */
  const TEMAS = {ansiedade:['angusti','aflic','aflit','medo','temas','temais','cuidados'], depressao:['abatid','angusti','desanim'], tristeza:['chor','luto','triste','angusti'], medo:['medo','temor','temas','temais'], perdao:['perdo','perdao'], dinheiro:['prata','ouro','riqueza','dizimo'], casamento:['casamento','esposa','marido','casar'], familia:['filhos','pai','mae','irmaos'], salvacao:['salva','salvou','livramento','redencao'], gratidao:['louv','gracas','gratidao'], inveja:['inveja','cobic'], trabalho:['trabalh','obra'], oracao:['orou','oracao','orai','clamou'], esperanca:['esper'], consolo:['consol'], idolatria:['idolo','baal','bezerro'], adoracao:['ador','louv'], alianca:['alianca','concerto'], messias:['messias','ungido','cristo'], cura:['curou','curar','sarou','sarar'], justica:['justica','juizo'], sabedoria:['sabedoria','sabio']};
  const PESO = {titulo: 60, lugar: 26, verso: 20, texto: 12, nota: 10, cristo: 8};
  let I = null, montando = null;
  const fatia = c => { const campos = [];
    const add = (k, t, ref) => { if(t) campos.push({k, t, ref: ref || '', n: lim(t)}); };
    add('titulo', c.title);
    if(c.versiculo) add('verso', c.versiculo.v, c.versiculo.ref);
    c.scenes.forEach(s => { add('lugar', s.place, s.ref); s.beats.forEach(b => { if(b.nar || b.t) add('texto', (b.t ? b.who + ': ' : '') + (b.nar || b.t), b.ref); }); });
    Object.values(c.notes || {}).forEach(m => { add('nota', m.t); (m.p || []).forEach(p => add('nota', p)); });
    if(c.estudo) add('cristo', c.estudo.cristo);
    return {c, campos, L: livroDe(c.ref), refs: faixas(c.ref)}; };
  /* "Gn 11:27 – 12:9; Jó 37–42" -> [{ab, de, ate}] ; aceita mais de um livro */
  function faixas(ref){ const r = []; let ab = null;
    for(const p of String(ref).split(/[;,]\s*/)){ const m = p.trim().match(/^(\d?\s?[A-Za-zÀ-ú]+)?\s*(.*)$/); if(m && m[1]) ab = m[1].replace(/\s/g, '');
      const ns = (m ? m[2] : '').split(/\s*[–-]\s*/); const cap = x => +String(x).split(':')[0] || 0; const a = cap(ns[0]); if(!ab || !a || (!m[1] && !/:|^\d+\s*([–-]|$)/.test(m[2]))) continue;
      const fim = ns[1] ? (ns[1].includes(':') || !ns[0].includes(':') ? cap(ns[1]) : a) : a; r.push({ab, de: a, ate: Math.max(a, fim)}); }
    return r; }
  function prepara(){ if(I) return Promise.resolve(I); if(montando) return montando;
    return montando = new Promise(ok => { const out = []; let i = 0;
      const passo = () => { const t = performance.now(); while(i < CAPS.length && performance.now() - t < 12) out.push(fatia(CAPS[i++])); if(i < CAPS.length) setTimeout(passo); else { I = out; ok(I); } }; passo(); }); }
  /* passagem: livro (nome, começo do nome ou abreviatura) e, se houver, o capítulo */
  function passagem(q){ const m = lim(q).trim().replace(/^([123])\s*(?:a|o|º|ª)?\s+/, '$1').match(/^([123]?[a-z]+(?: dos canticos)?)\.?\s*(\d+)?(?:\s*[:.,]\s*(\d+).*)?$/); if(!m) return null;
    const x = m[1].replace(/^cantico dos canticos$/, 'cantares');
    const nome = l => lim(l[1]).replace(/\s/g, '');
    let l = LIVROS.find(l => lim(l[0]) === x || nome(l) === x) || (x === 'salmo' && LIVROS.find(l => l[0] === 'Sl')) || (x === 'proverbio' && LIVROS.find(l => l[0] === 'Pv'));
    if(!l && x.length >= 3 && m[2]) l = LIVROS.find(l => nome(l).startsWith(x));
    /* "na", "am", "is"... sozinhos são palavras comuns: só valem como livro com o capítulo ao lado */
    if(!l || (!m[2] && x.length < 4 && nome(l) !== x)) return null;
    return {ab: l[0], nome: l[1], cap: +m[2] || 0}; }
  const FRACAS = new Set('a o as os e de do da dos das em no na nos nas um uma que com por para ao aos se'.split(' '));
  function procura(q){ const n = lim(q).trim(); if(!I || n.length < 2) return [];
    const P = passagem(q);
    const res = new Map(), poe = (f, pts, tr) => { const a = res.get(f.c.id); if(!a || a.pts < pts) res.set(f.c.id, {c: f.c, pts, tr}); };
    if(P) for(const f of I) for(const r of f.refs) if(r.ab === P.ab && (!P.cap || (P.cap >= r.de && P.cap <= r.ate))) poe(f, 1000 - (r.ate - r.de) + (f.refs[0] === r ? 5 : 0), null);
    if(!(P && P.cap)){ const ts = n.split(/[^a-z0-9]+/).filter(t => t && !FRACAS.has(t)); if(!ts.length) return [...res.values()];
      const rx = t => new RegExp('(^|[^a-z0-9])(' + [t, ...(TEMAS[t] || [])].map(x => x.replace(/[^a-z0-9]/g, '')).join('|') + ')');
      const RX = ts.map(rx), so = new RegExp('(^|[^a-z0-9])' + ts.join('[^a-z0-9]+') + '($|[^a-z0-9])');
      for(const f of I){ if(!RX.every(r => f.campos.some(k => r.test(k.n)))) continue;
        let pts = 0, melhor = null, mp = 0;
        for(const k of f.campos){ const h = RX.filter(r => r.test(k.n)).length; if(!h) continue;
          const v = PESO[k.k] * (h / RX.length) * (so.test(k.n) ? 2 : 1); pts += Math.min(v, 120) / (pts ? 3 : 1); if(k.k !== 'titulo' && k.k !== 'lugar' && v > mp){ mp = v; melhor = k; } }
        poe(f, pts, melhor && {k: melhor, RX}); } }
    return [...res.values()].sort((a, b) => b.pts - a.pts || a.c.num - b.c.num); }
  /* trecho com a palavra achada em destaque; a posição vale no texto original porque lim() guarda o tamanho de cada letra acentuada comum */
  function trecho(tr){ if(!tr) return ''; const t = tr.k.t.normalize('NFC'), n = [...t].map(ch => lim(ch).slice(0, 1) || ' ').join('');
    let ini = -1; const marcas = [];
    for(const r of tr.RX){ const m = r.exec(n); if(m){ const a = m.index + m[1].length; let b = a + m[2].length; while(b < n.length && /[a-z0-9]/.test(n[b])) b++; marcas.push([a, b]); if(ini < 0 || a < ini) ini = a; } }
    if(ini < 0) return esc(t.slice(0, 110));
    const de = Math.max(0, ini > 45 ? t.lastIndexOf(' ', ini - 35) + 1 : 0), ate = Math.min(t.length, de + 125); marcas.sort((a, b) => a[0] - b[0]);
    let o = de ? '… ' : '', p = de; for(const [a, b] of marcas){ if(a < p || b > ate) continue; o += esc(t.slice(p, a)) + `<mark>${esc(t.slice(a, b))}</mark>`; p = b; }
    return o + esc(t.slice(p, ate)) + (ate < t.length ? ' …' : '') + (tr.k.ref ? ` <span class="refv">${esc(tr.k.ref)}</span>` : ''); }

  /* ---------- tela ---------- */
  const SUG = ['perdão', 'medo', 'oração', 'aliança', 'Davi', 'Salmo 23'], LOTE = 20;
  const campo = $('#bBusca'), caixa = $('#buscaRes'), limpa = $('#bBuscaX'), menu = $('#menu'); let quantos = LOTE, espera = 0;
  function mostra(){ const q = campo.value.trim(); limpa.hidden = !campo.value; menu.classList.toggle('buscando', q.length >= 2);
    if(q.length < 2){ caixa.innerHTML = document.activeElement === campo ? `<div class="sugs"><span class="hint">Experimente:</span>${SUG.map(s => `<button class="chip" data-sug="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''; return; }
    if(!I){ caixa.innerHTML = '<p class="hint">Preparando a busca…</p>'; prepara().then(mostra); return; }
    const r = procura(q);
    caixa.innerHTML = `<p class="hint" role="status">${r.length ? `${r.length} ${r.length === 1 ? 'estudo encontrado' : 'estudos encontrados'}` : `Nada encontrado para “${esc(q)}”. Tente uma palavra só, um nome ou uma passagem, como Gn 22.`}</p>`
      + r.slice(0, quantos).map(({c, tr}) => `<button class="capcard achado${S.done[c.id] ? ' done' : ''}" data-cap="${esc(c.id)}"><span class="num">${S.done[c.id] ? '✓' : c.num}</span><span><b>${esc(c.title)}</b><small>${esc(c.ref)}</small>${tr ? `<span class="trecho">${trecho(tr)}</span>` : ''}</span></button>`).join('')
      + (r.length > quantos ? `<button class="btn ghost" data-mais>Mostrar mais ${Math.min(LOTE, r.length - quantos)}</button>` : ''); }
  if(campo){
    campo.addEventListener('focus', () => { prepara(); mostra(); });
    campo.addEventListener('input', () => { quantos = LOTE; clearTimeout(espera); espera = setTimeout(mostra, 140); });
    campo.addEventListener('keydown', e => { if(e.key === 'Enter'){ clearTimeout(espera); mostra(); campo.blur(); } if(e.key === 'Escape' && campo.value){ e.stopPropagation(); e.preventDefault(); campo.value = ''; mostra(); } });
    limpa.onclick = () => { campo.value = ''; mostra(); campo.focus(); };
    caixa.onclick = e => { const s = e.target.closest('[data-sug]'), c = e.target.closest('[data-cap]'), m = e.target.closest('[data-mais]');
      if(s){ campo.value = s.dataset.sug; mostra(); } else if(m){ quantos += LOTE; mostra(); } else if(c){ audioDepois(); goCap(c.dataset.cap, 0); } };
  }
  return {procura, prepara, passagem, faixas, mostra};
})();
