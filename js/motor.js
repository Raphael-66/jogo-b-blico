/* =========================================================
   MOTOR — capítulos, cenas, falas, registros, minijogos e salvamento.
   Regra do projeto: a Escritura é a medida. Cada fala e narração traz
   a sua referência. Registros históricos e notas de teologia ficam
   separados do texto bíblico, sempre com a fonte.
   ========================================================= */
"use strict";
const $ = s => document.querySelector(s);
const SAVE_KEY = 'jogobiblico.v2', SAVE_VER = 2;
const DEF_OPTS = {txt:18, tts:false, music:.6, sfx:.8, calm:false};
const S = {v:SAVE_VER, cap:null, scene:0, done:{}, notes:{}, opts:{...DEF_OPTS}};
const CAPS = window.CAPS || [];
const ERAS = window.ERAS || [];
const capById = id => CAPS.find(c => c.id === id);
let CAP = null, SC = null, Q = [], bi = 0, flags = {}, mode = 'idle', typing = null, typingFull = '', gameState = null;

const WHO = {'O Senhor':'#9A6B00','José':'#9E3324','Jacó':'#6B4E2E','Israel':'#6B4E2E','Os irmãos':'#5A4A3A','Rúben':'#3F6E9E','Judá':'#8A5A2B','Um homem':'#5E6B3A',
  'Abrão':'#7A3B20','Sarai':'#3F6E9E','Ló':'#5E7A3E','Faraó':'#8A6A2A','Estêvão':'#4A4A6A'};
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

/* ---------- salvamento ---------- */
function load(){
  try{
    const d = JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); if(!d || typeof d!=='object') return;
    S.cap = capById(d.cap) ? d.cap : null;
    S.scene = Number.isInteger(d.scene) && d.scene >= 0 ? d.scene : 0;
    S.done = d.done && typeof d.done==='object' ? d.done : {};
    S.notes = d.notes && typeof d.notes==='object' ? d.notes : {};
    S.opts = {...DEF_OPTS, ...(d.opts||{})};
  }catch(e){}
}
function save(){ try{ localStorage.setItem(SAVE_KEY, JSON.stringify({...S, started:true})); }catch(e){} }
function saveOpts(){ try{ const d = JSON.parse(localStorage.getItem(SAVE_KEY)||'null') || {started:false}; d.opts = S.opts; localStorage.setItem(SAVE_KEY, JSON.stringify(d)); }catch(e){} }
const notesOf = id => (S.notes[id] ||= []);

/* ---------- telas ---------- */
function show(id){ document.querySelectorAll('.screen').forEach(e => e.classList.toggle('on', e.id===id)); window.scrollTo(0,0); }

function openMenu(){
  stopType(); setCue('titulo'); show('menu');
  const cont = $('#eras'); let h = '';
  for(const era of ERAS){
    const caps = CAPS.filter(c => c.era === era.id);
    h += `<section class="era"><div class="era-h"><h3 class="serif">${esc(era.t)}</h3><span class="refv">${esc(era.ref)}</span></div>${era.intro ? `<p class="era-p">${esc(era.intro)}</p>` : ''}`;
    caps.forEach(c => {
      const done = !!S.done[c.id];
      h += `<button class="capcard${done?' done':''}" data-cap="${c.id}"><span class="num">${done?'✓':c.num}</span><span><b>${esc(c.title)}</b><small>${esc(c.ref)}</small></span></button>`;
    });
    (era.planned||[]).forEach(p => h += `<div class="capcard soon"><span class="num">·</span><span><b>${esc(p[0])}</b><small>${esc(p[1])} · em produção</small></span></div>`);
    h += `</section>`;
  }
  cont.innerHTML = h;
  cont.querySelectorAll('[data-cap]').forEach(b => b.onclick = () => { initAudio(); goCap(b.dataset.cap, 0); });
}

