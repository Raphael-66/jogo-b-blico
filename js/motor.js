/* =========================================================
   MOTOR — capítulos, cenas, falas, registros, minijogos e salvamento.
   Regra do projeto: a Escritura é a medida. Cada fala e narração traz
   a sua referência. Registros históricos e notas de teologia ficam
   separados do texto bíblico, sempre com a fonte.
   ========================================================= */
"use strict";
const $ = s => document.querySelector(s);
const SAVE_KEY = 'jogobiblico.v2', SAVE_VER = 2, VERSAO_JOGO = '0.136.0';
const DEF_OPTS = {txt:18, tts:false, music:.6, sfx:.8, calm:false, modo:'estudo', vib:true, aval:true};
const S = {ex: {}, aval: [], v:SAVE_VER, cap:null, scene:0, done:{}, notes:{}, rev:{}, stats:{}, dias:{ultimo:'', seq:0}, opts:{...DEF_OPTS}};
const CAPS = window.CAPS || [];
/* os estudos são numerados na ordem da história (a ordem em que os arquivos de dados carregam) */
{ const ord = window.ORDEM_ESTUDOS || [], pos = new Map(ord.map((id, i) => [id, i]));
  const slots = CAPS.map((c, i) => pos.has(c.id) ? i : -1).filter(i => i >= 0), sel = slots.map(i => CAPS[i]).sort((a, b) => pos.get(a.id) - pos.get(b.id));
  slots.forEach((i, k) => { CAPS[i] = sel[k]; }); }
CAPS.forEach((c, i) => { c.num = i + 1; });

const ERAS = window.ERAS || [];
const capById = id => CAPS.find(c => c.id === id);
let CAP = null, SC = null, Q = [], bi = 0, flags = {}, mode = 'idle', typing = null, typingFull = '', gameState = null;

const WHO = {'O Senhor':'#9A6B00','José':'#9E3324','Jacó':'#6B4E2E','Israel':'#6B4E2E','Os irmãos':'#5A4A3A','Rúben':'#3F6E9E','Judá':'#8A5A2B','Um homem':'#5E6B3A',
  'Abrão':'#7A3B20','Sarai':'#3F6E9E','Ló':'#5E7A3E','Faraó':'#8A6A2A','Estêvão':'#4A4A6A',
  'Melquisedeque':'#6A3F8A','O rei de Sodoma':'#5A4A3A','Agar':'#7A5A2E','O Anjo do Senhor':'#9A6B00','Sara':'#3F6E9E','Abraão':'#7A3B20','Isaque':'#4A6A3A','Os homens de Sodoma':'#5A4A3A','Os anjos':'#4A4A6A','Deus':'#9A6B00','O Anjo de Deus':'#9A6B00','Rebeca':'#3F6E9E','Esaú':'#8A3B20','O servo':'#5E6B3A','Labão e Betuel':'#5A4A3A','Labão':'#5A6B3A','Lia':'#6A4A7A','O homem':'#4A4A6A','O copeiro':'#5E6B3A','Os espias':'#5A4A3A','Calebe':'#5E6B3A','Josué e Calebe':'#5E6B3A','O Senhor Deus':'#9A6B00','A serpente':'#4E5A3A','Adão':'#7A3B20','Eva':'#3F6E9E','Caim':'#8A3B20','Jó':'#6B4E2E','Eliú':'#4A4A6A','Os homens':'#5A4A3A','Raabe':'#9E3324','Josué':'#5E6B3A','Gideão':'#6B4E2E','Sansão':'#8A5A2B','Rute':'#3F6E9E','Noemi':'#6A4A7A','Boaz':'#7A3B20','As mulheres':'#5A4A3A','Corá':'#8A3B20','A jumenta':'#6B6460','Balaão':'#6A4A7A','Balaque':'#8A5A2B','Os levitas':'#5A4A3A','Acã':'#8A5A2B','O Príncipe do exército do Senhor':'#9A6B00','Acsa':'#7A4E9A','Adoni-Bezeque':'#5A3A2A','Jael':'#8A4A6A','Maria':'#4A6A9A','Malaquias':'#5A3A6A','Ageu':'#7A4A2A','Sofonias':'#7A6A3A','Habacuque':'#4A5A8A','Naum':'#6A4A3A','Miqueias':'#5A7A4A','Jonas':'#3A6A7A','Obadias':'#8A5A3A','Amós':'#7A5A3A','Joel':'#4A6A8A','Oseias':'#6A4A6A','Nabucodonosor':'#8A6A2A','Daniel':'#3A6A6A','Ezequiel':'#4A5A7A','Baruque':'#6A7A5A','Jeremias':'#5A6A7A','O amado':'#5A4A7A','A esposa':'#8A4A5A','O Pregador':'#6A5A4A','A mãe de Lemuel':'#8A5A6A','Agur':'#6A5A3A','A Sabedoria':'#9A7A3A','O pai':'#5A4A3A','Os exilados':'#5A5A6A','Moisés':'#6A4A3A','Etã':'#6A5A3A','Hemã':'#5A5A7A','Asafe':'#6A4A7A','Os filhos de Corá':'#5A6A3A','O acusador':'#5A3A3A','A mulher de Jó':'#7A5A6A','Elifaz':'#5A6A7A','Bildade':'#6A7A5A','Zofar':'#7A6A5A','Harbona':'#5A6A7A','Memucã':'#6A5A4A','Ester':'#9A4A6A','Mardoqueu':'#4A6A5A','Hamã':'#8A3A2A','Assuero':'#9A7A3A','Zeres':'#6A3A5A','Neemias':'#3A7A6A','Artaxerxes':'#8A6A3A','Sambalate':'#7A3A4A','Tobias':'#6A4A3A','Os pobres':'#7A7A6A','Semaías':'#5A4A6A','Zorobabel':'#7A6A2A','Esdras':'#4A5A8A','Secanias':'#5A8A6A','Zacarias':'#5A7A9A','Amazias':'#7A6A4A','Obede':'#4A7A5A','Ciro':'#9A6A2A','Amasai':'#6A7A3A','Jabez':'#8A6A3A','O povo':'#6A6A6A','Abias':'#5A6A9A','Asa':'#4A7A6A','Azarias':'#7A5A4A','Hanani':'#6A5A8A','Jaaziel':'#3A7A8A','Hulda':'#4A3A6A','Isaías':'#7A5A2A','Ezequias':'#3A6A5A','Rabsaqué':'#6A2A3A','Hilquias':'#2A4A6A','Josias':'#5A6A2A','O rei Joás':'#6A3A2A','Jeú':'#3A4A7A','O filho do profeta':'#3A5A6A','Hazael':'#7A4A3A','A menina':'#5A3A6A','A sunamita':'#4A6A3A','Eliseu':'#6A5A2A','Os servos de Naamã':'#2A5A6A','Naamã':'#7A3A5A','Elias':'#8A3A1E','Acabe':'#5A2A3A','O homem de Deus':'#4A5A3A','Jeroboão':'#6A4A2A','O profeta':'#3A4A6A','Nabote':'#5A6A3A','A viúva':'#7A5A4A','Micaías':'#3A5A5A','Josafá':'#4A6A5A','Roboão':'#6A3A4A','Os anciãos':'#5A5A4A','Salomão':'#7A5A1E','A outra mulher':'#6A4A5A','A mãe do menino':'#8A5A4A','A rainha de Sabá':'#5A3A6A','Aías':'#4A5A6A','Joabe':'#6A3A3A','Natã':'#3A5A7A','Urias':'#5A6A4A','Itai':'#6A5A3A','O amalequita':'#7A3A2A','Abner':'#5A4A6A','Mefibosete':'#4A6A5A','Golias':'#5A4A3A','Davi':'#3A5A8A','Abisai':'#5A6A4A','Abigail':'#7A4A6A','Nabal':'#6A4A3A','Saul':'#6A3A3A','Jônatas':'#3A6A5A','Jessé':'#6A5A3A','O escudeiro':'#5A5A4A','Elcana':'#5A6A4A','Ana':'#8A4A6A','Eli':'#6A5A4A','Samuel':'#3A5A7A','O mensageiro':'#6A4A3A','A mulher de Fineias':'#7A4A5A','Os filisteus':'#7A3A2A','Os anciãos de Israel':'#5A4A6A','A mãe de Mica':'#7A5A4A','O levita':'#4A5A7A','Os danitas':'#6A4A3A','Manoá':'#6A5A3A','A mulher de Manoá':'#7A4E6A','Os homens de Judá':'#5A6A3A','Dalila':'#8A3A5A','Joás':'#6A5A3A','Os efraimitas':'#4E6A3A','O midianita':'#7A3A2A','Os anciãos de Gileade':'#5A4A6A','Fineias':'#2F5F8A','Os filhos de Rúben e de Gade':'#5A6E3A','Os gibeonitas':'#5A4A3A','Débora':'#3F6E9E','Baraque':'#5E6B3A','Mica':'#8A3B20','Jefté':'#6B4E2E','A filha de Jefté':'#3F6E9E','Eúde':'#5E6B3A','Abimeleque':'#8A3B20','Jotão':'#4A6A3A','Os segadores':'#5A4A3A','O remidor':'#5A6B3A','Os anciãos e o povo':'#5A4A3A','Jesus':'#9E3324','Pedro':'#3F6E9E','Os servos de Faraó':'#5A4A3A','Jetro':'#6A4A7A','Os artesãos':'#5E6B3A'};
