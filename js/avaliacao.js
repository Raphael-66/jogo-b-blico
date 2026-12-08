"use strict";
/* AVALIAÇÃO DOS TESTADORES — um formulário curto no fim de cada capítulo.
   As respostas ficam no aparelho e só saem quando a família toca em Enviar (WhatsApp ou compartilhar).
   Não pede nome, e-mail nem telefone. O texto enviado traz as respostas e as medidas do capítulo
   (tempo, leitura atenta, desafios com erro), para o Raphael colar na conversa com o Claude. */

/* As avaliações chegam por e-mail ao Raphael pelo FormSubmit (formsubmit.co), sem servidor próprio.
   No primeiro envio o FormSubmit manda um e-mail de ativação para este endereço; depois de confirmar, tudo chega sozinho.
   Sem internet, a avaliação fica guardada e sai na próxima vez que o jogo abrir conectado. */
const EMAIL_AVALIACOES = 'jraphael2505@gmail.com';
/* Número de WhatsApp para o envio alternativo, só dígitos com DDI e DDD. Vazio: a pessoa escolhe o contato. */
const CONTATO_WHATSAPP = '';

const PERGUNTAS = [
  {k:'div', q:'Foi divertido?', ops:[['1','😟'],['2','🙁'],['3','😐'],['4','🙂'],['5','😄']], obr:true},
  {k:'claro', q:'Vocês entenderam o que fazer em cada desafio?', ops:[['sim','Sim'],['mais ou menos','Mais ou menos'],['não','Não']], obr:true},
  {k:'volta', q:'Jogariam o próximo capítulo amanhã?', ops:[['sim','Sim'],['talvez','Talvez'],['não','Não']], obr:true},
  {k:'quem', q:'Quem jogou?', ops:[['adulto','Adulto sozinho'],['adulto e criança','Adulto com criança'],['criança','Criança sozinha']], lembra:true},
  {k:'idade', q:'Idade da criança mais nova', ops:[['sem criança','Sem criança'],['até 6','Até 6'],['7 a 9','7 a 9'],['10 a 12','10 a 12'],['13 ou mais','13+']], lembra:true}
];
const ABERTAS = [
  {k:'historia', q:'Em uma frase: o que aconteceu neste capítulo? (de preferência, a criança responde)'},
  {k:'legal', q:'Qual parte foi mais legal?'},
  {k:'chato', q:'Alguma parte foi chata, difícil ou confusa?'}
];

function formAvaliacao(){
  const box = $('#avalia'); if(!box) return;
  if(!S.opts.aval){ box.innerHTML = ''; return; }
  const ult = (S.aval || []).slice(-1)[0] || {}, r = {};
  PERGUNTAS.forEach(p => { if(p.lembra && ult[p.k]) r[p.k] = ult[p.k]; });
  const nomeCap = CAP;
  box.innerHTML = `<div class="box aval"><h3>Ajude a melhorar o jogo</h3>
    <p class="hint">Leva 1 minuto. Ao tocar em Enviar, as respostas vão por e-mail para o autor do jogo. Não escrevam nomes nem telefones.</p>
    ${PERGUNTAS.map(p => `<div class="aq"><p>${esc(p.q)}</p><div class="chips" data-k="${p.k}">${p.ops.map(([v, t]) => `<button class="chipbtn${r[p.k] === v ? ' sel' : ''}" data-v="${esc(v)}" aria-pressed="${r[p.k] === v}"${p.k === 'div' ? ` aria-label="${v} de 5"` : ''}>${esc(t)}</button>`).join('')}</div></div>`).join('')}
    ${ABERTAS.map(p => `<div class="aq"><label for="av-${p.k}">${esc(p.q)}</label><textarea id="av-${p.k}" rows="2" maxlength="400"></textarea></div>`).join('')}
    <div class="row"><button class="btn" id="avEnviar" disabled>Enviar avaliação</button><button class="btn ghost" id="avPular" style="color:var(--la2)">Agora não</button></div>
    <p class="hint" id="avMsg"></p></div>`;
  const pronto = () => PERGUNTAS.filter(p => p.obr).every(p => r[p.k]);
  box.querySelectorAll('.chips[data-k]').forEach(g => g.querySelectorAll('.chipbtn').forEach(b => b.onclick = () => {
    r[g.dataset.k] = b.dataset.v; sfx('tap', null, .5);
    g.querySelectorAll('.chipbtn').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
    $('#avEnviar').disabled = !pronto(); }));
  const registro = () => {
    const a = {cap: nomeCap.id, num: nomeCap.num, modo: S.opts.modo, data: new Date().toLocaleString('pt-BR', {dateStyle: 'short', timeStyle: 'short'}), versao: VERSAO_JOGO,
      min: trilha.ini ? Math.round((Date.now() - trilha.ini) / 60000) : null,
      atenta: S.stats[nomeCap.id] || null,
      erros: trilha.desafios.filter(d => d.e > 0).map(d => `${d.g} ${d.ref} (${d.e})`), ...r};
    ABERTAS.forEach(p => { const v = $('#av-' + p.k).value.trim(); if(v) a[p.k] = v; });
    return a;
  };
  $('#avEnviar').onclick = async () => {
    const a = registro(); (S.aval ||= []).push(a); save();
    $('#avEnviar').disabled = true; $('#avMsg').textContent = 'Enviando…';
    let ok = false; try { await enviarEmail(a); a.enviada = true; save(); ok = true; } catch(e){}
    box.innerHTML = ok ? `<div class="box aval"><h3>Obrigado!</h3><p>A avaliação foi enviada ao autor do jogo.</p></div>`
      : `<div class="box aval"><h3>Obrigado!</h3><p>Sem conexão agora. A avaliação ficou guardada e será enviada sozinha na próxima vez que o jogo abrir com internet.</p><div class="row"><button class="btn ghost" id="avWhats" style="color:var(--la2)">Mandar pelo WhatsApp</button></div></div>`;
    const w = $('#avWhats'); if(w) w.onclick = () => abrirWhats(textoAvaliacao(a), () => {});
  };
  $('#avPular').onclick = () => { box.innerHTML = ''; };
}

