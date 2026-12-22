"use strict";
/* AVALIAÇÃO DOS TESTADORES — um formulário curto no fim de cada capítulo.
   As respostas ficam no aparelho e só saem quando a família toca em Enviar (WhatsApp ou compartilhar).
   Não pede nome, e-mail, telefone nem idade (o app é usado também por adolescentes). O que é enviado
   está descrito em privacidade.html: mudou aqui, mude lá. O texto enviado traz as respostas e as medidas do capítulo
   (tempo, leitura atenta, desafios com erro), para o Raphael colar na conversa com o Claude. */

/* As avaliações chegam por e-mail ao Raphael pelo FormSubmit (formsubmit.co), sem servidor próprio.
   No primeiro envio o FormSubmit manda um e-mail de ativação para este endereço; depois de confirmar, tudo chega sozinho.
   Sem internet, a avaliação fica guardada e sai na próxima vez que o jogo abrir conectado. */
const EMAIL_AVALIACOES = 'jraphael2505@gmail.com';
/* Número de WhatsApp para o envio alternativo, só dígitos com DDI e DDD. Vazio: a pessoa escolhe o contato. */
const CONTATO_WHATSAPP = '';

const PERGUNTAS = [
  {k:'div', q:'O estudo foi interessante?', ops:[['1','😟'],['2','🙁'],['3','😐'],['4','🙂'],['5','😄']], obr:true},
  {k:'aprendeu', q:'Você aprendeu algo novo sobre o texto?', ops:[['sim','Sim'],['um pouco','Um pouco'],['não','Não']], obr:true},
  {k:'claro', q:'Ficou claro o que fazer em cada passo?', ops:[['sim','Sim'],['mais ou menos','Mais ou menos'],['não','Não']], obr:true},
  {k:'volta', q:'Faria o próximo estudo?', ops:[['sim','Sim'],['talvez','Talvez'],['não','Não']], obr:true},
  {k:'quem', q:'Como você estudou?', ops:[['sozinho','Sozinho'],['dupla ou família','Em dupla ou família'],['grupo','Em grupo (célula, classe)']], lembra:true}
];
const ABERTAS = [
  {k:'historia', q:'O que você aprendeu de novo neste estudo?'},
  {k:'legal', q:'O que foi mais útil?'},
  {k:'chato', q:'Algo foi chato, difícil ou confuso?'}
];

/* até a versão 0.135.0 o formulário pedia a faixa de idade: apaga do aparelho o que ficou guardado, antes de qualquer envio */
if((S.aval || []).some(a => a && 'idade' in a)){ S.aval.forEach(a => { if(a) delete a.idade; }); save(); }

function formAvaliacao(){
  const box = $('#avalia'); if(!box) return;
  if(!S.opts.aval){ box.innerHTML = ''; return; }
  const ult = (S.aval || []).slice(-1)[0] || {}, r = {};
  PERGUNTAS.forEach(p => { if(p.lembra && ult[p.k]) r[p.k] = ult[p.k]; });
  const nomeCap = CAP;
  box.innerHTML = `<div class="box aval"><h3>Ajude a melhorar o estudo</h3>
    <p class="hint">Leva 1 minuto. Ao tocar em Enviar, as respostas, o tempo de estudo e os exercícios com erro vão por e-mail para o autor do aplicativo, pelo serviço FormSubmit. É opcional. Não escreva nomes, telefones nem assuntos pessoais. Se você tem menos de 18 anos, peça a um responsável antes de enviar. <a href="privacidade.html" target="_blank" rel="noopener">Privacidade</a></p>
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
    box.innerHTML = ok ? `<div class="box aval"><h3>Obrigado!</h3><p>A avaliação foi enviada ao autor do aplicativo.</p></div>`
      : `<div class="box aval"><h3>Obrigado!</h3><p>Sem conexão agora. A avaliação ficou guardada e será enviada sozinha na próxima vez que o aplicativo abrir com internet.</p><div class="row"><button class="btn ghost" id="avWhats" style="color:var(--la2)">Mandar pelo WhatsApp</button></div></div>`;
    const w = $('#avWhats'); if(w) w.onclick = () => abrirWhats(textoAvaliacao(a), () => {});
  };
  $('#avPular').onclick = () => { box.innerHTML = ''; };
}

function textoAvaliacao(a){
  const l = [`#avaliacao Plenitude ${a.versao || ''}`.trim(),
    `Capítulo ${a.num} (${a.cap}) · modo ${a.modo} · ${a.data}`,
    `Tempo: ${a.min != null ? a.min + ' min' : '?'} · Leitura atenta: ${a.atenta ? a.atenta.ok + '/' + a.atenta.tot : '?'}`,
    `Interesse: ${a.div}/5 · Aprendeu algo novo: ${a.aprendeu || '?'} · Ficou claro: ${a.claro} · Faria o próximo: ${a.volta}`,
    `Como estudou: ${a.quem || '?'}`];
  if(a.historia) l.push(`Aprendeu: ${a.historia}`);
  if(a.legal) l.push(`Mais útil: ${a.legal}`);
  if(a.chato) l.push(`Chato ou confuso: ${a.chato}`);
  l.push(`Exercícios com erro: ${a.erros && a.erros.length ? a.erros.join('; ') : 'nenhum'}`);
  return l.join('\n');
}

async function enviarEmail(a){
  const r = await fetch(`https://formsubmit.co/ajax/${EMAIL_AVALIACOES}`, {method: 'POST',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify({_subject: `Plenitude · avaliação do estudo ${a.num}: interesse ${a.div}/5, aprendeu: ${a.aprendeu || '?'}`, _template: 'box', _captcha: 'false',
      capitulo: `${a.num} (${a.cap})`, interesse: `${a.div}/5`, aprendeu: a.aprendeu, claro: a.claro, faria_o_proximo: a.volta, avaliacao: textoAvaliacao(a)})});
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
  try { navigator.clipboard.writeText(texto).then(() => { marca(); const m = $('#avMsg'); if(m) m.textContent = 'Texto copiado. Cole no WhatsApp para o Raphael.'; }).catch(() => {}); } catch(e){}
}