function goCap(id, sceneIdx=0){
  CAP = capById(id); if(!CAP) return openMenu();
  S.cap = id; goScene(Math.min(sceneIdx, CAP.scenes.length-1));
}
function goScene(i){
  S.scene = i; SC = CAP.scenes[i]; flags = {...(SC.flags||{})}; Q = SC.beats.slice(); bi = 0; SC.extraHot = [];
  save(); show('scene'); setCue(SC.cue === undefined ? null : SC.cue);
  $('#place b').textContent = SC.place; $('#place span').textContent = SC.ref;
  updChip(); render(); runBeat();
}
function hotsNow(){ return [...(SC.hot||[]), ...(SC.extraHot||[])].filter(h => !h.when || flags[h.when]); }
function hotspot(h){
  const note = CAP.notes[h.n], teo = note && note.tipo === 'teo', done = notesOf(CAP.id).includes(h.n);
  const w = h.label.length*8 + 20;
  return `<g class="hot${teo?' teo':''}${done?' done':''}" data-hot="${h.n}" role="button" aria-label="${esc(h.label)}"><circle cx="${h.x}" cy="${h.y}" r="30" fill="transparent"/><circle class="ring" cx="${h.x}" cy="${h.y}" r="17"/><circle class="dot" cx="${h.x}" cy="${h.y}" r="8"/><rect x="${h.x-w/2}" y="${h.y-48}" width="${w}" height="24" rx="12" class="lab"/><text x="${h.x}" y="${h.y-31}" text-anchor="middle">${esc(h.label)}</text></g>`;
}
function render(){
  let s = ARTE.DEFS + ARTE.BG[SC.bg](flags);
  if(mode === 'explore') hotsNow().forEach(h => s += hotspot(h));
  $('#bg').innerHTML = s;
}
function updChip(){ $('#regN').textContent = CAP ? notesOf(CAP.id).length : 0; }

function runBeat(){
  stopType(); $('#extra').innerHTML = ''; $('#next').style.display = 'none';
  const b = Q[bi]; if(!b) return nextScene();
  if(b.set) Object.assign(flags, b.set);
  if(b.hotAdd) SC.extraHot.push(...b.hotAdd);
  if(b.game){ render(); return startGame(b); }
  if(b.end) return endChapter();
  if(b.explore){ mode = 'explore'; render(); return showExplore(b); }
  mode = 'say'; render(); say(b.who||'', b.nar||b.t, !b.who, b.ref);
}
function advance(){ bi++; runBeat(); }
function nextScene(){ if(S.scene + 1 < CAP.scenes.length) goScene(S.scene + 1); else endChapter(); }

function say(who, text, nar, ref){
  const w = $('#who'); w.textContent = who; w.style.background = WHO[who] || '#6b4e2e';
  const el = $('#txt'); el.className = nar ? 'nar' : (who === 'O Senhor' ? 'deus' : '');
  const full = esc(text) + (ref ? ` <span class="refv">${esc(ref)}</span>` : '');
  speak((who ? who + '. ' : '') + text);
  if(S.opts._calm){ el.innerHTML = full; $('#next').style.display = 'block'; return; }
  let i = 0; el.textContent = '';
  typing = setInterval(() => { i += 2; el.textContent = text.slice(0, i); if(i >= text.length){ stopType(); el.innerHTML = full; $('#next').style.display = 'block'; } }, 22);
  typingFull = full;
}
function stopType(){ if(typing){ clearInterval(typing); typing = null; } }
function finishType(){ if(typing){ const f = typingFull; stopType(); $('#txt').innerHTML = f; $('#next').style.display = 'block'; return true; } return false; }