const kid = () => S.opts.modo === 'crianca';
const tipN = () => kid() ? 1 : 2;
const noteOn = k => { const n = CAP && CAP.notes[k]; return !!n && !(kid() && n.estudo); };
const visNotes = () => Object.keys(CAP.notes).filter(noteOn);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

/* ---------- salvamento ---------- */
function load(){
  try{
    const d = JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); if(!d || typeof d!=='object') return;
    S.cap = capById(d.cap) ? d.cap : null;
    S.scene = Number.isInteger(d.scene) && d.scene >= 0 ? d.scene : 0;
    S.done = d.done && typeof d.done==='object' ? d.done : {};
    S.notes = d.notes && typeof d.notes==='object' ? d.notes : {};
    S.rev = d.rev && typeof d.rev==='object' ? d.rev : {};
    S.stats = d.stats && typeof d.stats==='object' ? d.stats : {};
    S.dias = d.dias && typeof d.dias==='object' && Number.isInteger(d.dias.seq) ? d.dias : {ultimo:'', seq:0};
    S.opts = {...DEF_OPTS, ...(d.opts||{}), modo: 'estudo'};
    S.caderno = d.caderno && typeof d.caderno==='object' ? d.caderno : {};
    S.ex = d.ex && typeof d.ex==='object' ? d.ex : {};
    /* até a 0.135.0 a data da revisão era gravada como texto ("2026-12-22"), e o versículo nunca voltava para o treino */
    for(const k in S.rev){ const r = S.rev[k]; if(r && typeof r.t === 'string') r.t = Date.parse(r.t) || 0; }
    S.lido = d.lido && typeof d.lido==='object' ? d.lido : {};
    S.aval = Array.isArray(d.aval) ? d.aval.slice(-60) : [];
    S.atlas = d.atlas && typeof d.atlas==='object' ? d.atlas : {};
  }catch(e){}
}
function save(){ try{ localStorage.setItem(SAVE_KEY, JSON.stringify({...S, started:true})); avisaSalvar(true); return true; }catch(e){ avisaSalvar(false); return false; } }
/* memória cheia ou bloqueada: avisa em vez de perder as anotações em silêncio; some sozinho quando voltar a salvar */
let avisoFechado = false;
function avisaSalvar(ok){
  let a = $('#avisoSalvar');
  if(ok){ if(a) a.remove(); return; }
  if(a || avisoFechado) return;
  a = document.createElement('div'); a.id = 'avisoSalvar'; a.setAttribute('role', 'alert');
  a.innerHTML = '<span><b>Não foi possível salvar neste aparelho.</b> Libere espaço ou saia do modo anônimo. Antes de fechar o aplicativo, copie as suas anotações ou use “Exportar meu caderno”.</span><button class="btn">Entendi</button>';
  a.querySelector('button').onclick = () => { avisoFechado = true; a.remove(); };
  document.body.appendChild(a);
}
function saveOpts(){ try{ const d = JSON.parse(localStorage.getItem(SAVE_KEY)||'null') || {started:false}; d.opts = S.opts; localStorage.setItem(SAVE_KEY, JSON.stringify(d)); }catch(e){ avisaSalvar(false); } }
const notesOf = id => (S.notes[id] ||= []);

/* ---------- telas ---------- */
function show(id){ if(id !== 'estudo' && typeof calaEstudo === 'function') calaEstudo(); document.querySelectorAll('.screen').forEach(e => { const on = e.id === id; if(on && !e.classList.contains('on')){ e.classList.remove('chegou'); void e.offsetWidth; e.classList.add('chegou'); } e.classList.toggle('on', on); }); window.scrollTo(0,0);
  if(id !== 'title' && !(history.state && history.state.dentro)) try { history.pushState({dentro:true}, ''); } catch(e){} }
/* gesto de voltar do Android e tecla Esc: fecha a janela aberta, sai da cena para o menu, do menu para o início */
function voltar(){
  if($('#modal').classList.contains('on')){ closeModal(); return true; }
  const on = document.querySelector('.screen.on'), id = on && on.id;
  if(id === 'scene' || id === 'end' || id === 'estudo' || id === 'atlas'){ stopType(); openMenu(); return true; }
  if(id === 'menu' && $('#bBusca').value){ $('#bBusca').value = ''; BUSCA.mostra(); return true; }
  if(id === 'menu'){ toTitle(); return false; }
  return false;
}
addEventListener('popstate', () => { if(voltar()) try { history.pushState({dentro:true}, ''); } catch(e){} });
addEventListener('keydown', e => { if(e.key === 'Escape'){ e.preventDefault(); if(voltar() === false && document.querySelector('#menu.on')) toTitle(); } });

/* pontos da estrada do menu calculados em JS (a mesma curva de RD), sem medir o SVG: medir força o navegador a montar a página antes da hora */
const pontoEstrada = (() => { const bz = (p0, p1, p2, p3, t) => { const u = 1 - t; return u*u*u*p0 + 3*u*u*t*p1 + 3*u*t*t*p2 + t*t*t*p3; };
  const seg = [[6,30, 50,6, 90,44, 140,26], [140,26, 190,8, 230,8, 294,24]], pts = [];
  for(const [x0,y0,x1,y1,x2,y2,x3,y3] of seg) for(let i = pts.length ? 1 : 0; i <= 60; i++){ const t = i / 60; pts.push({x: bz(x0,x1,x2,x3,t), y: bz(y0,y1,y2,y3,t)}); }
  const acc = [0]; for(let i = 1; i < pts.length; i++) acc.push(acc[i-1] + Math.hypot(pts[i].x - pts[i-1].x, pts[i].y - pts[i-1].y));
  const L = acc[acc.length - 1];
  return f => { const d = Math.max(0, Math.min(1, f)) * L; let i = 1; while(i < acc.length - 1 && acc[i] < d) i++; const k = (d - acc[i-1]) / ((acc[i] - acc[i-1]) || 1);
    return {x: pts[i-1].x + (pts[i].x - pts[i-1].x) * k, y: pts[i-1].y + (pts[i].y - pts[i-1].y) * k}; }; })();
