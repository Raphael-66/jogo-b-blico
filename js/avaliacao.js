"use strict";
/* AVALIAÇÃO DOS TESTADORES — um formulário curto no fim de cada capítulo.
   As respostas ficam no aparelho e só saem quando a família toca em Enviar (WhatsApp ou compartilhar).
   Não pede nome, e-mail nem telefone. O texto enviado traz as respostas e as medidas do capítulo
   (tempo, leitura atenta, desafios com erro), para o Raphael colar na conversa com o Claude. */

/* Número de WhatsApp de quem recebe as avaliações, só dígitos com DDI e DDD (ex.: '5511999998888').
   Vazio: o WhatsApp abre e a pessoa escolhe o contato. */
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
    <p class="hint">Leva 1 minuto. As respostas ficam neste aparelho e só saem se vocês tocarem em Enviar. Não escrevam nomes.</p>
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
    const a = {cap: nomeCap.id, num: nomeCap.num, modo: S.opts.modo, data: hoje(), versao: VERSAO_JOGO,
      min: trilha.ini ? Math.round((Date.now() - trilha.ini) / 60000) : null,
      atenta: S.stats[nomeCap.id] || null,
      erros: trilha.desafios.filter(d => d.e > 0).map(d => `${d.g} ${d.ref} (${d.e})`), ...r};
    ABERTAS.forEach(p => { const v = $('#av-' + p.k).value.trim(); if(v) a[p.k] = v; });
    return a;
  };
  $('#avEnviar').onclick = () => {
    const a = registro(); (S.aval ||= []).push(a); save();
    enviarAvaliacoes([a]);
    box.innerHTML = `<div class="box aval"><h3>Obrigado!</h3><p>A avaliação foi guardada. Se o envio não abriu, vá em Opções → Enviar.</p></div>`;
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

function enviarAvaliacoes(lista){
  if(!lista.length) return;
  const texto = lista.map(textoAvaliacao).join('\n\n');
  const marca = () => { lista.forEach(a => a.enviada = true); save(); };
  if(navigator.share){ navigator.share({title: 'Avaliação: Da saída de Ur a Belém', text: texto}).then(marca).catch(() => abrirWhats(texto, marca)); return; }
  abrirWhats(texto, marca);
}
function abrirWhats(texto, marca){
  const url = `https://wa.me/${CONTATO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const w = window.open(url, '_blank');
  if(w){ marca(); return; }
  try { navigator.clipboard.writeText(texto).then(() => { marca(); const m = $('#avMsg'); if(m) m.textContent = 'Texto copiado. Cole no WhatsApp para o Raphael.'; }); } catch(e){}
}