/* ---------- registros e teologia ---------- */
function showExplore(b){
  $('#who').textContent = ''; const el = $('#txt'); el.className = 'nar'; el.textContent = b.explore; speak(b.explore);
  const hs = hotsNow(), mine = notesOf(CAP.id), found = hs.filter(h => mine.includes(h.n)).length;
  const need = Math.min(hs.length, b.minHot ?? hs.length);
  $('#extra').innerHTML = `<div class="row"><button class="btn" id="bGo" ${found<need?'disabled':''}>Continuar</button><span class="hint">${found} de ${hs.length} lidos</span></div>`;
  $('#bGo').onclick = e => { e.stopPropagation(); sfx('tap'); mode = 'say'; render(); advance(); };
}
function addNote(k){ const m = notesOf(CAP.id); if(!m.includes(k)){ m.push(k); updChip(); save(); return true; } return false; }
function tapHot(k){ const isNew = addNote(k); sfx(isNew ? 'mem' : 'tap'); openNote(k, isNew); render(); showExplore(Q[bi]); }
function noteHTML(m, isNew){
  const teo = m.tipo === 'teo';
  return `<div class="kick ${teo?'kteo':''}">${isNew?'Novo · ':''}${teo?'Teologia':'Registro histórico'}</div><h2 class="serif">${esc(m.t)}</h2>${m.p.map(x=>`<p>${esc(x)}</p>`).join('')}<div class="src">${esc(m.src)}</div>`;
}
function openNote(k, isNew){ const m = CAP.notes[k]; openModal(noteHTML(m, isNew) + `<div class="row"><button class="btn" data-close>Fechar</button></div>`); speak(m.t + '. ' + m.p.join(' ')); }
function openNoteList(){
  const ks = Object.keys(CAP.notes), mine = notesOf(CAP.id);
  openModal(`<div class="kick">${mine.length} de ${ks.length}</div><h2 class="serif">Registros e teologia</h2>${ks.map(k => mine.includes(k) ? `<p><b>${CAP.notes[k].tipo==='teo'?'Teologia':'História'} · ${esc(CAP.notes[k].t)}.</b> ${esc(CAP.notes[k].p.join(' '))}<br><span class="hint">${esc(CAP.notes[k].src)}</span></p>` : `<p class="hint">Ainda não encontrado.</p>`).join('')}<div class="row"><button class="btn" data-close>Fechar</button></div>`);
}
$('#scene').addEventListener('click', e => {
  if(e.target.closest('#topbar') || e.target.closest('button')) return;
  const hot = e.target.closest('[data-hot]');
  if(mode === 'explore'){ if(hot) tapHot(hot.dataset.hot); return; }
  if(mode === 'say'){ if(!finishType()){ sfx('tap', null, .35); advance(); } }
});
$('#regChip').onclick = e => { e.stopPropagation(); if(CAP) openNoteList(); };

/* =========================================================
   MINIJOGOS — cada um reproduz o que o versículo descreve
   ========================================================= */
const G = $('#game');
function startGame(b){ mode = 'game'; gameState = {kind:b.game, err:0, n:0, b}; $('#who').textContent = ''; $('#txt').className = 'nar'; G.classList.add('on'); GAMES[b.game](b); }
function endGame(){ G.classList.remove('on'); G.innerHTML = ''; gameState = null; mode = 'say'; advance(); }
function setTxt(t, ref){ $('#txt').innerHTML = esc(t) + (ref ? ` <span class="refv">${esc(ref)}</span>` : ''); speak(t); }
const svgOpen = `<svg class="full" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">`;
function doneBtn(label='Continuar'){ $('#extra').innerHTML = `<div class="row"><button class="btn dark" id="bOn">${label}</button></div>`; $('#bOn').onclick = e => { e.stopPropagation(); endGame(); }; }
function helpLine(){ if(gameState.err >= 2 && gameState.tip) $('#extra').innerHTML = `<div class="hint">Dica: ${esc(gameState.tip)}</div>`; }