function textoAvaliacao(a){
  const l = [`#avaliacao Ur a Belém ${a.versao || ''}`.trim(),
    `Capítulo ${a.num} (${a.cap}) · modo ${a.modo} · ${a.data}`,
    `Tempo: ${a.min != null ? a.min + ' min' : '?'} · Leitura atenta: ${a.atenta ? a.atenta.ok + '/' + a.atenta.tot : '?'}`,
    `Diversão: ${a.div}/5 · Entendeu: ${a.claro} · Jogaria amanhã: ${a.volta}`,
    `Quem jogou: ${a.quem || '?'} · Criança mais nova: ${a.idade || '?'}`];
  if(a.historia) l.push(`O que aconteceu: ${a.historia}`);
  if(a.legal) l.push(`Mais legal: ${a.legal}`);
  if(a.chato) l.push(`Chato ou confuso: ${a.chato}`);
  l.push(`Desafios com erro: ${a.erros && a.erros.length ? a.erros.join('; ') : 'nenhum'}`);
  return l.join('\n');
}

async function enviarEmail(a){
  const r = await fetch(`https://formsubmit.co/ajax/${EMAIL_AVALIACOES}`, {method: 'POST',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify({_subject: `Avaliação do jogo: capítulo ${a.num}, diversão ${a.div}/5`, _template: 'box', _captcha: 'false',
      capitulo: `${a.num} (${a.cap})`, diversao: `${a.div}/5`, entendeu: a.claro, jogaria_amanha: a.volta, avaliacao: textoAvaliacao(a)})});
  const j = await r.json().catch(() => ({}));
  if(!(r.ok && String(j.success) === 'true')) throw new Error(j.message || ('HTTP ' + r.status));
}
/* manda as que ficaram guardadas; reenviar = as 5 últimas */
async function enviarAvaliacoes(lista){
  let n = 0;
  for(const a of lista){ try { await enviarEmail(a); a.enviada = true; n++; } catch(e){ break; } }
  save(); return n;
}
async function enviarPendentes(){
  if(!navigator.onLine) return 0;
  const p = (S.aval || []).filter(a => !a.enviada); return p.length ? enviarAvaliacoes(p) : 0;
}
setTimeout(() => { enviarPendentes().catch(() => {}); }, 4000);
function abrirWhats(texto, marca){
  const url = `https://wa.me/${CONTATO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const w = window.open(url, '_blank');
  if(w){ marca(); return; }
  try { navigator.clipboard.writeText(texto).then(() => { marca(); const m = $('#avMsg'); if(m) m.textContent = 'Texto copiado. Cole no WhatsApp para o Raphael.'; }); } catch(e){}
}
