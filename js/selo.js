"use strict";
/* SELO DO PEREGRINO — o carimbo que cada estudo concluído deixa no caderno.
   Desenho: dois anéis, o nome do estudo e a passagem em volta, o número no centro.
   Usado no Caminho (menu, versão pequena) e no fim do estudo (versão grande, carimbada). */
let _seloN = 0;
function seloSVG(c, o = {}){
  if(!o.grande){ const g = ((c.num * 37) % 24) - 12;
    return `<svg class="selo" viewBox="0 0 100 100" aria-hidden="true" style="--giro:${g}deg"><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="45" stroke-width="5"/><circle cx="50" cy="50" r="36" stroke-width="2" stroke-dasharray="3 4"/></g><text x="50" y="62" fill="currentColor" text-anchor="middle" font-family="Cardo,Georgia,serif" font-size="36" font-weight="700">${c.num}</text></svg>`; }
  const id = 'sl' + (++_seloN), texto = `${c.title} ✦ ${c.ref} ✦ `.toUpperCase();
  const circ = 2 * Math.PI * 33.5, fs = Math.min(8.6, (circ * .97) / (texto.length * .66));
  const giro = o.giro != null ? o.giro : ((c.num * 37) % 24) - 12;
  const aspero = o.grande ? `<filter id="${id}f"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${c.num}"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter>` : '';
  return `<svg class="selo${o.grande ? ' grande' : ''}" viewBox="0 0 100 100" role="img" aria-label="Selo: ${esc(c.title)}" style="--giro:${giro}deg">
  <defs><path id="${id}p" d="M50 83.5a33.5 33.5 0 1 1 .01 0"/>${aspero}</defs>
  <g ${o.grande ? `filter="url(#${id}f)"` : ''} fill="none" stroke="currentColor">
    <circle cx="50" cy="50" r="46" stroke-width="3"/><circle cx="50" cy="50" r="41.5" stroke-width="1"/>
    <circle cx="50" cy="50" r="25" stroke-width="1.2" stroke-dasharray="1.6 2.4"/>
    <text fill="currentColor" stroke="none" font-family="'Fira Sans',system-ui,sans-serif" font-weight="600" font-size="${fs.toFixed(2)}" letter-spacing=".6"><textPath href="#${id}p" startOffset="50%" text-anchor="middle">${esc(texto)}</textPath></text>
    <text x="50" y="${o.grande ? 57 : 59}" fill="currentColor" stroke="none" text-anchor="middle" font-family="Cardo,Georgia,serif" font-size="${o.grande ? 22 : 26}" font-weight="700">${c.num}</text>
    ${o.grande ? `<path d="M50 64l2.4 3.2L50 70.4 47.6 67.2z" fill="currentColor" stroke="none"/>` : ''}
  </g></svg>`;
}