const GAMES = {
  /* Gn 37:7 */
  sheaves(){
    const bundle = (x,y,c,k=1,tie='#7a5a3a') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-10 0L-3 -24L-13 -48M-4 0L-1 -24L-6 -52M0 0V-54M4 0L1 -24L6 -52M10 0L3 -24L13 -48" stroke="${c}" stroke-width="3.2" stroke-linecap="round" fill="none"/>${[[-14,-52],[-7,-57],[0,-59],[7,-57],[14,-52]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="3.2" ry="7" fill="${c}"/>`).join('')}<rect x="-8" y="-27" width="16" height="5" rx="2" fill="${tie}"/></g>`;
    const P = []; for(let i=0;i<11;i++){ const a = (i/11)*Math.PI*2 + .3; P.push([200 + Math.cos(a)*135, 312 + Math.sin(a)*78]); }
    let s = svgOpen; P.map((p,i)=>i).sort((a,b)=>P[a][1]-P[b][1]).forEach(i => s += `<g class="sheaf" data-s="${i}" style="transform-origin:${P[i][0]}px ${P[i][1]}px"><circle cx="${P[i][0]}" cy="${P[i][1]-30}" r="30" fill="transparent"/>${bundle(P[i][0],P[i][1],'#cdb07a')}</g>`);
    G.innerHTML = s + bundle(200,300,'#F0CF7A',1.35,'#9E3324') + `</svg>`;
    setTxt('Toque nos onze feixes dos irmãos: eles se curvam diante do feixe de José.', 'Gn 37:7');
    G.querySelectorAll('.sheaf').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); if(el.dataset.done) return; el.dataset.done = 1;
      el.style.transform = `rotate(${P[+el.dataset.s][0] < 200 ? 32 : -32}deg)`; gameState.n++; sfx('bow', null, gameState.n);
      $('#txt').textContent = gameState.n < 11 ? `Feixes curvados: ${gameState.n} de 11.` : 'Os onze feixes se curvaram diante do feixe de José.';
      if(gameState.n === 11) setTimeout(endGame, 1100); }));
  },
  /* Gn 37:9 */
  stars(){
    const items = []; for(let i=0;i<11;i++){ const a = Math.PI*(.12 + .76*i/10); items.push({x:200+Math.cos(a)*150, y:300-Math.sin(a)*150, k:'star'}); }
    items.push({x:120, y:110, k:'moon'}, {x:280, y:110, k:'sun'});
    const draw = it => it.k==='star' ? `<path d="M0 -10L3 -3L10 -3L4 2L6 9L0 5L-6 9L-4 2L-10 -3L-3 -3Z" fill="#FFF1C2"/>` : it.k==='sun' ? `<circle r="22" fill="#F6C65A"/>` : `<path d="M-6 -20a20 20 0 1 0 14 34a16 16 0 1 1 -14 -34z" fill="#E8E4F4"/>`;
    let s = svgOpen; items.forEach((it,i) => s += `<g class="bowable" data-i="${i}" style="transform-origin:${it.x}px ${it.y}px"><g transform="translate(${it.x} ${it.y})"><circle r="26" fill="transparent"/>${draw(it)}</g></g>`);
    G.innerHTML = s + `<g transform="translate(200 360)"><path d="M-14 0C-16 -30 -14 -54 -10 -62Q0 -68 10 -62C14 -54 16 -30 14 0Z" fill="#2a1d16"/><circle cx="0" cy="-72" r="8" fill="#2a1d16"/></g></svg>`;
    setTxt('Toque no sol, na lua e nas onze estrelas: eles se curvam diante de José.', 'Gn 37:9');
    G.querySelectorAll('.bowable').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); if(el.dataset.done) return; el.dataset.done = 1;
      const it = items[+el.dataset.i]; el.style.transform = `translate(${(200-it.x)*.12}px, ${(330-it.y)*.12}px) scale(.85)`;
      sfx('star', null, Math.min(12, gameState.n)); gameState.n++;
      $('#txt').textContent = gameState.n < 13 ? `${gameState.n} de 13 se curvaram.` : 'O sol, a lua e as onze estrelas se curvaram, como José contou.';
      if(gameState.n === 13) setTimeout(endGame, 1200); }));
  },
  /* mapa genérico: tocar no destino */
  map(b){
    gameState.tip = b.tip || '';
    const draw = () => {
      G.innerHTML = ARTE.mapSVG(b.map, {at:b.at, route:b.route||[b.at], hint: gameState.err >= 2 ? b.to : null});
      G.querySelectorAll('.place-pt').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); pick(el.dataset.p); }));
    };
    const pick = k => {
      if(gameState.done) return;
      if(k === b.to){
        gameState.done = true; sfx('choice');
        G.innerHTML = ARTE.mapSVG(b.map, {at:b.to, route:[...(b.route||[b.at]), b.to]});
        $('#txt').innerHTML = esc(b.ok) + ` <span class="refv">${esc(b.ref)}</span>`;
        let h = `<div class="row">`; if(b.note){ addNote(b.note); h += `<button class="btn" id="bRead">Ler o registro</button>`; }
        $('#extra').innerHTML = h + `<button class="btn dark" id="bOn">Continuar</button></div>`;
        if(b.note) $('#bRead').onclick = e => { e.stopPropagation(); openNote(b.note, false); };
        $('#bOn').onclick = e => { e.stopPropagation(); endGame(); };
      } else if(k !== b.at){ sfx('wrong'); gameState.err++; $('#txt').innerHTML = esc(b.wrong) + ` <span class="refv">${esc(b.ref)}</span>`; draw(); }
    };
    setTxt(b.prompt, b.ref); draw();
  },
  /* árvore de família: responder slot por slot */
  arvore(b){
    const draw = () => {
      let s = svgOpen + `<rect width="400" height="700" fill="#EADBB6"/>`;
      b.edges.forEach(([a,c]) => { const A = b.nodes.find(n=>n.id===a), C = b.nodes.find(n=>n.id===c); s += A.marr||C.marr ? `<path d="M${A.x} ${A.y}H${C.x}" stroke="#9E3324" stroke-width="3" stroke-dasharray="5 4"/>` : `<path d="M${A.x} ${A.y+16}V${(A.y+C.y)/2}H${C.x}V${C.y-16}" stroke="#6e5537" stroke-width="3" fill="none"/>`; });
      b.nodes.forEach((n,i) => { const filled = i < gameState.n || n.fixed, cur = i === gameState.n && !n.fixed;
        s += `<g><rect x="${n.x-48}" y="${n.y-16}" width="96" height="32" rx="10" fill="${filled?'#F6ECD3':cur?'#FFF6D8':'#d9c7a0'}" stroke="${cur?'#9E3324':'#6e5537'}" stroke-width="${cur?3:1.5}"/><text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui" fill="#2A1E17">${filled?esc(n.ans):'?'}</text></g>`; });
      G.innerHTML = s + `</svg>`;
    };
    const ask = () => {
      while(gameState.n < b.nodes.length && b.nodes[gameState.n].fixed) gameState.n++;
      if(gameState.n >= b.nodes.length){ draw(); setTxt(b.done, b.ref); doneBtn(); return; }
      const n = b.nodes[gameState.n]; gameState.tip = n.tip; draw();
      $('#txt').innerHTML = esc(n.q) + ` <span class="refv">${esc(n.ref)}</span>`; speak(n.q);
      $('#extra').innerHTML = `<div class="chips">${n.ops.map(o=>`<button class="chipbtn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>` + (gameState.err>=2?`<div class="hint">Dica: ${esc(n.tip)}</div>`:'');
      $('#extra').querySelectorAll('.chipbtn').forEach(c => c.onclick = e => { e.stopPropagation();
        if(c.dataset.o === n.ans){ sfx('choice'); gameState.n++; gameState.err = 0; ask(); } else { sfx('wrong'); gameState.err++; c.classList.add('shake'); setTimeout(ask, 380); } });
    };
    ask();
  },
  /* classificar frases do texto em categorias */
  classificar(b){
    const placed = {}; b.cats.forEach(c => placed[c] = []);
    const ask = () => {
      if(gameState.n >= b.items.length){ setTxt(b.done, b.ref); doneBtn(); drawBoard(); return; }
      const it = b.items[gameState.n]; drawBoard();
      $('#txt').innerHTML = `“${esc(it.t)}” <span class="refv">${esc(it.ref)}</span><br><span class="hint">${esc(b.prompt)}</span>`; speak(it.t);
      $('#extra').innerHTML = `<div class="chips">${b.cats.map(c=>`<button class="chipbtn" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>` + (gameState.err>=2?`<div class="hint">Dica: ${esc(it.tip)}</div>`:'');
      $('#extra').querySelectorAll('.chipbtn').forEach(c => c.onclick = e => { e.stopPropagation();
        if(c.dataset.c === it.c){ sfx('choice'); placed[it.c].push(it.t); gameState.n++; gameState.err = 0; ask(); } else { sfx('wrong'); gameState.err++; c.classList.add('shake'); setTimeout(ask, 380); } });
    };
    const drawBoard = () => {
      G.innerHTML = `<div class="board">${b.cats.map(c=>`<div class="col"><h4>${esc(c)}</h4>${placed[c].map(t=>`<p>“${esc(t)}”</p>`).join('')}</div>`).join('')}</div>`;
    };
    ask();
  },
  /* edificar o altar: tocar nas pedras */
  altar(b){
    const spots = [[-48,0],[0,0],[48,0],[-24,-30],[24,-30],[0,-60]], loose = [[60,520],[330,500],[110,470],[290,540],[200,500],[40,450]];
    const cx = 200, cy = 470;
    const draw = () => {
      let s = svgOpen + `<rect width="400" height="700" fill="none"/>`;
      spots.forEach(([dx,dy],i) => { if(i < gameState.n) s += `<ellipse cx="${cx+dx}" cy="${cy+dy}" rx="26" ry="16" fill="#8f8474" stroke="#6d6356" stroke-width="2"/>`; else s += `<ellipse cx="${cx+dx}" cy="${cy+dy}" rx="26" ry="16" fill="none" stroke="#fff8" stroke-width="2" stroke-dasharray="5 4"/>`; });
      loose.forEach(([x,y],i) => { if(i >= gameState.n) s += `<g class="stone" data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y-200}" r="30" fill="transparent"/><ellipse cx="${x}" cy="${y-200}" rx="22" ry="14" fill="#9a8f7e" stroke="#6d6356" stroke-width="2"/></g>`; });
      G.innerHTML = s + `</svg>`;
      G.querySelectorAll('.stone').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); gameState.n++; sfx('tap', null, .7);
        if(gameState.n >= spots.length){ draw(); setTxt(b.done, b.ref); doneBtn(); } else { draw(); $('#txt').textContent = `Pedras no altar: ${gameState.n} de ${spots.length}.`; } }));
    };
    setTxt(b.prompt, b.ref); draw();
  },
  /* olhar para o norte, o sul, o oriente e o ocidente */
  direcoes(b){
    const dirs = [['norte',200,120,'↑'],['sul',200,520,'↓'],['oriente',340,320,'→'],['ocidente',60,320,'←']], seen = new Set();
    const draw = () => {
      let s = svgOpen; dirs.forEach(([k,x,y,a]) => s += `<g class="dir" data-d="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="40" fill="${seen.has(k)?'#5E7A3E':'#F6ECD3'}" stroke="#2A1E17" stroke-width="2" opacity=".95"/><text x="${x}" y="${y+2}" text-anchor="middle" font-size="26" font-weight="700" fill="${seen.has(k)?'#fff':'#2A1E17'}" font-family="system-ui">${a}</text><text x="${x}" y="${y+24}" text-anchor="middle" font-size="12" fill="${seen.has(k)?'#fff':'#2A1E17'}" font-family="system-ui">${k}</text></g>`);
      G.innerHTML = s + `</svg>`;
      G.querySelectorAll('.dir').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); if(seen.has(el.dataset.d)) return; seen.add(el.dataset.d); sfx('choice'); draw();
        if(seen.size === 4){ setTxt(b.done, b.ref); doneBtn(); } else $('#txt').textContent = `Direções: ${seen.size} de 4.`; }));
    };
    setTxt(b.prompt, b.ref); draw();
  }
};