/* o som é preparado depois que a tela aparece: criar o áudio no meio do toque atrasava a abertura */
const audioDepois = () => setTimeout(() => { try { initAudio(); } catch(e){} }, 400);
function openMenu(){
  stopType(); setCue('titulo'); show('menu');
  const cont = $('#eras'); let h = '';
  const total = CAPS.length + ERAS.reduce((n, e) => n + (e.planned || []).length, 0), feitos = CAPS.filter(c => S.done[c.id]).length;
  const prox = CAPS.find(c => !S.done[c.id]);
  const RD = 'M6 30C50 6 90 44 140 26S230 8 294 24', pf = (feitos / total * 100).toFixed(1), pd = (CAPS.length / total * 100).toFixed(1);
  h += `<div class="estrada" style="--feito:${pf}"><div class="estrada-t"><b>${feitos} de ${CAPS.length}</b> estudos concluídos · ${CAPS.length} de ${total} já disponíveis</div><svg viewBox="0 0 300 46" role="img" aria-label="Estrada do Éden a Belém: ${feitos} de ${total} paradas"><path class="e0" d="${RD}" pathLength="100"/><path class="e2" d="${RD}" pathLength="100" stroke-dasharray="${pd} 100"/><path class="e1" d="${RD}" pathLength="100"/><g class="pin" data-p="${feitos / total}"><circle r="6"/></g></svg><div class="estrada-pts"><span>Éden</span><span>Belém</span></div></div>`;
  const vista = S.opts.vista === 'livros' ? 'livros' : 'historia';
  h += `<div class="vistas" role="tablist"><button class="chip${vista === 'historia' ? ' sel' : ''}" data-vista="historia" role="tab" aria-selected="${vista === 'historia'}">Ordem da história</button><button class="chip${vista === 'livros' ? ' sel' : ''}" data-vista="livros" role="tab" aria-selected="${vista === 'livros'}">Por livro</button></div>`;
  const cartao = ({c, p}) => {
    if(c){ const done = !!S.done[c.id], L = livroDe(c.ref);
      return `<button class="capcard${done?' done':''}${c === prox ? ' prox' : ''}" data-cap="${c.id}"><span class="num">${done ? (typeof seloSVG === 'function' ? seloSVG(c) : '✓') : c.num}</span><span><b>${esc(c.title)}</b><small>${esc(c.ref)}${c === prox ? ' · próximo' : ''}</small></span></button>`; }
    const L = livroDe(p[1]), prof = vista === 'historia' && L && L.secao === 'Profetas';
    return `<div class="capcard soon"><span class="num">${vista === 'historia' ? (p[3] || p[2] || '·') : '·'}</span><span><b>${esc(p[0])}</b><small>${prof ? '<i class="tagp">Profetas</i> ' : ''}${esc(p[1])} · em produção</small></span></div>`;
  };
  /* os módulos ainda em produção ficam numa gaveta: a lista fica leve e o que está pronto aparece primeiro */
  /* o conteúdo das gavetas só entra na página quando a gaveta abre: o menu fica leve no celular */
  const gavetas = [];
  const lista = its => { const prontos = its.filter(it => it.c), plan = its.filter(it => !it.c);
    let s = prontos.map(cartao).join('');
    if(plan.length) s += prontos.length
      ? `<details class="emprod" data-g="${gavetas.push(plan.map(cartao).join('')) - 1}"><summary><span>${plan.length} ${plan.length === 1 ? 'módulo' : 'módulos'} em produção</span></summary></details>`
      : plan.map(cartao).join('');
    return s; };
  /* cada era (ou livro) é uma gaveta: fechada, mostra só o título e o progresso; a do próximo estudo abre sozinha */
  const abertos = S.opts.abertos || {};
  const gaveta = (k, titulo, sub, its, intro) => {
    const prontos = its.filter(it => it.c), fe = prontos.filter(it => S.done[it.c.id]).length, temProx = prontos.some(it => it.c === prox);
    const aberto = temProx || abertos[k], corpo = (intro ? `<p class="era-p">${esc(intro)}</p>` : '') + lista(its);
    const pct = prontos.length ? Math.round(fe / prontos.length * 100) : 0;
    const prog = prontos.length ? `${fe} de ${prontos.length} feitos` : 'em produção';
    return `<details class="era${fe && fe === prontos.length ? ' completa' : ''}" data-k="${esc(k)}" data-ids=",${prontos.map(it => it.c.id).join(',')},"${aberto ? ' open' : ` data-g="${gavetas.push(corpo) - 1}"`}>`
      + `<summary class="era-h"><span class="era-t"><h3 class="serif">${esc(titulo)}</h3><small><span class="refv">${esc(sub)}</span>${sub ? ' · ' : ''}<span class="era-prog">${prog}</span></small>`
      + (prontos.length ? `<i class="era-bar" style="--p:${pct}%"></i>` : '') + `</span><span class="era-seta" aria-hidden="true"></span></summary>`
      + (aberto ? corpo : '') + `</details>`;
  };
  if(vista === 'historia'){
    let secAtual = null;
    for(const era of ERAS){
      if(era.secao !== secAtual){ if(secAtual) h += `</div>`; secAtual = era.secao; h += `<div class="secao"><h2 class="secao-h serif">${esc(era.secao)}</h2>`; }
      const caps = CAPS.filter(c => c.era === era.id);
      const itensEra = [...caps.map(c => ({n:c.num, c})), ...(era.planned||[]).map(p => ({n:p[2] || 999, p}))].sort((x, y) => x.n - y.n);
      h += gaveta('h:' + era.id, era.t, era.ref, itensEra, era.intro);
    }
    if(secAtual) h += `</div>`;
  } else {
    /* dentro de cada livro, a ordem é a dos capítulos (Sl 1 antes de Sl 23), venha o estudo de que era vier */
    const posRef = r => { const m = String(r).replace(/^\d?\s*[A-Za-zÀ-ú]+\s*/, '').match(/^(\d+)(?::(\d+))?/); return m ? +m[1] * 1000 + (+m[2] || 0) : 0; };
    const itens = [...CAPS.map(c => ({c, L: livroDe(c.ref), n: posRef(c.ref) + c.num / 1e4 + (/^Revisão/.test(c.title) ? 1e6 : 0)})), ...ERAS.flatMap(e => (e.planned || []).map(p => ({p, L: livroDe(p[1]), n: posRef(p[1]) + .5 + (/^Revisão/.test(p[0]) ? 1e6 : 0)})))].filter(x => x.L);
    for(const sec of SECOES){
      const doSec = itens.filter(x => x.L.secao === sec); if(!doSec.length) continue;
      h += `<div class="secao"><h2 class="secao-h serif">${esc(sec)}</h2>`;
      const livros = [...new Set(doSec.map(x => x.L.ordem))].sort((a, b) => a - b);
      for(const o of livros){
        const doLivro = doSec.filter(x => x.L.ordem === o).sort((x, y) => x.n - y.n);
        h += gaveta('l:' + o, LIVROS[o][1], '', doLivro);
      }
      h += `</div>`;
    }
  }
  cont.innerHTML = h; treinoBtn();
  const liga = raiz => raiz.querySelectorAll('[data-cap]').forEach(b => b.onclick = () => { audioDepois(); goCap(b.dataset.cap, 0); });
  const ligaProd = raiz => raiz.querySelectorAll('details.emprod').forEach(d => d.addEventListener('toggle', () => { if(d.open && d.dataset.g){ d.insertAdjacentHTML('beforeend', gavetas[+d.dataset.g]); delete d.dataset.g; } }));
  ligaProd(cont);
  cont.querySelectorAll('details.era').forEach(d => d.addEventListener('toggle', () => {
    if(d.open && d.dataset.g){ d.insertAdjacentHTML('beforeend', gavetas[+d.dataset.g]); delete d.dataset.g; liga(d); ligaProd(d); }
    const ab = {...(S.opts.abertos || {})}; if(d.open) ab[d.dataset.k] = 1; else delete ab[d.dataset.k]; S.opts.abertos = ab; save();
    if(d.open) sfx('pagina'); }));
  { const e0 = cont.querySelector('.estrada .e0'), pin = cont.querySelector('.estrada .pin');
    if(e0 && pin){ const pos = f => { const q = pontoEstrada(f); pin.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`); };
      pos(+pin.dataset.p);
      /* o peregrino caminha de Ur até onde você está, junto com a tinta da estrada */
      if(!S.opts.calm && !matchMedia('(prefers-reduced-motion: reduce)').matches && +pin.dataset.p > 0){
        const t0 = performance.now() + 150, dur = 1400, alvo = +pin.dataset.p;
        const passo = t => { const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; pos(alvo * e); if(k < 1) requestAnimationFrame(passo); };
        pos(0); requestAnimationFrame(passo); } } }
  setTimeout(() => { const p = cont.querySelector('.prox'); if(p && feitos) p.scrollIntoView({block:'center'}); }, 30);
  liga(cont);
  cont.querySelectorAll('[data-vista]').forEach(b => b.onclick = () => { S.opts.vista = b.dataset.vista; save(); openMenu(); $('#menu').scrollTop = 0; });
}

function goCap(id, sceneIdx=0){
  if(sceneIdx === 0){ corrida = {ok: 0, tot: 0}; trilha = {ini: Date.now(), desafios: []}; }
  CAP = capById(id); if(!CAP) return openMenu();
  S.cap = id; goScene(Math.min(sceneIdx, CAP.scenes.length-1));
}
function goScene(i){
  S.scene = i; SC = CAP.scenes[i]; ppVistos = new Set(); flags = {...(SC.flags||{})}; Q = SC.beats.slice(); bi = 0; SC.extraHot = [];
  save(); show('scene'); setCue(SC.cue === undefined ? null : SC.cue);
  const sc = $('#scene'); sc.classList.remove('entra'); void sc.offsetWidth; sc.classList.add('entra');
  $('#place b').textContent = SC.place; $('#place span').textContent = SC.ref;
  updChip(); render(); runBeat();
}
function hotsNow(){ return [...(SC.hot||[]), ...(SC.extraHot||[])].filter(h => (!h.when || flags[h.when]) && noteOn(h.n)); }
function hotspot(h){
  const note = CAP.notes[h.n], teo = note && note.tipo === 'teo', done = notesOf(CAP.id).includes(h.n);
  const w = h.label.length*8 + 20;
  return `<g class="hot${teo?' teo':''}${done?' done':''}" data-hot="${h.n}" role="button" tabindex="0" aria-label="${esc(h.label)}"><circle cx="${h.x}" cy="${h.y}" r="30" fill="transparent"/><circle class="ring" cx="${h.x}" cy="${h.y}" r="17"/><circle class="dot" cx="${h.x}" cy="${h.y}" r="8"/><rect x="${h.x-w/2}" y="${h.y-48}" width="${w}" height="24" rx="12" class="lab"/><text x="${h.x}" y="${h.y-31}" text-anchor="middle">${esc(h.label)}</text></g>`;
}
let ppVistos = new Set();
function render(){
  let s = ARTE.DEFS + ARTE.BG[SC.bg](flags);
  if(mode === 'explore') hotsNow().forEach(h => s += hotspot(h));
  $('#bg').innerHTML = s;
  document.querySelectorAll('#bg .pp').forEach(g => { const k = g.dataset.pp; if(!ppVistos.has(k)){ ppVistos.add(k); g.classList.add('chega'); } });
  const b = Q[bi], id = b && mode === 'say' && b.who && PID[b.who];
  if(id) document.querySelectorAll(`#bg [data-pp="${id}"]`).forEach((g, i) => { g.classList.add('fala'); if(i) g.classList.add('semnome'); });
}
const PID = {'Abrão':'abrao','Abraão':'abrao','Sarai':'sarai','Sara':'sarai','Ló':'lo','Faraó':'farao','Melquisedeque':'melq','José':'jose','Jacó':'jaco','Israel':'jaco','Agar':'agar','Isaque':'isaque','Rebeca':'rebeca','Esaú':'esau','O servo':'servo','Rúben':'ruben','Judá':'juda','Os irmãos':'irmaos','Um homem':'homem','Labão':'labao','O copeiro':'copeiro','Lia':'lia','Raquel':'raquel'};
function updChip(){ $('#regN').textContent = CAP ? notesOf(CAP.id).filter(noteOn).length : 0; }

function runBeat(){
  stopType(); $('#extra').innerHTML = ''; $('#next').style.display = 'none';
  const b = Q[bi]; if(!b) return nextScene();
  if(b.set) Object.assign(flags, b.set);
  if(b.hotAdd) SC.extraHot.push(...b.hotAdd);
  if(b.game){ render(); return startGame(b); }
  if(b.end) return endChapter();
  if(b.explore){ if(!hotsNow().length) return advance(); mode = 'explore'; render(); return showExplore(b); }
  mode = 'say'; render(); say(b.who||'', (kid() && b.kid) ? b.kid : (b.nar||b.t), !b.who, b.ref);
}
function advance(){ if(mode === 'say') sfx('pagina'); bi++; runBeat(); }
function nextScene(){ if(S.scene + 1 < CAP.scenes.length) goScene(S.scene + 1); else endChapter(); }

function say(who, text, nar, ref){
  const w = $('#who'); w.textContent = who; w.style.background = WHO[who] || '#6b4e2e';
  const el = $('#txt'); el.className = nar ? 'nar' : (/^(O Senhor|Deus|O Anjo)/.test(who) ? 'deus' : '');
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
  const ps = kid() ? [m.kid || m.p[0]] : m.p;
  return `<div class="kick ${teo?'kteo':''}">${isNew?'Novo · ':''}${teo?'Teologia':(m.estudo?'Pergunta de estudo':'Registro histórico')}</div><h2 class="serif">${esc(m.t)}</h2>${ps.map(x=>`<p>${esc(x)}</p>`).join('')}<div class="src">${esc(m.src)}</div>`;
}
function openNote(k, isNew){ const m = CAP.notes[k]; openModal(noteHTML(m, isNew) + `<div class="row"><button class="btn" data-close>Fechar</button></div>`); speak(m.t + '. ' + (kid() ? (m.kid || m.p[0]) : m.p.join(' '))); }
function openNoteList(){
  const ks = visNotes(), mine = notesOf(CAP.id);
  openModal(`<div class="kick">${mine.length} de ${ks.length}</div><h2 class="serif">Registros e teologia</h2>${ks.map(k => mine.includes(k) ? `<p><b>${CAP.notes[k].tipo==='teo'?'Teologia':'História'} · ${esc(CAP.notes[k].t)}.</b> ${esc(kid() ? (CAP.notes[k].kid || CAP.notes[k].p[0]) : CAP.notes[k].p.join(' '))}<br><span class="hint">${esc(CAP.notes[k].src)}</span></p>` : `<p class="hint">Ainda não encontrado.</p>`).join('')}<div class="row"><button class="btn" data-close>Fechar</button></div>`);
}
$('#scene').addEventListener('click', e => {
  if(e.target.closest('#topbar') || e.target.closest('button')) return;
  const hot = e.target.closest('[data-hot]');
  if(mode === 'explore'){ if(hot) tapHot(hot.dataset.hot); return; }
  if(mode === 'say'){ $('#scene').classList.remove('primeira'); const nx = $('#next'); nx.classList.remove('pula'); void nx.offsetWidth; nx.classList.add('pula'); if(!finishType()){ sfx('tap', null, .35); advance(); } }
});
$('#scene').addEventListener('keydown', e => { const hot = e.target.closest && e.target.closest('[data-hot]'); if(hot && mode === 'explore' && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); tapHot(hot.dataset.hot); } });
$('#regChip').onclick = e => { e.stopPropagation(); if(CAP) openNoteList(); };

/* =========================================================
   MINIJOGOS — cada um reproduz o que o versículo descreve
   ========================================================= */
const G = $('#game');
const later = (f, ms) => { const g = gameState; setTimeout(() => { if(gameState && gameState === g) f(); }, ms); };
function startGame(b){ mode = 'game'; gameState = {kind:b.game, err:0, n:0, b}; $('#who').textContent = ''; $('#txt').className = 'nar'; G.classList.add('on'); GAMES[b.game](b); }
function endGame(){ if(gameState) contaDecisao(gameState.b, gameState.erros || 0); G.classList.remove('on'); G.innerHTML = ''; gameState = null; mode = 'say'; marcaDia(); advance(); }
function setTxt(t, ref){ $('#txt').innerHTML = esc(t) + (ref ? ` <span class="refv">${esc(ref)}</span>` : ''); speak(t); }
const svgOpen = `<svg class="full" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">`;
function doneBtn(label='Continuar'){ $('#extra').innerHTML = `<div class="row"><button class="btn dark" id="bOn">${label}</button></div>`; $('#bOn').onclick = e => { e.stopPropagation(); endGame(); }; }
function helpLine(){ if(gameState.err >= tipN() && gameState.tip) $('#extra').innerHTML = `<div class="hint">Dica: ${esc(gameState.tip)}</div>`; }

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
    const draw = () => { MAPA.jogo(G, b.map, {at:b.at, route:b.route||[b.at], alvos:[b.to], hint: gameState.err >= tipN() ? b.to : null}, k => pick(k)); };
    const pick = k => {
      if(gameState.done) return;
      if(k === b.to){
        gameState.done = true; sfx('choice');
        MAPA.jogo(G, b.map, {at:b.to, route:[...(b.route||[b.at]), b.to]}, () => {});
        $('#txt').innerHTML = esc(b.ok) + ` <span class="refv">${esc(b.ref)}</span>`;
        let h = `<div class="row">`; if(b.note){ addNote(b.note); h += `<button class="btn" id="bRead">Ler o registro</button>`; }
        $('#extra').innerHTML = h + `<button class="btn dark" id="bOn">Continuar</button></div>`;
        if(b.note) $('#bRead').onclick = e => { e.stopPropagation(); openNote(b.note, false); };
        $('#bOn').onclick = e => { e.stopPropagation(); endGame(); };
      } else if(k !== b.at){ sfx('wrong'); gameState.err++; $('#txt').innerHTML = esc(b.wrong) + ` <span class="refv">${esc(b.ref)}</span>`; draw(); }
    };
    setTxt(b.prompt, b.ref); draw();
    const P = ARTE.MAPS[b.map].places, ks = Object.keys(P).filter(k => !P[k].minor && !P[k].region && k !== b.at);
    $('#extra').innerHTML = `<details class="lista"><summary>Prefere escolher numa lista?</summary><div class="chips">${ks.map(k => `<button class="chipbtn" data-p="${k}">${esc(P[k].n)}</button>`).join('')}</div></details>`;
    $('#extra').querySelectorAll('[data-p]').forEach(c => c.onclick = e => { e.stopPropagation(); pick(c.dataset.p); });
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
        if(c.dataset.o === n.ans){ sfx('choice'); gameState.n++; gameState.err = 0; ask(); } else { sfx('wrong'); gameState.err++; c.classList.add('shake'); later(ask, 380); } });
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
        if(c.dataset.c === it.c){ sfx('choice'); placed[it.c].push(it.t); gameState.n++; gameState.err = 0; ask(); } else { sfx('wrong'); gameState.err++; c.classList.add('shake'); later(ask, 380); } });
    };
    const drawBoard = () => {
      G.innerHTML = `<div class="board">${b.cats.map(c=>`<div class="col"><h4>${esc(c)}</h4>${placed[c].map(t=>`<p>“${esc(t)}”</p>`).join('')}</div>`).join('')}</div>`;
    };
    ask();
  },
  /* "O que o texto diz?": ops[0] é a frase do versículo; as outras o texto não diz */
  texto(b){
    const R = ARTE.rng(b.q.length * 7 + 3), base = kid() ? b.ops.slice(0, 3) : b.ops.slice();
    const ops = base.map((t, i) => ({t, ok: i === 0, k: R()})).sort((x, y) => x.k - y.k);
    G.innerHTML = '';
    const ask = () => {
      $('#txt').innerHTML = `<b>${esc(b.q)}</b>`; $('#txt').className = '';
      $('#extra').innerHTML = `<div class="opts">${ops.map((o, i) => `<button class="opbtn" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>` + (gameState.err >= tipN() ? `<div class="hint">Dica: releia ${esc(b.ref)}. ${esc(b.tip || '')}</div>` : '');
      $('#extra').querySelectorAll('.opbtn').forEach(c => c.onclick = e => { e.stopPropagation(); const o = ops[+c.dataset.i];
        if(o.ok){ sfx('choice'); gameState.n = 1; $('#txt').innerHTML = `Isso mesmo: “${esc(o.t)}” <span class="refv">${esc(b.ref)}</span>`; speak(o.t); doneBtn(); }
        else { sfx('wrong'); gameState.err++; c.classList.add('shake','no'); later(ask, 450); } });
    };
    speak(b.q); ask();
  },
  /* Quem disse? cada fala ligada a quem o texto diz que falou */
  quem(b){
    G.innerHTML = '';
    const ask = () => {
      if(gameState.n >= b.items.length){ setTxt(b.done || 'Você ligou cada fala a quem a disse.', b.ref); doneBtn(); return; }
      const it = b.items[gameState.n];
      $('#txt').className = ''; $('#txt').innerHTML = `<b>Quem disse?</b><br>“${esc(it.t)}” <span class="refv">${esc(it.ref)}</span>`;
      $('#extra').innerHTML = `<div class="chips">${b.ops.map(o => `<button class="chipbtn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>` + (gameState.err >= tipN() ? `<div class="hint">Dica: releia ${esc(it.ref)}.</div>` : '');
      $('#extra').querySelectorAll('.chipbtn').forEach(c => c.onclick = e => { e.stopPropagation();
        if(c.dataset.o === it.who){ sfx('choice'); gameState.n++; gameState.err = 0; ask(); } else { sfx('wrong'); gameState.err++; c.classList.add('shake'); later(ask, 400); } });
    };
    speak('Quem disse?'); ask();
  },
  /* versículo para guardar: tocar as palavras na ordem */
  versiculo(b){
    const words = b.v.split(' '), R = ARTE.rng(b.v.length);
    let pos = kid() ? Math.floor(words.length / 3) : 0;
    const pool = words.map((w, i) => ({w, i, k: R(), used: i < pos})).sort((x, y) => x.k - y.k);
    G.innerHTML = '';
    const draw = () => {
      $('#txt').className = '';
      if(pos >= words.length){ $('#txt').innerHTML = `<b>Versículo para guardar</b><div class="vline">${esc(b.v)}</div><span class="refv">${esc(b.ref)} (ARC)</span>`; speak(b.v); doneBtn(); return; }
      $('#txt').innerHTML = `<b>Versículo para guardar</b> <span class="refv">${esc(b.ref)}</span><div class="vline">${words.slice(0, pos).map(esc).join(' ')}<span class="caret">▌</span></div>`;
      $('#extra').innerHTML = `<div class="chips">${pool.map((o, j) => o.used ? '' : `<button class="chipbtn${gameState.err >= tipN() && o.w === words[pos] ? ' hintb' : ''}" data-j="${j}">${esc(o.w)}</button>`).join('')}</div>`;
      $('#extra').querySelectorAll('.chipbtn').forEach(c => c.onclick = e => { e.stopPropagation(); const o = pool[+c.dataset.j];
        if(o.w === words[pos]){ sfx('tap', null, .8); o.used = true; pos++; gameState.err = 0; draw(); }
        else { sfx('wrong'); gameState.err++; c.classList.add('shake'); later(draw, 350); } });
    };
    draw();
  },
  /* separar o que o texto cita */
  objetos(b){
    const R = ARTE.rng(b.items.length * 13), items = b.items.map((o, i) => ({...o, i, k: R(), on: false})).sort((x, y) => x.k - y.k);
    G.innerHTML = '';
    const draw = msg => {
      $('#txt').className = ''; $('#txt').innerHTML = `<b>${esc(b.prompt)}</b> <span class="refv">${esc(b.ref)}</span>` + (msg ? `<div class="hint">${esc(msg)}</div>` : '');
      $('#extra').innerHTML = `<div class="chips">${items.map((o, j) => `<button class="chipbtn${o.on ? ' sel' : ''}" data-j="${j}" aria-pressed="${o.on}">${esc(o.t)}</button>`).join('')}</div><div class="row"><button class="btn" id="bChk">Pronto</button></div>`;
      $('#extra').querySelectorAll('.chipbtn').forEach(c => c.onclick = e => { e.stopPropagation(); const o = items[+c.dataset.j]; o.on = !o.on; sfx('tap', null, .6); draw(); });
      $('#bChk').onclick = e => { e.stopPropagation();
        const falta = items.filter(o => o.ok && !o.on).length, sobra = items.filter(o => !o.ok && o.on).length;
        if(!falta && !sobra){ sfx('choice'); gameState.n = 1; setTxt(b.done, b.ref); doneBtn(); return; }
        sfx('wrong'); gameState.err++;
        draw(gameState.err >= tipN() ? `Releia ${b.ref}: ${falta ? 'falta(m) ' + falta : ''}${falta && sobra ? ' e ' : ''}${sobra ? sobra + ' não está(ão) no texto' : ''}.` : 'Ainda não é o que o texto cita. Confira de novo.'); };
    };
    draw();
  },
  /* contar as estrelas (Gn 15:5): ninguém consegue */
  estrelas(b){
    const R = ARTE.rng(15); let s = svgOpen + `<rect width="400" height="700" fill="#0c1026"/>`;
    for(let i = 0; i < 260; i++){ const x = R()*400, y = R()*520, r = R()*1.6 + .4; s += `<circle class="st" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r+5).toFixed(1)}" fill="transparent"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(.4+R()*.6).toFixed(2)}" pointer-events="none"/>`; }
    G.innerHTML = s + `</svg>`; setTxt(b.prompt, b.ref);
    G.querySelectorAll('.st').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); if(el.dataset.d) return; el.dataset.d = 1; el.setAttribute('fill', '#F3DDA8'); gameState.n++; sfx('star', null, gameState.n % 12);
      if(gameState.n < 12) $('#txt').textContent = `Estrelas contadas: ${gameState.n}… e ainda há centenas.`;
      else if(gameState.n === 12){ setTxt(b.done, b.ref); doneBtn(); } }));
  },
  /* achar na cena o detalhe que o versículo cita */
  achar(b){
    const draw = () => {
      G.innerHTML = svgOpen + `<rect class="miss" width="400" height="700" fill="transparent"/>` + (gameState.err >= tipN() ? `<circle cx="${b.x}" cy="${b.y}" r="${b.r + 10}" fill="none" stroke="#FFF1C2" stroke-width="4" stroke-dasharray="6 6"/>` : '') + `<circle class="alvo" cx="${b.x}" cy="${b.y}" r="${b.r}" fill="transparent"/></svg>`;
      G.querySelector('.miss').addEventListener('click', e => { e.stopPropagation(); if(gameState.n) return; sfx('wrong'); gameState.err++; $('#txt').innerHTML = esc(gameState.err >= tipN() ? 'Olhe onde o círculo aponta.' : 'Ainda não. Releia o versículo e procure de novo.') + ` <span class="refv">${esc(b.ref)}</span>`; draw(); });
      G.querySelector('.alvo').addEventListener('click', e => { e.stopPropagation(); if(gameState.n) return; gameState.n = 1; sfx('choice'); setTxt(b.done, b.ref); doneBtn(); });
    };
    setTxt(b.prompt, b.ref); draw();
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
  },
  /* completar a palavra que falta na fala que acabou de ser lida */
  lacuna(b){
    const src = fonteLacuna(Q, bi, b.w, kid());
    const R = ARTE.rng(b.w.length * 11 + 5), ops = [b.w, ...b.ops].map((t, i) => ({t, ok: i === 0, k: R()})).sort((x, y) => x.k - y.k);
    const quem = src.who ? `Complete a fala de ${src.who}:` : 'Complete o que o texto diz:';
    const frase = (fill, cls) => esc(src.t.slice(0, src.i)) + `<span class="lac ${cls}">${fill}</span>` + esc(src.t.slice(src.i + src.m.length));
    G.innerHTML = '';
    const ask = () => {
      $('#txt').className = ''; $('#txt').innerHTML = `<b>${esc(quem)}</b><div class="vline">“${frase('&nbsp;?&nbsp;', '')}”</div><span class="refv">${esc(src.ref)}</span>`;
      $('#extra').innerHTML = `<div class="chips">${ops.map((o, i) => `<button class="chipbtn${gameState.err >= tipN() && o.ok ? ' hintb' : ''}" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>`;
      $('#extra').querySelectorAll('.chipbtn').forEach(c => c.onclick = e => { e.stopPropagation(); const o = ops[+c.dataset.i];
        if(o.ok){ sfx('encaixa'); gameState.n = 1; $('#txt').innerHTML = `<b>Isso mesmo.</b><div class="vline">“${frase(esc(src.m), 'ok')}”</div><span class="refv">${esc(src.ref)}</span>`; speak(src.t); doneBtn(); }
        else { sfx('wrong'); gameState.err++; c.classList.add('shake','no'); later(ask, 420); } });
    };
    speak(quem); ask();
  },
  /* pôr os fatos da cena em ordem */
  ordem(b){
    const R = ARTE.rng(b.items.join('').length), pool = b.items.map((t, i) => ({t, i, k: R()})).sort((x, y) => x.k - y.k);
    if(pool.every((o, j) => o.i === j)) pool.push(pool.shift());
    let pos = 0;
    const draw = () => {
      G.innerHTML = `<div class="board ordem"><ol>${b.items.map((t, i) => i < pos ? `<li class="ok">${esc(t)}</li>` : `<li class="vaga">${i === pos ? '?' : ''}</li>`).join('')}</ol></div>`;
      if(pos >= b.items.length){ setTxt(b.done, b.ref); doneBtn(); return; }
      $('#txt').className = ''; $('#txt').innerHTML = `<b>${esc(b.prompt || 'Toque nos fatos na ordem em que aconteceram.')}</b> <span class="refv">${esc(b.ref)}</span>`;
      $('#extra').innerHTML = `<div class="opts">${pool.map((o, j) => o.i < pos ? '' : `<button class="opbtn${gameState.err >= tipN() && o.i === pos ? ' hintb' : ''}" data-j="${j}">${esc(o.t)}</button>`).join('')}</div>`;
      $('#extra').querySelectorAll('.opbtn').forEach(c => c.onclick = e => { e.stopPropagation(); const o = pool[+c.dataset.j];
        if(o.i === pos){ sfx('passo', null, pos); pos++; gameState.err = 0; draw(); }
        else { sfx('wrong'); gameState.err++; c.classList.add('shake','no'); later(draw, 420); } });
    };
    speak(b.prompt || 'Toque nos fatos na ordem em que aconteceram.'); draw();
  },
  /* traçar a viagem inteira no mapa, parada por parada */
  rota(b){
    const route = [b.at], P = ARTE.MAPS[b.map].places; let pos = 0;
    const draw = () => { MAPA.jogo(G, b.map, {at: route[route.length - 1], route, alvos: b.stops, hint: pos < b.stops.length && gameState.err >= tipN() ? b.stops[pos] : null}, k => pick(k)); };
    const pick = k => {
      if(pos >= b.stops.length) return;
      if(k === b.stops[pos]){ route.push(k); pos++; gameState.err = 0; sfx('rota', null, pos); draw();
        if(pos >= b.stops.length){ setTxt(b.done, b.ref); doneBtn(); }
        else { $('#txt').innerHTML = `${esc(P[k].n)}: ${esc(b.legs[pos - 1])} <span class="refv">${esc(b.refs[pos - 1])}</span><br><b>E depois?</b>`; lista(); } }
      else if(k !== route[route.length - 1]){ sfx('wrong'); gameState.err++; $('#txt').innerHTML = `Ainda não. ${esc(b.tips[pos])} <span class="refv">${esc(b.refs[pos])}</span>`; draw(); lista(); }
    };
    const lista = () => { const ks = Object.keys(P).filter(k => !P[k].minor && !P[k].region && !route.includes(k));
      $('#extra').innerHTML = `<details class="lista"><summary>Prefere escolher numa lista?</summary><div class="chips">${ks.map(k => `<button class="chipbtn" data-p="${k}">${esc(P[k].n)}</button>`).join('')}</div></details>`;
      $('#extra').querySelectorAll('[data-p]').forEach(c => c.onclick = e => { e.stopPropagation(); pick(c.dataset.p); }); };
    setTxt(b.prompt, b.ref); draw(); lista();
  }
};

/* acha, na última fala da cena, a palavra que a lacuna esconde */
function fonteLacuna(Q, bi, w, kidMode){
  const rx = new RegExp('(^|[^\\p{L}])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^\\p{L}]|$)', 'iu');
  for(let i = bi - 1; i >= 0; i--){ const q = Q[i], t = q.nar || q.t; if(!t) continue;
    for(const cand of (kidMode && q.kid ? [q.kid, t] : [t])){ const m = rx.exec(cand); if(m) return {t: cand, i: m.index + m[1].length, m: m[2], ref: q.ref, who: q.who || ''}; }
    return null; }
  return null;
}

/* =========================================================
   FIM DO CAPÍTULO
   ========================================================= */
let tlN = 0, tlErr = 0;
function endChapter(){
  S.done[CAP.id] = true; if(corrida.tot) S.stats[CAP.id] = {ok: corrida.ok, tot: corrida.tot}; marcaDia(); save(); mode = 'idle'; setCue('tapete'); show('end');
  setTimeout(() => { brilho(innerWidth / 2, 120, 24); sfx('star', null, 7); vib(25); }, 250);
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
      if(tlN === ev.length) [...$('#tl').children].sort((a, b) => a.dataset.e - b.dataset.e).forEach(x => $('#tl').appendChild(x));
    } else { tlErr++; sfx('wrong'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); if(tlErr >= 2){ const nx = $(`#tl [data-e="${tlN}"]`); if(nx) nx.classList.add('hint'); } }
  });
  $('#ntTitle').textContent = CAP.nt.t; $('#ntBody').innerHTML = CAP.nt.p.map(x => `<p>${esc(x[0])} <span class="refv">${esc(x[1])}</span></p>`).join('');
  const ks = visNotes(), mine = notesOf(CAP.id);
  $('#regEnd').textContent = `· ${mine.length} de ${ks.length}`;
  $('#regList').innerHTML = ks.map(k => mine.includes(k) ? `<button data-r="${k}">${CAP.notes[k].tipo==='teo'?'Teologia':'História'} · ${esc(CAP.notes[k].t)}</button>` : `<div class="off">Ainda não encontrado</div>`).join('');
  $('#regList').querySelectorAll('[data-r]').forEach(b => b.onclick = () => openNote(b.dataset.r, false));
  $('#endRead').textContent = CAP.read;
  const idx = CAPS.indexOf(CAP), proms = CAPS.slice(0, idx + 1).filter(c => c.promessa && (S.done[c.id] || c === CAP));
  let h = '';
  const st = S.stats[CAP.id];
  if(st) h += `<div class="box atenta"><h3>Leitura atenta</h3><p><b class="rola" data-n="${st.ok}">0</b> de ${st.tot} decisões acertadas de primeira, sem dica.</p><p class="hint">${st.ok === st.tot ? 'Você leu o texto com muita atenção.' : 'Errar faz parte: cada erro devolveu o versículo para você conferir.'}</p></div>`;
  const due = typeof versDue === 'function' ? versDue().length : 0, prox = CAPS[CAPS.indexOf(CAP) + 1];
  h += `<div class="box gancho"><h3>Amanhã</h3><p>${prox ? `Próximo capítulo: <b>${esc(prox.title)}</b> (${esc(prox.ref)}).` : 'Revise os versículos desta era.'} ${due ? `E ${due} versículo(s) para treinar.` : 'O versículo de hoje volta para revisão em um dia.'}</p></div>`;
  if(CAP.versiculo) h += `<div class="box"><h3>Versículo para guardar</h3><p class="serif vbig">${esc(CAP.versiculo.v)}</p><span class="refv">${esc(CAP.versiculo.ref)} (ARC)</span></div>`;
  if(proms.length) h += `<div class="box"><h3>A linha da promessa</h3><ol class="prom">${proms.map(c => `<li class="${c === CAP ? 'now' : ''}">${esc(c.promessa.t)} <span class="refv">${esc(c.promessa.ref)}</span></li>`).join('')}<li class="fut">…até Belém, onde nasce o Salvador <span class="refv">Lc 2:11</span></li></ol></div>`;
  if(CAP.conversa) h += `<div class="box"><h3>Para conversar em família</h3><ol class="conv">${CAP.conversa.map(q => `<li>${esc(q)}</li>`).join('')}</ol></div>`;
  $('#endExtra').innerHTML = h;
  formAvaliacao();
  const r = $('#endExtra .rola'); if(r){ const alvo = +r.dataset.n, t0 = performance.now(); const passo = t => { const k = Math.min(1, (t - t0) / 700); r.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3))); if(k < 1) requestAnimationFrame(passo); }; requestAnimationFrame(passo); }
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
  ${'speechSynthesis' in window ? `<div class="opt"><span>Narrar ao abrir o estudo</span>${tg('tts',o.tts)}</div>` : ''}
  <div class="opt"><label for="oMus">Música</label><input id="oMus" type="range" min="0" max="1" step=".1" value="${o.music}"></div>
  <div class="opt"><label for="oSfx">Efeitos</label><input id="oSfx" type="range" min="0" max="1" step=".1" value="${o.sfx}"></div>
  <div class="opt"><span>Reduzir movimento</span>${tg('calm',o.calm)}</div>
  ${'vibrate' in navigator ? `<div class="opt"><span>Vibrar ao acertar</span>${tg('vib',o.vib)}</div>` : ''}
  <div class="opt"><span>Pedir avaliação no fim do capítulo</span>${tg('aval',o.aval)}</div>
  ${(S.aval||[]).length ? `<div class="opt"><span>${S.aval.some(a => !a.enviada) ? S.aval.filter(a => !a.enviada).length + ' avaliação(ões) não enviada(s)' : 'Avaliações guardadas: ' + S.aval.length}</span><button class="btn ghost" id="oAval" style="color:var(--la2)">${S.aval.some(a => !a.enviada) ? 'Enviar' : 'Enviar de novo'}</button></div>` : ''}
  <div class="opt"><a href="privacidade.html" target="_blank" rel="noopener">Política de privacidade</a><button class="btn ghost" id="oApaga">Apagar meus dados</button></div>
  <p class="hint">Versão ${VERSAO_JOGO}. Texto baseado na Almeida Revista e Corrigida (ARC). Linhas entre aspas e marcadas “ARC” são citação exata; as demais seguem a ARC de perto. Confira cada referência na sua Bíblia.</p>
  <div class="row">${inGame?'<button class="btn" data-close>Voltar ao jogo</button><button class="btn ghost" id="oCaps">Capítulos</button>':'<button class="btn" data-close>Pronto</button>'}</div>`);
  $('#oTxt').oninput = e => { S.opts.txt = +e.target.value; applyOpts(); saveOpts(); };
  $('#oMus').oninput = e => { S.opts.music = +e.target.value; applyVol(); saveOpts(); };
  $('#oSfx').oninput = e => { S.opts.sfx = +e.target.value; applyVol(); saveOpts(); sfx('tap'); };
  $('#mcard').querySelectorAll('.toggle').forEach(t => t.onclick = () => { const k = t.dataset.t; S.opts[k] = !S.opts[k]; t.setAttribute('aria-pressed', S.opts[k]); if(k==='tts' && !S.opts.tts){ calaEstudo(); try{speechSynthesis.cancel()}catch(e){} } applyOpts(); saveOpts(); });
  $('#oApaga').onclick = confirmaApagar;
  const oc = $('#oCaps'); if(oc) oc.onclick = () => { closeModal(); openMenu(); };
  const oa = $('#oAval'); if(oa) oa.onclick = async () => { const p = S.aval.filter(a => !a.enviada), l = p.length ? p : S.aval.slice(-5); oa.disabled = true; oa.textContent = 'Enviando…'; const n = await enviarAvaliacoes(l); oa.textContent = n ? `Enviada(s): ${n}` : 'Sem conexão'; };
}
/* apaga tudo o que o app guarda neste aparelho; pede confirmação porque não há cópia em outro lugar */
function confirmaApagar(){
  openModal(`<div class="kick">Privacidade</div><h2 class="serif">Apagar meus dados?</h2><p>Isto apaga deste aparelho o progresso, as anotações do caderno, os versículos, as avaliações e as opções. Não dá para desfazer.</p><p class="hint">Avaliações que você já enviou não são apagadas por aqui: veja a política de privacidade.</p><div class="row"><button class="btn" data-close>Cancelar</button><button class="btn ghost" id="oApagaSim">Apagar tudo</button></div>`);
  $('#oApagaSim').onclick = () => { try { localStorage.removeItem(SAVE_KEY); } catch(e){} location.reload(); };
}
function applyOpts(){
  document.documentElement.style.setProperty('--txt', S.opts.txt + 'px');
  const calm = S.opts.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#app').classList.toggle('calm', calm); S.opts._calm = calm;
}
function openHow(){
  openModal(`<div class="kick">Como estudar</div><h2 class="serif">Plenitude</h2>
  <p><i>Os que morreram na fé foram "confessando que eram estrangeiros e peregrinos na terra" (Hb 11:13, ARC). Abraão saiu de Ur sem saber para onde ia; o povo de Deus caminhou pela promessa até Belém.</i></p>
  <p><b>Para que serve:</b> estudar a história do povo de Deus como a Escritura a conta, de Abraão até o nascimento de Cristo. A Bíblia é a medida: cada linha traz o seu versículo.</p>
  <p><b>Antes de cada estudo:</b> leia o trecho indicado na sua Bíblia (Almeida Revista e Corrigida).</p>
  <p><b>1. Observar:</b> o texto cena por cena, com registros de história e de teologia e exercícios sobre o que o texto diz.</p>
  <p><b>2. Interpretar:</b> perguntas com comentário e comparação de passagens. Escreva a sua resposta antes de ver o comentário.</p>
  <p><b>3. Cristo nesta passagem:</b> como o texto aponta para Cristo e como o Novo Testamento o lê.</p>
  <p><b>4. Aplicar e guardar:</b> perguntas para você ou o seu grupo, com respostas salvas no seu caderno (dá para exportar), o versículo para guardar e a linha do tempo.</p>
  <p class="hint">Para estudo pessoal, em dupla, em família ou em grupo. Funciona sem internet depois da primeira visita e pode ser instalado na tela do celular.</p>
  <div class="row"><button class="btn" data-close>Entendi</button></div>`);
}
$('#bMenu').onclick = e => { e.stopPropagation(); openOptions(true); };
$('#bOpts').onclick = () => { initAudio(); openOptions(false); };
$('#bHow').onclick = () => openHow();
/* o botão principal leva à lista de estudos (o caminho), onde o próximo estudo já aparece destacado */
$('#bNew').onclick = () => { audioDepois(); openMenu(); };
$('#bContinue').onclick = () => { audioDepois(); if(S.cap && capById(S.cap) && !S.done[S.cap]) goCap(S.cap, S.scene); else openMenu(); };
$('#bMenuBack').onclick = () => toTitle();
$('#bAtlas').onclick = () => abrirAtlas(0);
$('#bAtlVolta').onclick = () => openMenu();
const DIA = 864e5;
const versDue = () => CAPS.filter(c => S.done[c.id] && c.versiculo).filter(c => { const r = S.rev[c.id]; return !r || Date.now() - r.t >= Math.pow(2, r.n) * DIA; });
function treinoBtn(){ const n = versDue().length; $('#bVers').textContent = n ? `Treinar versículos (${n})` : 'Meus versículos'; }
function treinar(fila){
  const c = fila[0]; if(!c){ openModal(`<div class="kick">Treino</div><h2 class="serif">Tudo revisado</h2><p>Os versículos voltam a aparecer em 1, 2, 4, 8 dias, e assim por diante, para ficarem guardados no coração.</p><div class="row"><button class="btn" data-close>Fechar</button></div>`); treinoBtn(); return; }
  const words = c.versiculo.v.split(' '), R = ARTE.rng(Date.now() % 997), pool = words.map((w, i) => ({w, k: R(), used: false})).sort((a, b) => a.k - b.k);
  let pos = kid() ? Math.floor(words.length / 3) : 0, err = 0;
  const draw = () => {
    if(pos >= words.length){ const r = S.rev[c.id] || {n: 0}; S.rev[c.id] = {n: err < 2 ? Math.min(r.n + 1, 6) : 0, t: Date.now()}; save(); sfx('choice');
      openModal(`<div class="kick">${esc(c.title)}</div><h2 class="serif">Muito bem!</h2><p class="serif vbig" style="color:var(--noz)">${esc(c.versiculo.v)}</p><p class="hint">${esc(c.versiculo.ref)} (ARC) · volta em ${Math.pow(2, S.rev[c.id].n)} dia(s)</p><div class="row"><button class="btn" id="tNext">${fila.length > 1 ? 'Próximo' : 'Concluir'}</button></div>`);
      $('#tNext').onclick = () => treinar(fila.slice(1)); return; }
    openModal(`<div class="kick">Treino · ${fila.length} para revisar</div><h2 class="serif">${esc(c.versiculo.ref)}</h2><div class="vline">${words.slice(0, pos).map(esc).join(' ')}<span class="caret">▌</span></div><div class="chips">${pool.map((o, j) => o.used ? '' : `<button class="chipbtn${err >= tipN() && o.w === words[pos] ? ' hintb' : ''}" data-j="${j}">${esc(o.w)}</button>`).join('')}</div><div class="row"><button class="btn ghost" data-close>Parar</button></div>`);
    $('#mcard').querySelectorAll('[data-j]').forEach(b => b.onclick = () => { const o = pool[+b.dataset.j];
      if(o.w === words[pos]){ o.used = true; pos++; sfx('tap', null, .8); draw(); } else { err++; sfx('wrong'); b.classList.add('shake'); setTimeout(draw, 350); } });
  };
  draw();
}
$('#bVers').onclick = () => {
  const due = versDue(), vs = CAPS.filter(c => S.done[c.id] && c.versiculo);
  openModal(`<div class="kick">${vs.length} guardados · ${due.length} para revisar</div><h2 class="serif">Meus versículos</h2>${due.length ? `<div class="row" style="justify-content:flex-start"><button class="btn" id="bTreino">Treinar agora (${due.length})</button></div>` : ''}${vs.length ? vs.map(c => `<p><b>${esc(c.versiculo.v)}</b><br><span class="hint">${esc(c.versiculo.ref)} (ARC) · ${esc(c.title)}</span></p>`).join('') : '<p class="hint">Termine um capítulo para guardar o primeiro versículo.</p>'}<div class="row"><button class="btn" data-close>Fechar</button></div>`);
  const t = $('#bTreino'); if(t) t.onclick = () => treinar(due.slice(0, 5));
};
function toTitle(){ stopType(); try{speechSynthesis.cancel()}catch(e){} setCue('titulo'); show('title'); refreshTitle(); }
function refreshTitle(){
  const vd = versDoDia(), vt = $('#vDia');
  if(vt && vd) vt.innerHTML = `<span class="kick">Versículo do dia</span><span class="serif">“${esc(vd.versiculo.v)}”</span><span class="refv">${esc(vd.versiculo.ref)}</span><span class="vacoes"><button class="vbt" id="vEst">Estudar: ${esc(vd.title)}</button><button class="vbt" id="vShare">Compartilhar</button></span>${S.dias.seq > 1 ? `<span class="dias">${S.dias.seq} dias com a Palavra</span>` : ''}`;
  if(vt && vd){ $('#vEst').onclick = () => { audioDepois(); goCap(vd.id, 0); };
    $('#vShare').onclick = async () => { const t = `“${vd.versiculo.v}” (${vd.versiculo.ref}, ARC)\n\nVersículo do dia no Plenitude: ${location.href.split('#')[0]}`;
      try { if(navigator.share) await navigator.share({text: t}); else { await navigator.clipboard.writeText(t); $('#vShare').textContent = 'Copiado'; } } catch(e){} }; }
  let has = false; try{ const d = JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); has = !!(d && d.started && d.cap); }catch(e){}
  $('#bContinue').hidden = !has; $('#bNew').textContent = 'Estudos';
  $('#bNew').className = has ? 'btn ghost' : 'btn'; $('#bNew').style.color = has ? 'var(--la2)' : '';
}
let ptVoice = null;
function speak(text){
  if(!S.opts.tts || !('speechSynthesis' in window)) return;
  try{ speechSynthesis.cancel();
    escolheVoz();
    speechSynthesis.speak(fala(text));
  }catch(e){}
}
function escolheVoz(){ if(!ptVoice) ptVoice = speechSynthesis.getVoices().find(v=>/^pt(-|_)BR/i.test(v.lang)) || speechSynthesis.getVoices().find(v=>/^pt/i.test(v.lang)) || null; }
function fala(text){ const u = new SpeechSynthesisUtterance(String(text)); u.lang = 'pt-BR'; u.rate = .95; if(ptVoice) u.voice = ptVoice; return u; }

/* ---------- início ---------- */
function decisoes(c){ let n = 0; for(const sc of c.scenes) for(const b of sc.beats){ const g = b.game; if(!g) continue;
  if(['texto','versiculo','objetos','map','achar','lacuna'].includes(g)) n++; else if(g === 'quem' || g === 'classificar') n += b.items.length; else if(g === 'ordem') n += b.items.length - 1; else if(g === 'rota') n += b.stops.length; else if(g === 'arvore') n += b.nodes.filter(x => !x.fixed).length; } return n; }
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  navigator.serviceWorker.register('sw.js').catch(() => {});
  /* o app abre da cópia do aparelho; quando uma versão nova termina de baixar, a tela inicial se atualiza sozinha.
     No meio de um estudo nada recarrega: a versão nova entra na próxima abertura. */
  let tinha = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if(tinha && document.querySelector('#title.on') && !document.querySelector('#modal.on')) location.reload(); tinha = true; });
}
/* se o index.html veio de uma cópia antiga e os scripts são novos (ou o contrário), recarrega uma vez da rede */
{ const mv = document.querySelector('meta[name="versao"]'), v = mv && mv.content;
  if(v !== VERSAO_JOGO && navigator.onLine && location.protocol.startsWith('http')){
    try { if(sessionStorage.getItem('recarregou') !== VERSAO_JOGO){ sessionStorage.setItem('recarregou', VERSAO_JOGO); location.replace(location.pathname + '?v=' + VERSAO_JOGO); } } catch(e){} } }
/* ---------- juice: o retorno de cada toque (calmo desliga partículas e vibração) ---------- */
let lastPt = {x: innerWidth / 2, y: innerHeight * .7};
document.addEventListener('pointerdown', e => { lastPt = {x: e.clientX, y: e.clientY}; }, true);
const vib = ms => { if(S.opts.vib && !S.opts._calm && navigator.vibrate) try { navigator.vibrate(ms); } catch(e){} };
function brilho(x, y, n = 14, cor = '#F3C969'){
  if(S.opts._calm) return;
  const box = document.createElement('div'); box.className = 'brilho'; box.style.left = x + 'px'; box.style.top = y + 'px';
  for(let i = 0; i < n; i++){ const a = (i / n) * Math.PI * 2 + Math.random() * .4, d = 34 + Math.random() * 40, sp = document.createElement('i');
    sp.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px'); sp.style.setProperty('--dy', (Math.sin(a) * d - 12).toFixed(0) + 'px'); sp.style.background = cor; box.appendChild(sp); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 800);
}
const _sfx = sfx;
sfx = function(kind, ...r){
  _sfx(kind, ...r);
  if(['choice','encaixa','passo','rota'].includes(kind)){ brilho(lastPt.x, lastPt.y); vib(15); }
  else if(kind === 'wrong'){ vib(40); if(gameState) gameState.erros = (gameState.erros || 0) + 1; }
  else if(kind === 'mem'){ brilho(lastPt.x, lastPt.y, 10, '#8EC0F0'); vib(10); }
};
/* leitura atenta: decisões acertadas de primeira (mede o capítulo; não é pontuação para competir) */
let corrida = {ok: 0, tot: 0}, trilha = {ini: 0, desafios: []};
function contaDecisao(b, erros){ const d = decisoes({scenes:[{beats:[b]}]}); if(!d) return; trilha.desafios.push({g: b.game, ref: b.ref || (b.game === 'lacuna' ? b.w : ''), d, e: erros}); corrida.tot += d; corrida.ok += Math.max(0, d - erros); }
/* ---------- hábito com graça: dias com a Palavra (falhar um dia não zera) ---------- */
/* o dia do calendário da pessoa: em UTC, no Brasil, o dia virava às 21h */
const hoje = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
function marcaDia(){ const h = hoje(), u = S.dias.ultimo; if(u === h) return;
  const gap = u ? Math.round((Date.parse(h) - Date.parse(u)) / 864e5) : 99;
  S.dias = {ultimo: h, seq: gap <= 2 ? S.dias.seq + 1 : 1}; save(); refreshTitle(); }
/* versículo do dia: todos os versículos dos estudos, um por dia, sem repetir até a lista acabar.
   A ordem é embaralhada com uma semente por ciclo, então cada volta tem uma ordem nova. */
function versDoDia(dia){
  const pool = CAPS.filter(c => c.versiculo); if(!pool.length) return null;
  const n = dia != null ? dia : Math.floor(Date.parse(hoje()) / 864e5), ciclo = Math.floor(n / pool.length);
  let s = (ciclo * 2654435761 + 97) >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const ord = pool.map((c, i) => i); for(let i = ord.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
  return pool[ord[n % pool.length]];
}
window.__T = { VERSAO: VERSAO_JOGO, get trilha(){return trilha}, textoAvaliacao: a => textoAvaliacao(a), fonteLacuna, voltar, S, CAPS, decisoes, marcaDia, versDoDia, get corrida(){return corrida}, versDue, treinar, get CAP(){return CAP}, get mode(){return mode}, get bi(){return bi}, get flags(){return flags}, get game(){return gameState}, goCap, openMenu };
load(); applyOpts(); $('#titleArt').innerHTML = ARTE.titleArt(); refreshTitle(); cueName = 'titulo';

/* Tocar num animal ou objeto das gravuras: ele faz o seu som (audio.js: somDe) e dá um pulinho.
   Na cena, durante a narração, o toque no desenho não avança o texto. */
document.addEventListener('click', e => {
  const alvo = e.target, g = alvo && alvo.closest && alvo.closest('[data-som]');
  if(!g || (alvo.classList && alvo.classList.contains('fundo')) || alvo.closest('summary, [data-hot], button, a')) return;
  try { somDe(g.dataset.som); } catch(err){}
  if(g.classList.contains('som')){ g.classList.remove('soa'); g.getBoundingClientRect(); g.classList.add('soa'); setTimeout(() => g.classList.remove('soa'), 500); }
  if(g.closest('#scene') && typeof mode !== 'undefined' && mode === 'say') e.stopPropagation();
}, true);