/* =========================================================
   FIM DO CAPÍTULO
   ========================================================= */
let tlN = 0, tlErr = 0;
function endChapter(){
  S.done[CAP.id] = true; save(); mode = 'idle'; setCue('tapete'); show('end');
  $('#endKick').textContent = `${CAP.eraName} · Capítulo ${CAP.num} concluído`;
  $('#endTitle').textContent = CAP.endTitle; $('#endText').textContent = CAP.endText;
  const ev = CAP.events, order = ev.map((e,i)=>i).sort((a,b)=> ((a*7+3)%ev.length) - ((b*7+3)%ev.length));
  tlN = 0; tlErr = 0;
  $('#tl').innerHTML = order.map(i => `<button data-e="${i}"><span class="n">·</span><span>${esc(ev[i][0])} <span class="refv">${esc(ev[i][1])}</span></span></button>`).join('');
  $('#tlMsg').textContent = 'Toque nos fatos na ordem em que aconteceram.';
  $('#tl').querySelectorAll('button').forEach(b => b.onclick = () => {
    const i = +b.dataset.e; if(b.classList.contains('ok')) return;
    if(i === tlN){ b.classList.add('ok'); b.classList.remove('hint'); b.querySelector('.n').textContent = ++tlN; sfx('choice');
      $('#tlMsg').textContent = tlN < ev.length ? `${tlN} de ${ev.length} em ordem.` : `Muito bem! Essa é a ordem de ${CAP.ref}.`;
    } else { tlErr++; sfx('wrong'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); if(tlErr >= 2){ const nx = $(`#tl [data-e="${tlN}"]`); if(nx) nx.classList.add('hint'); } }
  });
  $('#ntTitle').textContent = CAP.nt.t; $('#ntBody').innerHTML = CAP.nt.p.map(x => `<p>${esc(x[0])} <span class="refv">${esc(x[1])}</span></p>`).join('');
  const ks = Object.keys(CAP.notes), mine = notesOf(CAP.id);
  $('#regEnd').textContent = `· ${mine.length} de ${ks.length}`;
  $('#regList').innerHTML = ks.map(k => mine.includes(k) ? `<button data-r="${k}">${CAP.notes[k].tipo==='teo'?'Teologia':'História'} · ${esc(CAP.notes[k].t)}</button>` : `<div class="off">Ainda não encontrado</div>`).join('');
  $('#regList').querySelectorAll('[data-r]').forEach(b => b.onclick = () => openNote(b.dataset.r, false));
  $('#endRead').textContent = CAP.read;
  const nx = CAPS[CAPS.indexOf(CAP) + 1];
  $('#bNextCap').hidden = !nx; if(nx){ $('#bNextCap').textContent = `Próximo: ${nx.title}`; $('#bNextCap').onclick = () => goCap(nx.id, 0); }
}
$('#bAgain').onclick = () => goCap(CAP.id, 0);
$('#bToMenu').onclick = () => openMenu();

/* =========================================================
   MODAL, OPÇÕES, TÍTULO, NARRAÇÃO
   ========================================================= */
function openModal(html){ $('#mcard').innerHTML = html; $('#modal').classList.add('on'); }
function closeModal(){ $('#modal').classList.remove('on'); }
$('#modal').addEventListener('click', e => { if(e.target.id === 'modal' || e.target.closest('[data-close]')){ e.stopPropagation(); closeModal(); } });
function openOptions(inGame){
  const o = S.opts, tg = (k,v) => `<button class="toggle" data-t="${k}" aria-pressed="${v}" aria-label="${k}"></button>`;
  openModal(`<div class="kick">${inGame?'Pausa':'Opções'}</div><h2 class="serif">${inGame?'Menu':'Opções'}</h2>
  <div class="opt"><label for="oTxt">Tamanho do texto</label><input id="oTxt" type="range" min="16" max="22" step="1" value="${o.txt}"></div>
  ${'speechSynthesis' in window ? `<div class="opt"><span>Narrar em voz alta</span>${tg('tts',o.tts)}</div>` : ''}
  <div class="opt"><label for="oMus">Música</label><input id="oMus" type="range" min="0" max="1" step=".1" value="${o.music}"></div>
  <div class="opt"><label for="oSfx">Efeitos</label><input id="oSfx" type="range" min="0" max="1" step=".1" value="${o.sfx}"></div>
  <div class="opt"><span>Reduzir movimento</span>${tg('calm',o.calm)}</div>
  <p class="hint">Texto baseado na Almeida Revista e Corrigida (ARC). Linhas entre aspas e marcadas “ARC” são citação exata; as demais seguem a ARC de perto. Confira cada referência na sua Bíblia.</p>
  <div class="row">${inGame?'<button class="btn" data-close>Voltar ao jogo</button><button class="btn ghost" id="oCaps">Capítulos</button>':'<button class="btn" data-close>Pronto</button>'}</div>`);
  $('#oTxt').oninput = e => { S.opts.txt = +e.target.value; applyOpts(); saveOpts(); };
  $('#oMus').oninput = e => { S.opts.music = +e.target.value; applyVol(); saveOpts(); };
  $('#oSfx').oninput = e => { S.opts.sfx = +e.target.value; applyVol(); saveOpts(); sfx('tap'); };
  $('#mcard').querySelectorAll('.toggle').forEach(t => t.onclick = () => { const k = t.dataset.t; S.opts[k] = !S.opts[k]; t.setAttribute('aria-pressed', S.opts[k]); if(k==='tts' && !S.opts.tts) try{speechSynthesis.cancel()}catch(e){} applyOpts(); saveOpts(); });
  const oc = $('#oCaps'); if(oc) oc.onclick = () => { closeModal(); openMenu(); };
}
function applyOpts(){
  document.documentElement.style.setProperty('--txt', S.opts.txt + 'px');
  const calm = S.opts.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#app').classList.toggle('calm', calm); S.opts._calm = calm;
}
function openHow(){
  openModal(`<div class="kick">Como jogar</div><h2 class="serif">Da saída de Ur a Belém</h2>
  <p><b>Para que serve:</b> percorrer a história da redenção do jeito que a Bíblia conta, de Abraão até o nascimento de Cristo, aprendendo a história e a teologia de cada passagem. No fim de cada capítulo, abram a Bíblia juntos.</p>
  <p><b>Ler:</b> toque na tela para passar cada fala. A referência aparece no fim de cada linha.</p>
  <p><b>Pontos claros</b> na cena são <b>registros históricos</b>. <b>Pontos azuis</b> são <b>notas de teologia</b>: mostram como o próprio Novo Testamento lê a passagem e como ela aponta para Cristo. O botão no canto de cima guarda tudo.</p>
  <p><b>Minijogos:</b> fazem o que o texto descreve: seguir o caminho no mapa, montar a árvore da família, edificar o altar. Não há derrota.</p>
  <p><b>No fim:</b> coloque os fatos em ordem e leia a passagem na Bíblia.</p>
  <p class="hint">Dica: um adulto lê em voz alta, ou ligue “Narrar em voz alta” nas Opções.</p>
  <div class="row"><button class="btn" data-close>Entendi</button></div>`);
}
$('#bMenu').onclick = e => { e.stopPropagation(); openOptions(true); };
$('#bOpts').onclick = () => { initAudio(); openOptions(false); };
$('#bHow').onclick = () => openHow();
$('#bNew').onclick = () => { initAudio(); openMenu(); };
$('#bContinue').onclick = () => { initAudio(); if(S.cap && capById(S.cap) && !S.done[S.cap]) goCap(S.cap, S.scene); else openMenu(); };
$('#bMenuBack').onclick = () => toTitle();
function toTitle(){ stopType(); try{speechSynthesis.cancel()}catch(e){} setCue('titulo'); show('title'); refreshTitle(); }
function refreshTitle(){
  let has = false; try{ const d = JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); has = !!(d && d.started && d.cap); }catch(e){}
  $('#bContinue').hidden = !has; $('#bNew').textContent = has ? 'Capítulos' : 'Começar';
  $('#bNew').className = has ? 'btn ghost' : 'btn'; $('#bNew').style.color = has ? 'var(--la2)' : '';
}
let ptVoice = null;
function speak(text){
  if(!S.opts.tts || !('speechSynthesis' in window)) return;
  try{ speechSynthesis.cancel();
    if(!ptVoice) ptVoice = speechSynthesis.getVoices().find(v=>/^pt(-|_)BR/i.test(v.lang)) || speechSynthesis.getVoices().find(v=>/^pt/i.test(v.lang)) || null;
    const u = new SpeechSynthesisUtterance(String(text)); u.lang = 'pt-BR'; u.rate = .95; if(ptVoice) u.voice = ptVoice; speechSynthesis.speak(u);
  }catch(e){}
}

/* ---------- início ---------- */
load(); applyOpts(); $('#titleArt').innerHTML = ARTE.titleArt(); refreshTitle(); cueName = 'titulo';
window.__T = { S, CAPS, get CAP(){return CAP}, get mode(){return mode}, get bi(){return bi}, get flags(){return flags}, get game(){return gameState}, goCap, openMenu };
