/* =========================================================
   ARTE — cenários e figuras em SVG gerados por código.
   Figuras inspiradas nas pinturas egípcias de grupos semitas
   da época patriarcal: túnicas de lã com padrões, cabelo e barba.
   Deus nunca é desenhado: quando o Senhor fala, só aparece luz.
   ========================================================= */
"use strict";
const ARTE = (() => {
const DEFS = `<defs>
<pattern id="tunica" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#9E3324"/><rect width="14" height="3" fill="#E9D7AE"/><rect y="7" width="14" height="3" fill="#3F6E9E"/><path d="M0 12l3.5 -2l3.5 2l3.5 -2l3.5 2" stroke="#D99A2B" stroke-width="1.4" fill="none"/></pattern>
<pattern id="laA" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#E3D3B0"/><path d="M0 9l3 -3l3 3l3 -3l3 3" stroke="#9E3324" stroke-width="1.6" fill="none"/><rect width="12" height="2" fill="#3F6E9E" opacity=".7"/></pattern>
<pattern id="laB" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#E8DCC2"/><rect width="3" height="10" fill="#8A5A2B" opacity=".75"/></pattern>
<pattern id="laC" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#C9B48C"/><path d="M0 6h12" stroke="#5E7A3E" stroke-width="2.4"/></pattern>
<pattern id="laD" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#8E5B3C"/><path d="M0 3h12M0 9h12" stroke="#E3C38A" stroke-width="1.4"/><circle cx="6" cy="6" r="1.4" fill="#3F6E9E"/></pattern>
<pattern id="laE" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#3F6E9E"/><path d="M0 9l3 -3l3 3l3 -3l3 3" stroke="#E9D7AE" stroke-width="1.4" fill="none"/></pattern>
<pattern id="tent" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#2f2622"/><rect width="16" height="3" y="7" fill="#4a3b30"/></pattern>
<pattern id="brick" width="16" height="8" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="#B98A5A"/><path d="M0 8h16M8 0v4M0 4h16M4 4v4M12 4v4" stroke="#9a6e42" stroke-width="1"/></pattern>
<radialGradient id="gloria" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".95"/><stop offset=".5" stop-color="#FFE7A8" stop-opacity=".35"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
<filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
</defs>`;
const SKIN = '#A0704A';
const sky = (c1,c2,c3) => `<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".6" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient><rect width="400" height="700" fill="url(#sk)"/>`;
const hills = (c1,c2,c3) => `<path d="M0 300Q90 255 180 285T400 275V700H0Z" fill="${c1}"/><path d="M0 345Q110 310 220 335T400 330V700H0Z" fill="${c2}"/><rect y="380" width="400" height="320" fill="${c3}"/>`;
const gloria = () => `<rect width="400" height="700" fill="url(#gloria)"/>`;
function rng(seed){ let s = seed>>>0; return () => (s = (s*1664525 + 1013904223)>>>0) / 4294967296; }

// kind: man | jose | jaco | old | woman | trader | egy | farao | mourn
let EXPR = {};
/* expressões só onde o texto diz o sentimento: chora, teme, ri */
function rosto(ex, hy, beard){
  if(ex === 'chora') return `<path d="M-7 ${hy-1}q2.5 2 5 0M2 ${hy-1}q2.5 2 5 0" stroke="#2a1d16" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M-5 ${hy+2}q-1.6 3 0 4.4q1.6 -1.4 0 -4.4ZM5 ${hy+2}q-1.6 3 0 4.4q1.6 -1.4 0 -4.4Z" fill="#9fd3f0" class="lagrima"/>` + (beard ? '' : `<path d="M-3.5 ${hy+7}q3.5 -2.5 7 0" stroke="#2a1d16" stroke-width="1.4" fill="none"/>`);
  if(ex === 'teme') return `<circle cx="-4" cy="${hy-1}" r="2.2" fill="#fff"/><circle cx="4" cy="${hy-1}" r="2.2" fill="#fff"/><circle cx="-4" cy="${hy-1}" r="1.1" fill="#2a1d16"/><circle cx="4" cy="${hy-1}" r="1.1" fill="#2a1d16"/><path d="M-7 ${hy-5}l5 -1.5M7 ${hy-5}l-5 -1.5" stroke="#2a1d16" stroke-width="1.3"/>` + (beard ? '' : `<ellipse cx="0" cy="${hy+6}" rx="1.6" ry="2" fill="#2a1d16"/>`);
  if(ex === 'ri') return `<path d="M-7 ${hy}q2.5 -2.5 5 0M2 ${hy}q2.5 -2.5 5 0" stroke="#2a1d16" stroke-width="1.6" fill="none" stroke-linecap="round"/>` + (beard ? '' : `<path d="M-4 ${hy+5}q4 3.5 8 0" stroke="#2a1d16" stroke-width="1.5" fill="none"/>`);
  return '';
}
function person(o){
  o = {...o, s: (o.s || 1) * 1.22};
  const auto = {jose:['jose','José'], jaco:['jaco','Jacó'], farao:['farao','Faraó']}[o.kind];
  const pid = o.id || (auto && auto[0]), pnm = o.nm || (auto && auto[1]);
  if(pid && EXPR[pid] && !o.ex) o.ex = EXPR[pid];
  const out = person0(o);
  if(!pid) return `<g class="pp" data-pp="anon-${o.kind||'man'}">${out}</g>`;
  const ty = o.y - ((o.kind==='jaco'||o.kind==='old') ? 128 : 120) * (o.s || 1);
  return `<g class="pp" data-pp="${pid}">${out}<g class="ptag"><rect x="${o.x-34}" y="${ty-15}" width="68" height="20" rx="10" fill="#2a1e15" opacity=".85"/><text x="${o.x}" y="${ty}" text-anchor="middle" font-size="12" font-weight="700" font-family="system-ui,sans-serif" fill="#F3DDA8">${pnm}</text></g></g>`;
}
function person0(o){
  const {x, y, s=1, kind='man', robe='url(#laA)', hair='#1d1410', beard=true, tunic=false, flip=false, veil='#E8DCC2'} = o;
  let b = '';
  const hy = (kind==='jaco'||kind==='old') ? -106 : kind==='woman' ? -94 : -98;
  if(kind==='mourn'){
    b = `<path d="M-30 0Q-32 -30 -6 -38Q16 -40 26 -16L28 0Z" fill="#5a4a3e"/><path d="M-26 -6h50" stroke="#3a2e26" stroke-width="3"/><circle cx="27" cy="-16" r="10" fill="${SKIN}"/><path d="M18 -18Q18 -30 30 -29Q38 -26 37 -14Q32 -20 22 -16Z" fill="#d8d2c6"/><path d="M22 -10Q30 2 36 -10Z" fill="#d8d2c6"/>` + (o.ex === 'chora' ? `<path d="M30 -18q2 1.6 4 0" stroke="#2a1d16" stroke-width="1.5" fill="none"/><path d="M32 -14q-1.6 3 0 4.4q1.6 -1.4 0 -4.4Z" fill="#9fd3f0" class="lagrima"/>` : '');
    return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${b}</g>`;
  }
  if(kind==='man' || kind==='trader'){
    b += `<rect x="-11" y="-24" width="7" height="24" fill="${SKIN}"/><rect x="4" y="-24" width="7" height="24" fill="${SKIN}"/><rect x="-13" y="-3" width="11" height="4" rx="2" fill="#5a3a22"/><rect x="2" y="-3" width="11" height="4" rx="2" fill="#5a3a22"/>`;
    b += `<path d="M-19 -22L-16 -84Q0 -91 16 -84L19 -22Q0 -18 -19 -22Z" fill="${robe}"/><path d="M-16 -84L12 -60" stroke="#0003" stroke-width="3"/>`;
  } else if(kind==='jose'){
    b += `<path d="M-20 0C-23 -40 -20 -72 -14 -84Q0 -92 14 -84C20 -72 23 -40 20 0Z" fill="${tunic?'url(#tunica)':'url(#laB)'}"/>`;
    b += tunic ? `<path d="M-14 -80L-24 -46M14 -80L24 -46" stroke="#9E3324" stroke-width="8" stroke-linecap="round"/>` : `<path d="M-14 -80L-20 -58M14 -80L20 -58" stroke="${SKIN}" stroke-width="6" stroke-linecap="round"/>`;
  } else if(kind==='jaco' || kind==='old'){
    b += `<path d="M-20 0L-15 -92Q0 -100 15 -92L20 0Z" fill="${kind==='old'?robe:'url(#laC)'}"/><g class="som" data-som="madeira"><path d="M27 2L23 -118" stroke="transparent" stroke-width="16"/><path d="M27 2L23 -118" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/></g>`;
  } else if(kind==='woman'){
    b += `<path d="M-19 0C-21 -40 -17 -70 -12 -80Q0 -88 12 -80C17 -70 21 -40 19 0Z" fill="${robe}"/><path d="M-12 -78L-20 -50M12 -78L20 -50" stroke="${SKIN}" stroke-width="5" stroke-linecap="round"/>`;
  } else if(kind==='egy' || kind==='farao'){
    b += `<rect x="-10" y="-30" width="6" height="30" fill="#8a5a3a"/><rect x="4" y="-30" width="6" height="30" fill="#8a5a3a"/><path d="M-15 -30L-14 -84Q0 -90 14 -84L15 -30Z" fill="#8a5a3a"/><path d="M-18 -30L-16 -62H16L18 -30Z" fill="#F4F0E6"/><path d="M-15 -82Q0 -70 15 -82" stroke="${kind==='farao'?'#D99A2B':'#3F6E9E'}" stroke-width="5" fill="none"/>`;
  }
  const sk = (kind==='egy'||kind==='farao') ? '#8a5a3a' : SKIN;
  b += `<circle cx="0" cy="${hy}" r="${kind==='woman'?10:11}" fill="${sk}"/>`;
  if(kind==='farao') b += `<path d="M-13 ${hy+6}L-12 ${hy-12}Q0 ${hy-18} 12 ${hy-12}L13 ${hy+6}L16 ${hy+20}L9 ${hy+14}L9 ${hy}Q0 ${hy-4} -9 ${hy}L-9 ${hy+14}L-16 ${hy+20}Z" fill="#D99A2B"/><path d="M-12 ${hy-6}h24M-12 ${hy-1}h24" stroke="#3F6E9E" stroke-width="2"/>`;
  else if(kind==='egy') b += `<path d="M-12 ${hy+4}Q-13 ${hy-14} 0 ${hy-14}Q13 ${hy-14} 12 ${hy+4}L12 ${hy+10}L8 ${hy+10}L8 ${hy}Q0 ${hy-6} -8 ${hy}L-8 ${hy+10}L-12 ${hy+10}Z" fill="#111"/>`;
  else if(kind==='woman') b += `<path d="M-12 ${hy+2}Q-13 ${hy-14} 0 ${hy-14}Q13 ${hy-14} 12 ${hy+2}L14 ${hy+30}L8 ${hy+26}Q9 ${hy-2} 0 ${hy-5}Q-9 ${hy-2} -8 ${hy+26}L-14 ${hy+30}Z" fill="${veil}"/><path d="M-12 ${hy-6}h24" stroke="#9E3324" stroke-width="2"/>`;
  else b += `<path d="M-12 ${hy+6}Q-14 ${hy-15} 0 ${hy-15}Q14 ${hy-15} 12 ${hy+6}L11 ${hy+12}Q9 ${hy-2} 0 ${hy-5}Q-9 ${hy-2} -11 ${hy+12}Z" fill="${kind==='old'?'#d8d2c6':hair}"/>`;
  if(kind==='trader') b += `<path d="M-13 ${hy-6}Q0 ${hy-20} 13 ${hy-6}Q0 ${hy-10} -13 ${hy-6}Z" fill="#F0E6CF"/>`;
  if(beard && !['woman','egy','farao'].includes(kind)) b += `<path d="M-9 ${hy+3}Q0 ${hy+24} 9 ${hy+3}Q0 ${hy+8} -9 ${hy+3}Z" fill="${(kind==='jaco'||kind==='old')?'#d8d2c6':hair}"/>`;
  if(o.ex) b += rosto(o.ex, hy, beard && !['woman','egy','farao'].includes(kind));
  const bow = o.bow ? ` rotate(${flip ? -o.bow : o.bow})` : '';
  return `<g transform="translate(${x} ${y})${bow} scale(${flip?-s:s} ${s})">${b}</g>`;
}
const SOM = (k, svg) => `<g class="som" data-som="${k}">${svg}</g>`;
const sheep = (x,y,s=1) => SOM('ovelha', `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-10" rx="30" ry="24" fill="transparent"/><ellipse cx="0" cy="-10" rx="15" ry="9" fill="#eee4d0"/><circle cx="-8" cy="-14" r="6" fill="#eee4d0"/><circle cx="6" cy="-16" r="7" fill="#eee4d0"/><ellipse cx="15" cy="-12" rx="5" ry="4" fill="#3a2c22"/><path d="M-8 -3v5M6 -3v5" stroke="#3a2c22" stroke-width="2"/></g>`);
const flock = (x,y,n=4,s=.55) => { let r = rng(x+y), o=''; for(let i=0;i<n;i++) o += sheep(x + i*26 + r()*8, y - (i%2)*6, s); return o; };
const donkey = (x,y,s=1) => SOM('jumento', `<g transform="translate(${x} ${y}) scale(${s})" fill="#7d7468"><path d="M-18 -26v26M-8 -26v26M10 -26v26M20 -26v26" stroke="#6a6258" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="-34" rx="26" ry="12"/><path d="M20 -38Q30 -46 34 -58" stroke="#7d7468" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="-60" rx="9" ry="6"/><path d="M34 -66l-2 -10M40 -66l2 -10" stroke="#7d7468" stroke-width="3"/><rect x="-16" y="-50" width="30" height="12" rx="3" fill="url(#laD)"/></g>`);
const camel = (x,y,s=1) => SOM('camelo', `<g transform="translate(${x} ${y}) scale(${s})" fill="#A9794A"><path d="M-26 -36v36M-14 -36v36M16 -36v36M26 -36v36" stroke="#86602f" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-48" rx="34" ry="17"/><ellipse cx="-3" cy="-62" rx="16" ry="13"/><path d="M26 -54Q40 -60 42 -84" stroke="#A9794A" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="48" cy="-86" rx="10" ry="6"/><rect x="-24" y="-76" width="42" height="18" rx="4" fill="#7a5a3a"/><path d="M-22 -70h38M-22 -64h38" stroke="#c9a96e" stroke-width="2"/></g>`);
const tent = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-72 0L-42 -48L36 -54L72 0Z" fill="url(#tent)"/><path d="M-18 0L-10 -32L8 -32L14 0Z" fill="#14100c"/><path d="M-42 -48L-42 0M36 -54L36 0" stroke="#5a4636" stroke-width="2"/></g>`;
const palm = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-4 -40 4 -80" stroke="#6b4a2a" stroke-width="6" fill="none"/>${[-60,-25,10,45,80].map(a=>`<path d="M4 -80q${Math.cos(a*Math.PI/180)*30} ${-10+Math.sin(a*Math.PI/180)*10} ${Math.cos(a*Math.PI/180)*44} ${16}" stroke="#4E6B32" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const oak = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-54" width="16" height="58" fill="#5a4026"/><ellipse cx="0" cy="-84" rx="54" ry="40" fill="#556332"/><ellipse cx="-30" cy="-66" rx="26" ry="20" fill="#647440"/><ellipse cx="28" cy="-70" rx="28" ry="22" fill="#4b582c"/></g>`;
const altar = (x,y,s=1) => SOM('pedra', `<g transform="translate(${x} ${y}) scale(${s})">${[[-24,0],[0,0],[24,0],[-12,-16],[12,-16],[0,-32]].map(([a,b])=>`<ellipse cx="${a}" cy="${b-8}" rx="14" ry="9" fill="#8f8474" stroke="#6d6356" stroke-width="2"/>`).join('')}</g>`);

/* bode (Lv 16) e serpentes (Nm 21) */
const bode = (x,y,s=1,cor='#6b5236') => SOM('cabra', `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-14" rx="18" ry="9" fill="${cor}"/><path d="M14 -18l8 -12l4 4l-6 12z" fill="${cor}"/><path d="M20 -30q-4 -8 2 -10M24 -28q2 -9 8 -8" stroke="#3a2a1c" stroke-width="2" fill="none"/><path d="M24 -16l2 6" stroke="${cor}" stroke-width="3"/><rect x="-12" y="-7" width="3" height="12" fill="${cor}"/><rect x="-4" y="-7" width="3" height="12" fill="${cor}"/><rect x="6" y="-7" width="3" height="12" fill="${cor}"/><rect x="12" y="-7" width="3" height="12" fill="${cor}"/><path d="M-18 -16q-6 -2 -6 4" stroke="${cor}" stroke-width="2" fill="none"/></g>`);
const cobra = (x,y,s=1) => SOM('serpente', `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 0q4 -6 8 0t8 0t8 0q3 -3 6 -1" stroke="transparent" stroke-width="14" fill="none"/><path transform="translate(${x} ${y}) scale(${s})" d="M-14 0q4 -6 8 0t8 0t8 0q3 -3 6 -1" stroke="#7a5a2a" stroke-width="3" fill="none" stroke-linecap="round"/>`);
const BG = {
  // ---------- José (Gn 37) ----------
  hebrom(f){ let s = sky('#E9D3A6','#E2BE86','#D6A86A') + hills('#B98E5A','#A07A48','#AE8C58') + oak(80,344,.8) + tent(304,372,1) + flock(150,350,3);
    if(f.gente) return s + gente(f);
    if(f.bros !== false) s += person({x:252,y:420,robe:'url(#laB)',flip:true,id:'irmaos',nm:'Irmão'}) + person({x:296,y:426,robe:'url(#laA)',flip:true,id:'irmaos',nm:'Irmão'}) + person({x:338,y:420,robe:'url(#laC)',flip:true,id:'irmaos',nm:'Irmão'});
    return s + person({x:112,y:422,kind:'jaco'}) + person({x:176,y:426,kind:'jose',beard:false,tunic:!!f.tunic}); },
  sonho(){ let s = sky('#151c33','#2a3553','#4a4a5a'); const r = rng(9); for(let i=0;i<26;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*260).toFixed(0)}" r="${(r()*1.3+.5).toFixed(1)}" fill="#fff" opacity=".6"/>`;
    s += `<path d="M0 360Q200 330 400 360V700H0Z" fill="#6e5a3a"/>`; for(let y=372;y<700;y+=16) s += `<path d="M0 ${y}Q200 ${y-26} 400 ${y}" stroke="#8a7248" stroke-width="3" fill="none" opacity=".6"/>`; return s; },
  campo(f){ let s = sky('#EFE3C4','#E8D6A8','#DCC28A') + hills('#C9AE74','#B99A5E','#AA8B52') + `<path d="M196 700L188 380Q200 366 212 380Z" fill="#d9c391" opacity=".8"/>`;
    if(f.jose !== false) s += person({x:200,y:424,s:.9,kind:'jose',beard:false,tunic:true});
    if(f.man) s += person({x:282,y:418,s:.95,robe:'url(#laC)',flip:true,id:'homem',nm:'Um homem'}); return s; },
  dota(f){ let s = sky('#EAC79A','#DDA874','#C98A5A') + hills('#A8673F','#94583A','#8a5234') + flock(300,330,3,.55) + `<ellipse cx="210" cy="398" rx="50" ry="16" fill="#6e6255"/><ellipse cx="210" cy="396" rx="38" ry="10" fill="#120c08"/>`;
    if(f.bros !== false) s += person({x:76,y:418,robe:'url(#laB)',id:'juda',nm:'Judá'}) + person({x:122,y:422,robe:'url(#laA)',id:'ruben',nm:'Rúben'}) + person({x:296,y:424,robe:'url(#laC)',flip:true,id:'irmaos',nm:'Irmão'}) + person({x:340,y:418,robe:'url(#laD)',flip:true,id:'irmaos',nm:'Irmão'});
    if(f.jose) s += person({x:50,y:404,s:.6,kind:'jose',beard:false,tunic:true});
    if(f.cloth) s += `<path d="M150 432q20 -12 40 0t40 0l-6 16q-20 -8 -34 0t-34 0z" fill="url(#tunica)"/>`; return s; },
  caravana(f){ let s = sky('#EFDDB8','#E3C696','#D2A86C') + hills('#C7A06A','#B48C58','#AD8653') + `<path d="M0 404Q200 384 400 404" stroke="#d6bc8a" stroke-width="22" fill="none" opacity=".7"/>`;
    if(f.caravan !== false) s += camel(258,402,.95) + camel(350,398,.8) + (f.gente ? '' : person({x:196,y:420,kind:'trader',robe:'url(#laC)',flip:true}));
    if(f.bros !== false && !f.gente) s += person({x:56,y:420,robe:'url(#laB)',id:'juda',nm:'Judá'}) + person({x:100,y:424,robe:'url(#laC)',id:'irmaos',nm:'Irmão'});
    if(f.jose) s += person({x:148,y:422,s:.9,kind:'jose',beard:false});
    if(f.gone) s += `<path d="M290 386q50 -6 110 -2" stroke="#e9d2a6" stroke-width="10" opacity=".7" fill="none" filter="url(#soft)"/>`; return f.gente ? s + gente(f) : s; },
  cisternaVazia(){ return sky('#E6C392','#D9A36C','#C2875A') + hills('#A8673F','#94583A','#8a5234') + `<ellipse cx="200" cy="420" rx="90" ry="28" fill="#6e6255"/><ellipse cx="200" cy="416" rx="70" ry="18" fill="#120c08"/>` + person({x:300,y:420,robe:'url(#laA)',flip:true,id:'ruben',nm:'Rúben'}); },
  luto(f){ let s = `<rect width="400" height="700" fill="#5d5650"/>`; for(let x=-20;x<420;x+=40) s += `<rect x="${x}" y="0" width="18" height="420" fill="#4f4842"/>`;
    s += `<rect y="420" width="400" height="280" fill="#3e3833"/>`;
    if(f.gente) return s + gente(f);
    s += person({x:200,y:432,s:1.15,kind:'mourn',id:'jaco',nm:'Jacó'});
    if(f.cloth) s += `<g transform="translate(140 424)"><path d="M0 0q30 -14 60 0t40 4l-8 18q-30 -8 -56 0t-44 -6z" fill="url(#tunica)"/><path d="M20 4q10 6 22 2t14 6" fill="#3a0e0a" opacity=".6"/></g>`;
    if(f.bros) s += person({x:330,y:426,robe:'url(#laB)',flip:true,id:'irmaos',nm:'Irmão'}) + person({x:370,y:420,robe:'url(#laC)',flip:true,id:'irmaos',nm:'Irmão'}); return s; },
  egito(f){ let s = sky('#F2DFAE','#E8C98A','#D9B06A') + `<rect x="40" y="200" width="320" height="180" fill="#E6D2A2"/><rect x="40" y="190" width="320" height="16" fill="#cdb27a"/>`;
    for(const x of [70,130,190,250,310]) s += `<rect x="${x}" y="206" width="22" height="174" fill="#d8c08a"/><rect x="${x-4}" y="206" width="30" height="10" fill="#3F6E9E"/>`;
    s += `<rect y="380" width="400" height="320" fill="#c9ab72"/><path d="M0 380h400" stroke="#9E3324" stroke-width="4"/>`;
    if(f.sacos) s += [60,96,132].map(x => `<g transform="translate(${x} 440)"><path d="M-14 0Q-18 -30 -8 -40H8Q18 -30 14 0Z" fill="#cdb48a" stroke="#8a6d44" stroke-width="2"/><path d="M-8 -40Q0 -48 8 -40" stroke="#6b4a2a" stroke-width="3" fill="none"/></g>`).join('');
    if(f.granizo){ s += `<rect width="400" height="380" fill="#4a4e58" opacity=".55"/><path d="M120 40L104 92L118 94L98 150" stroke="#FFE28A" stroke-width="3" fill="none"/>`; const r = rng(33); for(let i=0;i<60;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*460).toFixed(0)}" r="${(1.6 + r()*2.2).toFixed(1)}" fill="#eef2f4" opacity=".9"/>`; }
    if(f.gafanhotos){ const r = rng(35); for(let i=0;i<90;i++){ const x = (r()*400).toFixed(0), y = (r()*420).toFixed(0), a = (r()*60-30).toFixed(0); s += `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="5" ry="1.8" fill="#5a4a22"/><path d="M-2 0L3 -4M-2 0L3 4" stroke="#7a6a3a" stroke-width="1"/></g>`; } }
    if(f.trevas) s += `<rect width="400" height="700" fill="#07060c" opacity=".86"/>` + (f.gente ? `<ellipse cx="200" cy="420" rx="170" ry="110" fill="#ffcf7a" opacity=".16"/><ellipse cx="200" cy="420" rx="100" ry="70" fill="#ffcf7a" opacity=".14"/>` : '');
    if(f.copo) s += `<g transform="translate(132 412)"><path d="M-7 -6h14l-3 10h-8z" fill="#d9dde4" stroke="#8b93a0" stroke-width="1.5"/><rect x="-2" y="4" width="4" height="6" fill="#b8bec8"/></g>`;
    if(f.gente) return s + gente(f);
    return s + person({x:270,y:428,kind:'egy',beard:false,id:'potifar',nm:'Potifar'}) + person({x:150,y:426,s:.92,kind:'jose',beard:false}); },
  /* o cárcere (Gn 39:20 – 41:14) */
  /* caverna: rocha escura por dentro, com a boca iluminada ao fundo (Adulão, En-Gedi) */
  caverna(f){ let s = `<rect width="400" height="700" fill="#2b231c"/>`;
    s += `<path d="M0 0H400V700H0Z" fill="#2b231c"/><path d="M-20 0Q60 120 40 260Q30 360 80 430H-20Z" fill="#3a2f25"/><path d="M420 0Q340 140 360 280Q372 380 320 430H420Z" fill="#3a2f25"/>`;
    s += `<path d="M150 120Q200 60 270 110Q300 170 280 240Q240 270 190 250Q140 210 150 120Z" fill="#E9D3A0"/><path d="M160 130Q205 80 262 118Q284 170 270 228Q236 250 196 236Q156 204 160 130Z" fill="#F3E4B8"/>`;
    s += `<path d="M190 250L110 430H330L270 240Z" fill="#F3E4B8" opacity=".14"/>`;
    s += `<path d="M0 20Q120 70 200 40T400 30V0H0Z" fill="#221b15"/><path d="M0 430Q200 404 400 430V700H0Z" fill="#30271f"/>`;
    s += [[60,180,26],[340,210,22],[100,330,18],[320,350,20]].map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="#463a2e" opacity=".7"/>`).join('');
    if(f.ovelhas) s += flock(250,262,3,.32);
    return s + gente(f); },
  prisao(f){ let s = `<rect width="400" height="700" fill="#3a2f26"/>` + [0,1,2,3,4,5,6].map(r => [0,1,2,3,4].map(c => `<rect x="${c*84 + (r%2)*42 - 20}" y="${r*58 + 20}" width="80" height="54" rx="4" fill="#4a3d31" stroke="#2c241d" stroke-width="3"/>`).join('')).join('');
    s += `<rect x="160" y="70" width="80" height="60" fill="#d9c08a"/>` + [176,196,216].map(x => `<rect x="${x}" y="70" width="6" height="60" fill="#2c241d"/>`).join('') + `<path d="M160 130L120 420H280L240 130Z" fill="#d9c08a" opacity=".12"/><rect y="420" width="400" height="280" fill="#2e251e"/>`;
    return s + gente(f); },

  // ---------- Abraão ----------
  ur(f){ let s = sky('#F0D9A8','#E7C084','#D9A766');
    s += `<g transform="translate(250 330)"><rect x="-90" y="-20" width="180" height="24" fill="url(#brick)"/><rect x="-66" y="-48" width="132" height="30" fill="url(#brick)"/><rect x="-40" y="-74" width="80" height="28" fill="url(#brick)"/><rect x="-18" y="-96" width="36" height="24" fill="#a67a4a"/><path d="M-8 4V-74h16V4" fill="#9a6e42"/></g>`;
    s += `<rect x="40" y="300" width="90" height="34" fill="#c49a66"/><rect x="60" y="286" width="40" height="18" fill="#c49a66"/>`;
    s += `<rect y="334" width="400" height="40" fill="#C9A56E"/><path d="M0 372Q200 356 400 372V392Q200 380 0 392Z" fill="#7FA6B4"/>` + palm(30,380,.8) + palm(372,384,.9);
    s += `<rect y="390" width="400" height="310" fill="#BD9963"/>`;
    if(f.familia !== false){
      s += person({x:70,y:430,kind:'old',robe:'url(#laD)',id:'tera',nm:'Tera'}) + person({x:120,y:432,robe:'url(#laA)',id:'abrao',nm:'Abrão'}) + person({x:162,y:430,kind:'woman',robe:'url(#laE)',id:'sarai',nm:'Sarai'});
      s += person({x:250,y:432,robe:'url(#laB)',flip:true,id:'naor',nm:'Naor'}) + person({x:292,y:430,kind:'woman',robe:'url(#laD)',flip:true,id:'milca',nm:'Milca'}) + person({x:338,y:434,s:.9,robe:'url(#laC)',flip:true,id:'lo',nm:'Ló'});
    }
    return s; },
  estrada(f){ let s = sky('#EFE0BC','#E4C996','#D6AE72') + hills('#C8A46C','#B8925A','#AE8A55');
    s += `<path d="M-10 420Q200 392 410 410" stroke="#d9c08c" stroke-width="26" fill="none" opacity=".75"/><path d="M0 352Q200 340 400 350" stroke="#7FA6B4" stroke-width="10" fill="none" opacity=".85"/>`;
    s += donkey(300,414,.9) + flock(40,410,3,.5);
    if(f.familia !== false && !f.gente) s += person({x:120,y:426,kind:'old',robe:'url(#laD)',id:'tera',nm:'Tera'}) + person({x:170,y:428,robe:'url(#laA)',id:'abrao',nm:'Abrão'}) + person({x:208,y:426,kind:'woman',robe:'url(#laE)',id:'sarai',nm:'Sarai'}) + person({x:246,y:430,s:.92,robe:'url(#laC)',id:'lo',nm:'Ló'});
    if(f.partida) s += person({x:150,y:428,robe:'url(#laA)',id:'abrao',nm:'Abrão'}) + person({x:192,y:426,kind:'woman',robe:'url(#laE)',id:'sarai',nm:'Sarai'}) + person({x:236,y:430,s:.92,robe:'url(#laC)',id:'lo',nm:'Ló'});
    if(f.gente) s += gente(f);
    if(f.melq) s += person({x:140,y:428,robe:'url(#laA)',id:'abrao',nm:'Abrão'}) + person({x:250,y:426,kind:'old',robe:'url(#laE)',flip:true,id:'melq',nm:'Melquisedeque'});
    return s; },
  hara(f){ let s = sky('#E9D7AE','#DEC08C','#CFA56E');
    s += `<path d="M0 330Q200 320 400 330V392H0Z" fill="#C9A56E"/><path d="M0 352Q200 342 400 352" stroke="#7FA6B4" stroke-width="12" fill="none"/>`;
    s += `<g fill="#c49a66"><rect x="230" y="286" width="44" height="40"/><rect x="276" y="300" width="34" height="26"/><rect x="312" y="292" width="40" height="34"/><path d="M248 286a14 14 0 0 1 28 0" /></g>`;
    s += `<rect y="390" width="400" height="310" fill="#BD9963"/>` + tent(80,392,.8);
    if(f.gloria) s += gloria();
    if(f.familia !== false) s += person({x:150,y:430,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'}) + person({x:194,y:428,kind:'woman',robe:'url(#laE)',id:'sarai',nm:f.novos?'Sara':'Sarai'}) + person({x:236,y:432,s:.92,robe:'url(#laC)',id:'lo',nm:'Ló',flip:true});
    if(f.tera) s += person({x:300,y:430,kind:'old',robe:'url(#laD)',flip:true,id:'tera',nm:'Tera'});
    return s; },
  siquem(f){ let s = sky('#EDDDB4','#E1C38E','#CFA66E');
    s += `<path d="M0 300Q60 200 140 290Z" fill="#9C8A5C"/><path d="M260 300Q340 210 400 270V300Z" fill="#9C8A5C"/><text x="70" y="244" font-size="12" fill="#5a4a2e" font-family="system-ui" text-anchor="middle">Ebal</text><text x="344" y="252" font-size="12" fill="#5a4a2e" font-family="system-ui" text-anchor="middle">Gerizim</text>`;
    s += `<path d="M0 300H400V700H0Z" fill="#B49A62"/><rect y="380" width="400" height="320" fill="#A88E58"/>` + oak(200,392,1.15);
    if(f.cananeus) s += person({x:340,y:420,s:.85,robe:'url(#laE)',flip:true,id:'cananeus',nm:'Cananeu'}) + person({x:372,y:416,s:.8,robe:'url(#laD)',flip:true,id:'cananeus',nm:'Cananeu'});
    if(f.gloria) s += gloria();
    if(f.altar) s += altar(110,420,1);
    if(f.gente) s += gente(f);
    if(f.familia !== false) s += person({x:150,y:432,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'}) + person({x:258,y:432,kind:'woman',robe:'url(#laE)',id:'sarai',nm:f.novos?'Sara':'Sarai',flip:true}) + person({x:296,y:436,s:.92,robe:'url(#laC)',id:'lo',nm:'Ló',flip:true});
    return s; },
  betel(f){ let s = sky('#E8D7B2','#D9BD8A','#C9A06A') + hills('#B49660','#A4864F','#9C7F4B');
    s += `<text x="40" y="270" font-size="13" fill="#5a4a2e" font-family="Georgia,serif">← Betel (ocidente)</text><text x="360" y="270" font-size="13" fill="#5a4a2e" font-family="Georgia,serif" text-anchor="end">Ai (oriente) →</text>`;
    s += `<g opacity=".7"><rect x="300" y="286" width="16" height="10" fill="#8f8474"/><rect x="322" y="290" width="22" height="6" fill="#8f8474"/></g>`;
    s += tent(250,380,.9) + (f.altar !== false ? altar(110,418,1) : '');
    if(f.gloria) s += gloria();
    if(f.familia !== false) s += person({x:170,y:432,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'}) + person({x:208,y:430,kind:'woman',robe:'url(#laE)',id:'sarai',nm:f.novos?'Sara':'Sarai'}) + (f.lo !== false ? person({x:300,y:434,s:.92,robe:'url(#laC)',id:'lo',nm:'Ló',flip:true}) : '');
    if(f.gente) s += gente(f);
    if(f.pastores) s += flock(20,380,4,.5) + flock(260,384,4,.5) + person({x:56,y:428,s:.85,robe:'url(#laB)'}) + person({x:352,y:428,s:.85,robe:'url(#laD)',flip:true});
    return s; },
  neguebe(f){ let s = sky('#F3E0B4','#EBCB92','#DDB070') + hills('#D2B07A','#C6A26C','#BE9963');
    s += `<path d="M0 410Q200 396 400 412" stroke="#e8d3a6" stroke-width="22" fill="none" opacity=".7"/>` + donkey(310,412,.85) + flock(30,404,3,.5);
    if(f.familia !== false) s += person({x:150,y:428,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'}) + person({x:192,y:426,kind:'woman',robe:'url(#laE)',id:'sarai',nm:f.novos?'Sara':'Sarai'}) + person({x:236,y:430,s:.92,robe:'url(#laC)',id:'lo',nm:'Ló'});
    if(f.gente) s += gente(f);
    return s; },
  nilo(f){ let s = sky('#F4E2B0','#EAC98A','#DDB06A');
    s += `<path d="M40 330L90 260L140 330Z" fill="#d9bd84"/><path d="M110 330L150 276L190 330Z" fill="#cfb27a"/>`;
    s += `<rect y="330" width="400" height="30" fill="#8CA66A"/><path d="M0 360Q200 350 400 360V384Q200 376 0 384Z" fill="#6F9DB0"/><rect y="384" width="400" height="316" fill="#C9AE76"/>` + palm(350,350,.8) + palm(24,352,.7);
    if(f.palacio) s += `<g><rect x="230" y="250" width="150" height="80" fill="#E6D2A2"/>${[240,270,300,330,360].map(x=>`<rect x="${x}" y="254" width="12" height="76" fill="#d8c08a"/>`).join('')}<rect x="226" y="244" width="158" height="10" fill="#3F6E9E"/></g>`;
    if(f.gente) s += gente(f);
    if(f.farao) s += person({x:300,y:432,kind:'farao'}) + person({x:346,y:430,s:.9,kind:'egy'});
    if(f.sarai !== false) s += person({x:196,y:430,kind:'woman',robe:'url(#laE)',id:'sarai',nm:f.novos?'Sara':'Sarai'});
    if(f.abrao !== false) s += person({x:150,y:432,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'});
    return s; },
  campina(f){ let s = sky('#E9D7AE','#DCBF8A','#CDA46C');
    s += `<path d="M180 300Q300 270 400 290V380H180Z" fill="#7E9B52"/><path d="M200 340Q300 326 400 334" stroke="#7FA6B4" stroke-width="8" fill="none"/>` + palm(330,330,.6) + palm(270,336,.55);
    s += `<path d="M0 260Q80 230 170 300L190 380H0Z" fill="#B09060"/><rect y="380" width="400" height="320" fill="#9C7F4B"/>`;
    if(f.gente){ if(f.gloria) s += gloria(); return s + gente(f); }
    s += `<text x="300" y="278" font-size="12" fill="#2f3a1e" font-family="Georgia,serif" text-anchor="middle">campina do Jordão</text>`;
    if(f.gloria) s += gloria();
    if(f.lo !== false) s += person({x:250,y:430,robe:'url(#laC)',flip:true,id:'lo',nm:'Ló'});
    if(f.abrao !== false) s += person({x:140,y:432,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'});
    return s; },
  manre(f){ let s = sky('#E9D3A6','#E2BE86','#D6A86A') + hills('#B98E5A','#A07A48','#AE8C58') + oak(90,350,.9) + oak(330,346,.8) + tent(220,376,.9);
    if(f.altar) s += altar(70,420,1);
    return s + person({x:170,y:430,robe:'url(#laA)',id:'abrao',nm:f.novos?'Abraão':'Abrão',kind:f.velho?'old':'man'}) + (f.sarai !== false ? person({x:210,y:428,kind:'woman',robe:'url(#laE)',id:'sarai',nm:f.novos?'Sara':'Sarai'}) : '') + (f.agar ? person({x:290,y:430,kind:'woman',robe:'url(#laB)',flip:true,id:'agar',nm:'Agar'}) : '') + (f.visitantes ? person({x:300,y:432,robe:'url(#laD)',flip:true}) + person({x:338,y:434,robe:'url(#laB)',flip:true}) + person({x:262,y:430,robe:'url(#laC)',flip:true}) : ''); },
  /* tendas genéricas: cada cena diz quem está nela (f.gente) */
  tendas(f){ let s = sky('#E9D3A6','#E2BE86','#D6A86A') + hills('#B98E5A','#A07A48','#AE8C58') + oak(70,350,.85) + oak(345,346,.75) + tent(250,376,.95);
    if(f.ovelhas) s += flock(40,410,4);
    return s + gente(f); },
  /* campo aberto para caça e pastoreio */
  campoAberto(f){ let s = sky('#EFE3C4','#E8D6A8','#DCC28A') + hills('#C9AE74','#B99A5E','#AA8B52') + oak(320,360,.7);
    return s + gente(f); },
  /* fonte no deserto (Gn 16:7; 21:19) */
  deserto(f){ let s = sky('#F6E6BE','#EED29C','#E2B97A') + hills('#DDBA80','#D2AC72','#C9A46A');
    s += `<rect y="380" width="400" height="320" fill="#D8B678"/>` + (f.poco !== false ? `<ellipse cx="250" cy="420" rx="46" ry="12" fill="#6F9DB0"/><ellipse cx="250" cy="416" rx="40" ry="8" fill="#8DB7C6"/>` : '') + palm(300,392,.7) + palm(210,396,.6);
    if(f.agar !== false) s += person({x:150,y:432,kind:'woman',robe:'url(#laB)',id:'agar',nm:'Agar'});
    if(f.menino) s += person({x:196,y:436,s:.7,beard:false,robe:'url(#laD)',id:'ismael',nm:'Ismael'});
    if(f.bode) s += bode(300,452,1.1);
    /* a coluna de nuvem de dia e de fogo de noite (Êx 13:21-22); a arca com os ossos de José (Êx 13:19) */
    if(f.coluna) s += `<g opacity=".92"><path d="M60 400Q48 250 66 110" stroke="${f.noite ? '#f0a040' : '#ece6da'}" stroke-width="40" stroke-linecap="round" fill="none" opacity=".7"/><path d="M60 400Q52 250 66 110" stroke="${f.noite ? '#ffd27a' : '#fffaf0'}" stroke-width="16" stroke-linecap="round" fill="none" opacity=".8"/></g>`;
    if(f.ossos) s += `<g transform="translate(300 448)"><rect x="-34" y="-20" width="68" height="22" rx="4" fill="#8a6a3a" stroke="#5a4222" stroke-width="2"/><path d="M-34 -20Q0 -34 34 -20" fill="#a07a48" stroke="#5a4222" stroke-width="2"/><rect x="-50" y="-4" width="100" height="5" rx="2" fill="#6b4a22"/></g>`;
    if(f.serpentes){ const r = rng(11); for(let i=0;i<9;i++) s += cobra(20+r()*360, 440+r()*40, .9+r()*.4); }
    if(f.haste) s += `<g transform="translate(316 452)"><rect x="-3" y="-150" width="6" height="150" fill="#6b4a22"/><path d="M-18 -138q10 -12 18 0t18 0q6 -8 10 -2" stroke="#B87333" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-22 -128q8 -6 22 -10" stroke="#B87333" stroke-width="5" fill="none"/><circle cx="28" cy="-140" r="3.5" fill="#B87333"/></g>`;
    if(f.gente) s += gente(f);
    if(f.camelos) s += camel(330,430,.8) + camel(370,436,.7);
    return s; },
  /* Sodoma, na campina (Gn 19) */
  sodoma(f){ let s = f.fogo ? sky('#5a1b10','#a8411c','#e08a3a') : sky('#E9D7AE','#DCBF8A','#CDA46C');
    s += `<rect y="330" width="400" height="370" fill="${f.fogo ? '#4a3020' : '#B9965E'}"/>`;
    s += `<g fill="${f.fogo ? '#3a2418' : '#cfae78'}"><rect x="40" y="250" width="70" height="80"/><rect x="112" y="270" width="50" height="60"/><rect x="250" y="240" width="80" height="90"/><rect x="332" y="262" width="56" height="68"/></g>`;
    s += `<g fill="${f.fogo ? '#2a1a10' : '#a8885a'}"><rect x="170" y="250" width="70" height="80"/><path d="M188 330V292a17 17 0 0 1 34 0V330Z" fill="${f.fogo ? '#120a06' : '#5a4228'}"/></g>`;
    if(f.fogo){ const r = rng(19); for(let i = 0; i < 40; i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*300).toFixed(0)}" r="${(r()*3+1).toFixed(1)}" fill="#ffb35a" opacity="${(.4+r()*.5).toFixed(2)}"/>`; }
    if(f.lo) s += person({x:205,y:420,robe:'url(#laC)',id:'lo',nm:'Ló'});
    if(f.anjos) s += person({x:150,y:426,robe:'url(#laE)'}) + person({x:262,y:426,robe:'url(#laE)',flip:true});
    return s; },
  /* o monte (Gn 22) */
  moria(f){ let s = sky('#EADBB8','#DCC29A','#C9A87A');
    s += `<path d="M-20 420L150 200L230 250L420 420Z" fill="#A98A5C"/><path d="M130 230L150 200L172 222Z" fill="#8a6d44"/><rect y="420" width="400" height="280" fill="#9C7F4B"/>`;
    if(f.altar) s += altar(200,420,1.1);
    if(f.lenha) s += `<g stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"><path d="M176 404L224 398"/><path d="M178 396L226 402"/><path d="M182 388L220 392"/></g>`;
    if(f.carneiro) s += SOM('carneiro', `<g transform="translate(320 430)"><path d="M-30 0C-34 -20 -10 -34 10 -30C30 -28 38 -10 30 0Z" fill="#efe6d2"/><path d="M-40 -10q10 -30 30 -24M40 -16q-8 -26 -30 -20" stroke="#5a7a3a" stroke-width="5" fill="none"/><path d="M-6 -30q-10 -8 -2 -16q10 -2 8 10" stroke="#8a6d44" stroke-width="4" fill="none"/></g>`);
    if(f.gente !== false) s += person({x:120,y:432,kind:'old',robe:'url(#laA)',id:'abrao',nm:'Abraão'}) + person({x:162,y:436,s:.78,beard:false,robe:'url(#laD)',id:'isaque',nm:'Isaque'});
    if(f.lenhaIsaque) s += `<g stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"><path d="M146 362L182 352"/><path d="M146 368L184 360"/><path d="M148 356L180 346"/></g>`;
    return s; },
  ceu(f){ let s = sky('#0f1428','#1d2747','#3a3a4a'); const r = rng(4); for(let i=0;i<120;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*330).toFixed(0)}" r="${(r()*1.4+.4).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.6).toFixed(2)}"/>`;
    if(f.escada) s += `<defs><linearGradient id="esc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></linearGradient></defs><g opacity=".9"><path d="M230 380L262 0M282 380L300 0" stroke="url(#esc)" stroke-width="5"/>${Array.from({length:14},(_, i) => { const y = 370 - i * 27, t = (380 - y) / 380; return `<path d="M${230 + 32*t} ${y}H${282 + 18*t}" stroke="url(#esc)" stroke-width="4"/>`; }).join('')}</g>`;
    if(f.fogo) s += `<defs><radialGradient id="cfg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3C8"/><stop offset=".45" stop-color="#F4B13A" stop-opacity=".85"/><stop offset="1" stop-color="#E0612A" stop-opacity="0"/></radialGradient></defs>`
      + `<path d="M120 360C150 300 110 250 170 200S220 120 260 70" stroke="#F4C64A" stroke-width="26" fill="none" stroke-linecap="round" opacity=".35"/><path d="M120 360C150 300 110 250 170 200S220 120 260 70" stroke="#FFF3C8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`
      + `<ellipse cx="270" cy="80" rx="80" ry="54" fill="url(#cfg)" class="chama"/>` + [[240,96],[268,74],[296,90]].map(([x,y]) => `<path d="M${x-16} ${y+14}q8 -30 16 -8q8 -26 16 8z" fill="#F08A2A" opacity=".85" class="chama"/>`).join('');
    if(f.gente) return s + `<path d="M0 370Q200 340 400 370V700H0Z" fill="#2a2218"/>` + gente(f);
    if(f.dormindo) return s + `<path d="M0 370Q200 340 400 370V700H0Z" fill="#2a2218"/><g transform="translate(200 410)"><ellipse cx="0" cy="0" rx="46" ry="10" fill="#14100c"/><ellipse cx="-44" cy="-6" rx="12" ry="9" fill="#5a5048"/><circle cx="-36" cy="-12" r="8" fill="#14100c"/></g>`;
    return s + `<path d="M0 370Q200 340 400 370V700H0Z" fill="#2a2218"/>` + `<g transform="translate(200 420)"><path d="M-14 0C-16 -30 -14 -54 -10 -62Q0 -68 10 -62C14 -54 16 -30 14 0Z" fill="#14100c"/><circle cx="0" cy="-72" r="8" fill="#14100c"/></g>`; }
};

function gente(f){ const g = f.gente || [], n = g.length, x0 = 200 - (n - 1) * 26; let o = '';
  g.forEach((p, i) => { o += person({x: p.x || x0 + i * 52, y: 430 + (i % 2) * 4, s: p.s || 1, kind: p.k || 'man', robe: `url(#${p.r || 'laA'})`, beard: p.b !== false, flip: !!p.flip, bow: p.bow, id: p.id, nm: p.nm, ex: p.ex}); });
  return o; }
/* ---------- mapas ---------- */
const MAPS = {
  canaa: { proj:(lat,lon)=>[(lon-34.3)*200,(33.0-lat)*230+60], places:{
      hebrom:{n:'Hebrom', ll:[31.53,35.10]}, siquem:{n:'Siquém', ll:[32.21,35.28]}, dota:{n:'Dotã', ll:[32.42,35.24]},
      betel:{n:'Betel', ll:[31.93,35.22], side:'l'}, ai:{n:'Ai', ll:[31.92,35.26], minor:true}, jerusalem:{n:'Salém', ll:[31.78,35.23]},
      neguebe:{n:'Sul (Neguebe)', ll:[31.0,34.85]}, jerico:{n:'Jericó', ll:[31.84,35.45]}, belem:{n:'Belém', ll:[31.65,35.17], side:'l'}, silo:{n:'Siló', ll:[32.06,35.29]}, gaza:{n:'Gaza', ll:[31.50,34.46]}, zora:{n:'Zorá', ll:[31.77,34.98], side:'l'}, moabe:{n:'Moabe', ll:[31.45,35.80]}, gileade:{n:'Gileade', ll:[32.30,35.78], region:true}, campina:{n:'Campina', ll:[32.0,35.64]}, tabor:{n:'Monte Tabor', ll:[32.69,35.39]}},
    draw(P){ let s=''; const coast=[[33.1,35.10],[32.83,35.0],[32.5,34.9],[32.05,34.74],[31.6,34.52],[31.25,34.27],[30.8,34.0]].map(p=>P(...p));
      s += `<path d="M0 0H${coast[0][0]} ${coast.map(p=>'L'+p[0].toFixed(0)+' '+p[1].toFixed(0)).join(' ')} L0 700Z" fill="#9DB7C4"/><text x="70" y="420" font-size="13" fill="#3e5866" font-family="system-ui" transform="rotate(-68 70 420)">Mar Grande (Mediterrâneo)</text>`;
      const j=[[32.7,35.57],[32.4,35.56],[32.1,35.53],[31.77,35.55]].map(p=>P(...p)); s += `<path d="${j.map((p,i)=>(i?'L':'M')+p[0].toFixed(0)+' '+p[1].toFixed(0)).join('')}" stroke="#7fa3b6" stroke-width="4" fill="none"/><text x="${j[2][0]+8}" y="${j[2][1]+20}" font-size="12" fill="#3e5866" font-family="system-ui">Jordão</text>`;
      const [gx,gy]=P(32.8,35.6); s += `<ellipse cx="${gx}" cy="${gy}" rx="12" ry="18" fill="#9DB7C4"/>`;
      const [dx,dy]=P(31.45,35.48); s += `<ellipse cx="${dx}" cy="${dy}" rx="14" ry="62" fill="#9DB7C4"/><text x="${dx+20}" y="${dy+40}" font-size="12" fill="#3e5866" font-family="system-ui">Mar Salgado</text>`;
      return s; } },
  crescente: { proj:(lat,lon)=>[(lon-29.6)*17.5+30,(38.3-lat)*21+70], places:{
      ur:{n:'Ur', ll:[30.96,46.10]}, hara:{n:'Harã', ll:[36.87,39.03]}, siquem:{n:'Siquém', ll:[32.21,35.28]},
      damasco:{n:'Damasco', ll:[33.51,36.29], minor:true}, babel:{n:'Babel', ll:[32.54,44.42], minor:true}, egito:{n:'Egito', ll:[30.2,31.2]}, neguebe:{n:'Sul (Neguebe)', ll:[31.0,34.85], minor:true},
      mesop:{n:'Mesopotâmia', ll:[37.7,41.6], region:true}, canaa:{n:'Canaã', ll:[31.6,35.4], region:true, dy:40}},
    draw(P){ let s=''; const L = pts => pts.map((p,i)=>{ const [x,y]=P(...p); return (i?'L':'M')+x.toFixed(0)+' '+y.toFixed(0); }).join('');
      const coast=[[36.6,29.6],[36.2,32.0],[36.1,33.5],[36.6,34.8],[36.8,36.1],[35.5,35.8],[34.0,35.6],[33.0,35.1],[32.0,34.75],[31.3,34.25],[31.1,33.5],[31.4,32.0],[31.3,30.5],[31.0,29.6]];
      s += `<path d="${L(coast)}Z" fill="#9DB7C4"/>`;
      s += `<path d="${L([[29.9,32.55],[29.0,32.7],[28.0,33.4]])}" stroke="#9DB7C4" stroke-width="7" fill="none"/>`;
      s += `<path d="${L([[30.1,48.2],[30.0,49.2],[29.2,50.4],[28.0,51.2],[27.0,50.0],[28.0,48.7],[29.3,47.95]])}Z" fill="#9DB7C4"/>`;
      s += `<path d="${L([[37.6,38.4],[36.6,38.3],[35.9,39.0],[35.0,40.4],[34.4,40.9],[33.4,43.3],[32.6,44.0],[31.6,45.2],[30.96,46.0],[30.6,47.4]])}" stroke="#6f9db0" stroke-width="3.5" fill="none"/>`;
      s += `<path d="${L([[37.4,42.4],[36.3,43.1],[35.0,43.5],[33.3,44.4],[32.5,45.8],[31.3,47.2],[30.8,47.5]])}" stroke="#6f9db0" stroke-width="3" fill="none"/>`;
      s += `<path d="${L([[31.5,31.6],[30.6,31.2],[30.0,31.25],[29.0,31.1]])}" stroke="#6f9db0" stroke-width="3.5" fill="none"/>`;
      const [ex,ey]=P(35.3,40.2), [tx,ty]=P(34.0,44.9), [nx,ny]=P(29.6,31.4);
      s += `<text x="${ex}" y="${ey}" font-size="10" fill="#3e5866" font-family="system-ui" transform="rotate(32 ${ex} ${ey})">Eufrates</text><text x="${tx}" y="${ty}" font-size="10" fill="#3e5866" font-family="system-ui" transform="rotate(55 ${tx} ${ty})">Tigre</text><text x="${nx+6}" y="${ny+12}" font-size="10" fill="#3e5866" font-family="system-ui">Nilo</text>`;
      const [mx,my]=P(34.6,30.6); s += `<text x="${mx}" y="${my}" font-size="11" fill="#3e5866" font-family="system-ui">Mar Grande</text>`;
      return s; } }
};
function mapSVG(key, o){
  const M = MAPS[key], P = M.proj;
  let s = `<svg class="full" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice"><rect width="400" height="700" fill="#E6D3A6"/>` + M.draw(P);
  const pt = k => P(...M.places[k].ll);
  if(o.route && o.route.length > 1) s += `<path d="${o.route.map((k,i)=>(i?'L':'M')+pt(k).map(v=>v.toFixed(0)).join(' ')).join('')}" stroke="#9E3324" stroke-width="4" stroke-dasharray="8 6" fill="none"/>`;
  for(const k in M.places){
    const p = M.places[k], [x,y] = pt(k);
    if(p.region){ s += `<text x="${x}" y="${y+(p.dy||0)}" font-size="14" font-style="italic" fill="#6e5537" font-family="Georgia,serif" text-anchor="middle">${p.n}</text>`; continue; }
    if(p.minor && !o.todos){ s += `<g pointer-events="none"><circle cx="${x}" cy="${y}" r="4" fill="#6e5537"/><text x="${x+8}" y="${y+4}" font-size="11" fill="#6e5537" font-family="system-ui">${p.n}</text></g>`; continue; }
    const here = o.at === k, w = p.n.length*8.6+14, left = p.side === 'l' || x + 12 + w > 392;
    s += `<g class="place-pt" data-p="${k}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/>${here?'':`<circle class="pr" cx="${x}" cy="${y}" r="14"${o.hint===k?' stroke-width="6"':''}/>`}<circle cx="${x}" cy="${y}" r="8" fill="${here?'#9E3324':'#2A1E17'}"/><rect x="${left?x-12-w:x+12}" y="${y-13}" width="${w}" height="24" rx="12" fill="#F6ECD3"/><text x="${left?x-12-w+7:x+19}" y="${y+4}" font-size="14" font-weight="700" fill="#2A1E17" font-family="system-ui">${p.n}</text></g>`;
  }
  s += `<path d="M350 640l10 -16l10 16" stroke="#2A1E17" stroke-width="2" fill="none"/><text x="360" y="656" font-size="12" text-anchor="middle" font-family="system-ui" fill="#2A1E17">N</text>`;
  return s + `</svg>`;
}
function titleArt(){
  let s = `<linearGradient id="tsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1830"/><stop offset=".5" stop-color="#5a3a4a"/><stop offset="1" stop-color="#c47a4a"/></linearGradient><rect width="400" height="700" fill="url(#tsk)"/>`;
  const r = rng(15); for(let i=0;i<140;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*300).toFixed(0)}" r="${(r()*1.4+.4).toFixed(1)}" fill="#fff" opacity="${(.3+r()*.7).toFixed(2)}"/>`;
  s += `<path d="M0 330Q100 300 200 322T400 306V700H0Z" fill="#5a3a26"/><path d="M0 380Q120 352 240 372T400 366V700H0Z" fill="#3a2618"/>`;
  s += `<path d="M120 380L150 330L230 324L262 380Z" fill="#1d140e"/><path d="M178 380L186 346L204 346L210 380Z" fill="#0c0806"/>`;
  s += `<g transform="translate(90 380)"><path d="M-14 0C-16 -30 -14 -54 -10 -62Q0 -68 10 -62C14 -54 16 -30 14 0Z" fill="#1d140e"/><circle cx="0" cy="-72" r="8" fill="#1d140e"/><path d="M8 -50L22 -86" stroke="#1d140e" stroke-width="5" stroke-linecap="round"/></g>`;
  return s;
}
/* ---------- era do Êxodo (Êx 1–15): olaria, Nilo, sarça, portas da Páscoa, mar ---------- */
const reeds = (x,y,n=5,s=1) => { let o=''; const r=rng(x*3+y); for(let i=0;i<n;i++){ const xx=x+i*9+r()*4, h=(34+r()*22)*s; o += `<path d="M${xx} ${y}Q${xx-2} ${y-h/2} ${xx+1} ${y-h}" stroke="#6f8a3e" stroke-width="2.4" fill="none"/><path d="M${xx+1} ${y-h}l-6 -7m6 7l0 -9m0 9l6 -7" stroke="#86a24a" stroke-width="1.8"/>`; } return o; };
const bricks = (x,y,cols=4,rows=3) => { let o=''; for(let r=0;r<rows;r++) for(let c=0;c<cols-(r%2);c++) o += `<rect x="${x+c*15+(r%2)*7}" y="${y-r*8-8}" width="14" height="7" rx="1" fill="${(r+c)%2?'#a8673f':'#b97a4a'}"/>`; return o; };
Object.assign(BG, {
  /* trabalho duro com barro e tijolos (Êx 1:11-14; 5:7-18) */
  olaria(f){ let s = sky('#F2DFAE','#E8C98A','#D9B06A') + `<rect x="0" y="236" width="400" height="140" fill="#c49a62"/>` + [0,1,2,3,4,5,6,7,8,9].map(i => `<rect x="${i*42}" y="224" width="26" height="14" fill="#c49a62"/>`).join('');
    s += `<rect y="372" width="400" height="328" fill="#b98f58"/><ellipse cx="92" cy="404" rx="60" ry="14" fill="#7a5530"/><ellipse cx="92" cy="400" rx="50" ry="9" fill="#8f6438"/>`;
    s += bricks(214,396,6,4) + bricks(300,388,5,3) + `<path d="M230 440q10 -6 20 0t20 0" stroke="#e3c98d" stroke-width="5" fill="none" opacity=".8"/>`;
    return s + gente(f); },
  /* a margem do Nilo, com os juncos (Êx 2:3-10) */
  nilo(f){ let s = sky('#F2E4BE','#E8CE98','#DDB57A') + `<path d="M0 330Q200 312 400 330V380H0Z" fill="#c8b27a"/>` + palm(60,334,.6) + palm(350,330,.55);
    s += `<rect y="372" width="400" height="70" fill="#d2b276"/><path d="M0 442Q200 432 400 442V560H0Z" fill="${f.sangue ? '#8e2a22' : '#6f98b8'}"/><path d="M0 462Q100 454 200 462T400 460" stroke="#a9c7da" stroke-width="3" fill="none"/><rect y="560" width="400" height="140" fill="#c9a86e"/>`;
    s += reeds(250,448,7) + reeds(40,450,4,.8);
    if(f.ras){ const r = rng(41); for(let i=0;i<14;i++){ const x = (r()*380+10).toFixed(0), y = (378 + r()*60).toFixed(0); s += `<g transform="translate(${x} ${y})"><ellipse rx="7" ry="4.5" fill="#5f7d3a"/><circle cx="-3" cy="-4" r="2" fill="#7a9a4a"/><circle cx="3" cy="-4" r="2" fill="#7a9a4a"/></g>`; } }
    if(f.cesto) s += `<g transform="translate(296 444)"><path d="M-26 0Q-24 16 0 16Q24 16 26 0Z" fill="#a97a3e" stroke="#6b4a22" stroke-width="2"/><path d="M-22 4H22M-20 9H20" stroke="#7a5528" stroke-width="1.5"/><path d="M-24 0Q0 -12 24 0" fill="#8a6a3a"/></g>`;
    return s + gente(f); },
  /* o monte Horebe e a sarça que ardia sem se consumir (Êx 3:1-6) */
  sarca(f){ let s = sky('#F3E2B6','#E9C994','#D8A86C') + `<path d="M40 380L170 150L230 210L270 170L380 380Z" fill="#9c7a52"/><path d="M170 150L196 196L150 200Z" fill="#b8956a"/><rect y="372" width="400" height="328" fill="#c9a66c"/>` + flock(26,410,4,.5);
    s += `<g transform="translate(272 410)"><path d="M-30 0Q-36 -26 -16 -36Q-8 -52 8 -42Q30 -44 30 -20Q38 -6 28 0Z" fill="#6f7d3c"/><path d="M-10 -44q4 -22 12 -6q6 -24 14 -2q8 -18 10 4q-10 -6 -18 4q-8 -10 -18 0Z" fill="#E0812A" class="chama"/><path d="M-4 -46q4 -14 8 -2q4 -12 8 2Z" fill="#F4C64A" class="chama"/></g>`;
    return s + gente(f); },
  /* a noite da Páscoa: o sangue nas ombreiras e na verga (Êx 12:7,13,22) */
  portas(f){ let s = sky('#151a2e','#252b48','#3a3446'); const r = rng(9); for(let i=0;i<70;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*220).toFixed(0)}" r="${(r()*1.2+.4).toFixed(1)}" fill="#fff" opacity="${(.3+r()*.6).toFixed(2)}"/>`;
    s += `<rect y="250" width="400" height="450" fill="#4a3a2c"/>`;
    for(const [x,w] of [[20,120],[150,110],[270,120]]){ s += `<rect x="${x}" y="250" width="${w}" height="140" fill="#6b5640"/><rect x="${x+w/2-18}" y="316" width="36" height="74" fill="#ffcf7a" opacity=".85"/>`;
      if(f.sangue) s += `<rect x="${x+w/2-24}" y="306" width="48" height="8" fill="#8e1f1a"/><rect x="${x+w/2-24}" y="314" width="6" height="76" fill="#8e1f1a"/><rect x="${x+w/2+18}" y="314" width="6" height="76" fill="#8e1f1a"/>`; }
    s += `<rect y="390" width="400" height="310" fill="#3a2e24"/>`;
    return s + gente(f); },
  /* o mar Vermelho: aberto, com muros de águas, ou voltando sobre os egípcios (Êx 14:21-29) */
  mar(f){ let s = sky(f.noite ? '#1d2440' : '#EFE3C4', f.noite ? '#2e3858' : '#E3CFA2', f.noite ? '#4a4a58' : '#D6B88A');
    if(f.aberto){ s += `<path d="M0 300Q60 290 120 300L150 700H0Z" fill="#4f7fa3"/><path d="M400 300Q340 290 280 300L250 700H400Z" fill="#4f7fa3"/><path d="M120 300L150 700M280 300L250 700" stroke="#cfe2ee" stroke-width="5"/><path d="M120 300L280 300L250 700H150Z" fill="#d4b47a"/>`; }
    else { s += `<rect y="300" width="400" height="160" fill="#4f7fa3"/>` + [320,350,380,410,440].map(y => `<path d="M0 ${y}q25 -10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" stroke="#a9c7da" stroke-width="3" fill="none"/>`).join('') + `<rect y="460" width="400" height="240" fill="#d4b47a"/>`;
      if(f.rodas) s += [[120,372],[230,402],[300,360]].map(([x,y]) => `<g transform="translate(${x} ${y})" opacity=".85"><circle r="12" fill="none" stroke="#3a2a1c" stroke-width="3"/><path d="M-12 0H12M0 -12V12M-8 -8L8 8M8 -8L-8 8" stroke="#3a2a1c" stroke-width="1.6"/></g>`).join(''); }
    if(f.coluna) s += `<g opacity=".9"><path d="M${f.aberto ? 330 : 360} 300Q${f.aberto ? 318 : 348} 160 ${f.aberto ? 336 : 366} 40" stroke="${f.noite ? '#f0a040' : '#ece6da'}" stroke-width="34" stroke-linecap="round" fill="none" opacity=".75"/><path d="M${f.aberto ? 330 : 360} 300Q${f.aberto ? 322 : 352} 160 ${f.aberto ? 336 : 366} 40" stroke="${f.noite ? '#ffd27a' : '#fff'}" stroke-width="12" stroke-linecap="round" fill="none" opacity=".7"/></g>`;
    return s + gente(f); },
  /* a criação: trevas sobre o abismo, a luz, as águas separadas, os luminares (Gn 1). Deus não é desenhado. */
  criacao(f){ const d = f.dia || 0; let s = sky(d < 1 ? '#05070d' : d < 4 ? '#22324a' : '#F2DFB4', d < 1 ? '#0b1020' : d < 4 ? '#3e5a78' : '#E9C58E', d < 1 ? '#121a2a' : '#6f97b0');
    if(d >= 1) s += `<ellipse cx="200" cy="160" rx="${d >= 4 ? 40 : 160}" ry="${d >= 4 ? 40 : 90}" fill="${d >= 4 ? '#F4C64A' : '#fff6d8'}" opacity="${d >= 4 ? 1 : .35}"/>`;
    if(d >= 4){ const r = rng(3); for(let i=0;i<14;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*120).toFixed(0)}" r="1.2" fill="#fff" opacity=".6"/>`; s += `<circle cx="330" cy="70" r="16" fill="#efe6cf" opacity=".8"/>`; }
    s += `<rect y="${d >= 3 ? 400 : 300}" width="400" height="400" fill="${d < 1 ? '#0e1726' : '#2f5d7a'}"/>` + [0,1,2,3].map(i => `<path d="M0 ${(d >= 3 ? 420 : 330) + i*30}q25 -8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" stroke="${d < 1 ? '#22324a' : '#6f97b0'}" stroke-width="3" fill="none"/>`).join('');
    if(d >= 3) s += `<path d="M-10 420Q80 330 180 360T410 330V430H-10Z" fill="#7a9a4a"/>` + [[60,372],[150,352],[300,340],[360,350]].map(([x,y]) => `<path d="M${x} ${y}v-26" stroke="#6b4a22" stroke-width="4"/><circle cx="${x}" cy="${y-34}" r="16" fill="#5f7438"/>`).join('');
    if(d >= 5) s += `<path d="M90 120q8 -8 16 0q8 -8 16 0M250 90q6 -6 12 0q6 -6 12 0" stroke="#3a2a1c" stroke-width="2.4" fill="none"/><path d="M120 470q14 -10 28 0q-14 10 -28 0z" fill="#d9a441"/><path d="M260 500q12 -8 24 0q-12 8 -24 0z" fill="#d9a441"/>`;
    if(d >= 6) s += flock(200,392,3,.5);
    return s + gente(f); },
  /* o jardim do Éden: árvores, o rio, e no meio a árvore da vida e a da ciência do bem e do mal (Gn 2:9-10) */
  eden(f){ let s = sky('#F3E9C6','#DCE6B6','#B9D08E') + `<rect y="380" width="400" height="320" fill="#8fb05a"/><path d="M40 700Q120 520 200 470T380 380" stroke="#6F9DB0" stroke-width="26" fill="none"/><path d="M40 700Q120 520 200 470T380 380" stroke="#BFDCE8" stroke-width="6" fill="none"/>`;
    for(const [x,y,k] of [[30,380,.9],[90,370,1.1],[330,372,1],[380,382,.8],[250,364,.9]]) s += `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-4" y="-40" width="8" height="40" fill="#6b4a22"/><circle cx="0" cy="-56" r="26" fill="#5f8a3a"/><circle cx="-14" cy="-48" r="16" fill="#6f9a44"/><circle cx="8" cy="-62" r="4" fill="#c9433a"/><circle cx="-10" cy="-54" r="4" fill="#d9a441"/></g>`;
    s += `<g transform="translate(170 392)"><rect x="-5" y="-60" width="10" height="60" fill="#5a3e22"/><circle cx="0" cy="-80" r="34" fill="#4e7a30"/><circle cx="-12" cy="-86" r="5" fill="#d9a441"/><circle cx="12" cy="-74" r="5" fill="#d9a441"/><circle cx="2" cy="-96" r="5" fill="#d9a441"/></g>`;
    if(f.serpente) s += SOM('serpente', `<path d="M178 330q-12 6 -6 16q10 10 -2 20q-10 10 2 18" stroke="#6f7d3c" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="180" cy="328" r="5" fill="#6f7d3c"/>`);
    if(f.querubins) s += `<g transform="translate(330 420)"><path d="M-30 -40q-30 -20 -20 -50q14 20 20 30q6 -10 20 -30q10 30 -20 50z" fill="#efe6cf" opacity=".9"/><path d="M0 -70l6 -70" stroke="#F4C64A" stroke-width="5"/><path d="M6 -140q10 -10 0 -22q-10 12 0 22z" fill="#E0812A" class="chama"/></g>`;
    return s + gente(f); },
  /* a arca de Noé: sob a chuva, sobre as águas, ou no monte com o arco nas nuvens (Gn 6–9) */
  arca(f){ let s = sky(f.chuva ? '#4a5360' : '#F2E0B8', f.chuva ? '#6a7380' : '#E3C894', f.chuva ? '#8a8f94' : '#D2AC72');
    if(f.chuva){ const r = rng(13); for(let i=0;i<90;i++){ const x = r()*420, y = r()*460; s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-6 16" stroke="#c9d6e0" stroke-width="1.4" opacity=".7"/>`; } }
    if(f.arco) s += [['#c9433a',0],['#E0812A',8],['#F4C64A',16],['#6f9a44',24],['#3F6E9E',32],['#6a4a8a',40]].map(([c,o]) => `<path d="M-20 480 A220 220 0 0 1 420 480" transform="translate(0 ${o})" stroke="${c}" stroke-width="8" fill="none" opacity=".75"/>`).join('');
    s += f.agua === false ? `<path d="M-20 470L120 330L210 390L300 340L420 470V700H-20Z" fill="#9c8a70"/><rect y="460" width="400" height="240" fill="#8a9a5a"/>` : `<rect y="410" width="400" height="290" fill="#3d6a88"/>` + [430,460,490].map(y => `<path d="M0 ${y}q25 -8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" stroke="#7fa6bf" stroke-width="3" fill="none"/>`).join('');
    const ay = f.agua === false ? 330 : 400;
    s += `<g transform="translate(200 ${ay})"><path d="M-150 0H150L120 40H-120Z" fill="#7a5530" stroke="#4a3320" stroke-width="2"/><rect x="-110" y="-46" width="220" height="46" fill="#8a6338" stroke="#4a3320" stroke-width="2"/><path d="M-120 -46L0 -78L120 -46Z" fill="#6b4a2a"/><rect x="-14" y="-30" width="28" height="30" fill="#3a2a1c"/><path d="M-110 -12H110" stroke="#4a3320" stroke-width="1.5"/></g>`;
    if(f.pomba) s += SOM('pomba', `<path d="M300 150q10 -10 20 0q10 -10 20 0q-10 6 -20 4q-10 2 -20 -4z" fill="#fff"/><path d="M342 150l10 -4" stroke="#5f7438" stroke-width="3"/>`);
    if(f.altar) s += `<g transform="translate(110 456)"><rect x="-18" y="-16" width="36" height="16" fill="#9c8a70"/><path d="M-6 -16q2 -14 6 -4q4 -12 6 4" fill="#E0812A" class="chama"/></g>`;
    return s + gente(f); },
  /* a torre de Babel: tijolo por pedra e betume por cal (Gn 11:3-4) */
  babel(f){ let s = sky('#F3E2B6','#E8C58E','#D8A86C') + `<rect y="390" width="400" height="310" fill="#cfae74"/>`;
    s += `<g transform="translate(250 392)"><path d="M-120 0H120L108 -40H-108Z" fill="#a8673f"/><path d="M-96 -40H96L86 -80H-86Z" fill="#b8784a"/><path d="M-74 -80H74L66 -120H-66Z" fill="#a8673f"/><path d="M-54 -120H54L48 -160H-48Z" fill="#b8784a"/><path d="M-36 -160H${f.parada ? 10 : 36}L${f.parada ? 6 : 30} -196H-30Z" fill="#a8673f"/><path d="M-120 0L-60 -120" stroke="#8a5530" stroke-width="3"/>${f.parada ? '<path d="M8 -196l14 -18M14 -186l18 -8" stroke="#6b4a2a" stroke-width="3"/>' : ''}</g>`;
    s += `<g transform="translate(70 440)">` + [0,1,2].map(r => [0,1,2,3].map(c => `<rect x="${c*16 + (r%2)*8}" y="${-r*9}" width="15" height="8" rx="1" fill="${(r+c)%2 ? '#a8673f' : '#b8784a'}"/>`).join('')).join('') + `</g><ellipse cx="40" cy="452" rx="20" ry="6" fill="#1e1712"/>`;
    return s + gente(f); },
  /* o redemoinho: o Senhor responde a Jó do meio de um redemoinho (Jó 38:1). Deus não é desenhado. */
  redemoinho(f){ let s = sky('#4a4f58','#7a7a78','#a89a80') + `<path d="M210 40Q300 60 250 110Q190 150 260 190Q320 230 240 270Q190 300 230 340" stroke="#d9d3c4" stroke-width="22" fill="none" opacity=".45" stroke-linecap="round"/><path d="M210 40Q300 60 250 110Q190 150 260 190Q320 230 240 270Q190 300 230 340" stroke="#fff" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/><path d="M120 60L134 96L124 98L140 134" stroke="#FFE28A" stroke-width="3" fill="none"/>` + `<rect y="380" width="400" height="320" fill="#9c8a70"/><path d="M0 380Q100 360 200 380T400 372V392H0Z" fill="#8a7a62"/>`;
    if(f.cinza) s += `<ellipse cx="120" cy="446" rx="50" ry="10" fill="#6b6460"/>`;
    return s + gente(f); },
  /* Jericó: a cidade murada, a janela de Raabe com o fio de escarlata; e os muros caídos (Js 2; 6) */
  jerico(f){ let s = sky('#F2DFB0','#E6C48A','#D6A86C') + palm(30,392,.8) + palm(370,390,.7) + `<rect y="388" width="400" height="312" fill="#cfae74"/>`;
    if(!f.caidos){ s += `<path d="M60 388V280H340V388Z" fill="#b38a5a"/><path d="M60 280h280" stroke="#8a6a42" stroke-width="4"/>` + [70,110,150,190,230,270,310].map(x => `<rect x="${x}" y="268" width="20" height="14" fill="#b38a5a"/>`).join('') + `<rect x="250" y="300" width="40" height="34" fill="#c99a68"/><rect x="262" y="310" width="14" height="14" fill="#2a1d14"/>`;
      if(f.cordao) s += `<path d="M270 324Q268 360 274 392" stroke="#b0222a" stroke-width="4" fill="none"/>`; }
    else { s += `<path d="M40 388L80 340L120 360L170 330L220 356L270 330L330 352L370 388Z" fill="#a07a50"/>` + Array.from({length: 14}, (_, i) => `<rect x="${50 + i * 22}" y="${360 + (i % 3) * 8}" width="16" height="10" rx="2" fill="#b38a5a" transform="rotate(${(i * 23) % 40 - 20} ${58 + i * 22} ${365 + (i % 3) * 8})"/>`).join('') + `<rect x="250" y="300" width="40" height="40" fill="#c99a68"/><rect x="262" y="310" width="14" height="14" fill="#2a1d14"/><path d="M270 324Q268 340 272 352" stroke="#b0222a" stroke-width="4" fill="none"/>`; }
    if(f.arca) s += `<g transform="translate(110 440)"><path d="M-46 -18H46" stroke="#6b4a22" stroke-width="4"/><rect x="-18" y="-30" width="36" height="16" fill="#D9A441" stroke="#8a5f14"/><path d="M-14 -30q4 -10 10 0M4 -30q4 -10 10 0" stroke="#D9A441" stroke-width="2.5" fill="none"/></g>`;
    return s + gente(f); },
  /* o Jordão: as águas param, o povo passa em seco, doze pedras de memória (Js 3–4) */
  jordao(f){ let s = sky('#F2E2B8','#E3CB92','#CDB27A') + `<rect y="380" width="400" height="320" fill="#a9b36a"/>`;
    s += f.seco ? `<path d="M140 380Q160 540 120 700H280Q240 540 260 380Z" fill="#c9b27e"/><path d="M120 380Q135 540 95 700H120Q160 540 140 380Z" fill="#6F9DB0"/><path d="M260 380Q240 540 280 700H305Q265 540 285 380Z" fill="#6F9DB0"/>` : `<path d="M120 380Q140 540 100 700H300Q260 540 280 380Z" fill="#6F9DB0"/><path d="M150 420Q200 410 250 422M140 480Q200 470 260 484" stroke="#BFDCE8" stroke-width="4" fill="none"/>`;
    if(f.arca) s += `<g transform="translate(200 452)"><path d="M-46 -18H46" stroke="#6b4a22" stroke-width="4"/><rect x="-18" y="-30" width="36" height="16" fill="#D9A441" stroke="#8a5f14"/><path d="M-14 -30q4 -10 10 0M4 -30q4 -10 10 0" stroke="#D9A441" stroke-width="2.5" fill="none"/></g>`;
    if(f.pedras) s += `<g transform="translate(330 452)">` + Array.from({length: 12}, (_, i) => `<ellipse cx="${(i % 4) * 14 - 21 + (Math.floor(i / 4) % 2) * 7}" cy="${-Math.floor(i / 4) * 10}" rx="7" ry="5" fill="${i % 2 ? '#9c8a70' : '#b9a58a'}"/>`).join('') + `</g>`;
    return s + gente(f); },
  /* a eira e o lagar de Gideão; de noite, os cântaros e as tochas (Jz 6–7) */
  eira(f){ let s = sky(f.noite ? '#121628' : '#F0DFB4', f.noite ? '#1e2440' : '#E2C58C', f.noite ? '#2a2a38' : '#CDA86E') + `<path d="M0 360Q100 330 200 350T400 340V400H0Z" fill="${f.noite ? '#2a2a24' : '#9fae62'}"/><rect y="390" width="400" height="310" fill="${f.noite ? '#3a3226' : '#c9ab72'}"/>`;
    if(!f.noite) s += `<g transform="translate(300 440)"><ellipse cx="0" cy="0" rx="40" ry="12" fill="#9c8a70"/><ellipse cx="0" cy="-2" rx="30" ry="7" fill="#6b2c3a"/></g>` + oak(80,380,.8);
    if(f.velo) s += `<path d="M170 452q30 -12 60 0q-6 10 -30 12q-24 -2 -30 -12z" fill="#f2eee2" stroke="#c9c0a8"/>`;
    if(f.tochas){ const r = rng(21); for(let i=0;i<16;i++){ const x = 20 + i*24, y = 300 + r()*40; s += `<path d="M${x} ${y}v-14" stroke="#6b4a22" stroke-width="3"/><path d="M${x-4} ${y-14}q4 -14 8 0z" fill="#F4C64A" class="chama"/>`; } s += [60,150,240,330].map(x => `<path d="M${x} 452l10 -12h12l10 12z" fill="#a8673f" opacity=".85"/>`).join(''); }
    return s + gente(f); },
  /* o templo de Dagom com as duas colunas do meio (Jz 16:25-30) */
  dagom(f){ let s = sky('#2a2018','#3a2c20','#4a3828') + `<rect y="300" width="400" height="400" fill="#5a4632"/><rect x="0" y="120" width="400" height="40" fill="#7a5f42"/>`;
    const cols = f.caido ? `<g transform="rotate(-14 140 470)"><rect x="128" y="150" width="24" height="320" fill="#9c8a70"/></g><g transform="rotate(14 260 470)"><rect x="248" y="150" width="24" height="320" fill="#9c8a70"/></g><path d="M0 120L180 200L220 160L400 230V300H0Z" fill="#6b5236" opacity=".8"/>` : `<rect x="128" y="160" width="24" height="310" fill="#9c8a70"/><rect x="248" y="160" width="24" height="310" fill="#9c8a70"/>`;
    s += cols + [20,60,320,360].map(x => `<rect x="${x}" y="160" width="18" height="310" fill="#7a6a54"/>`).join('');
    return s + gente(f); },
  /* os campos de cevada de Belém; a eira; a porta da cidade (Rt 2–4) */
  cevada(f){ let s = sky('#F4E4BA','#EBCF92','#DDB676') + `<path d="M0 330Q120 300 240 320T400 300V380H0Z" fill="#b9a05e"/>`;
    if(f.belem) s += `<g transform="translate(300 300)"><rect x="-60" y="-20" width="120" height="30" fill="#c9a878"/>` + [-50,-30,-10,10,30].map(x => `<rect x="${x}" y="-34" width="16" height="16" fill="#c9a878"/>`).join('') + `<rect x="-10" y="-8" width="20" height="18" fill="#3a2a1c"/></g>`;
    s += `<rect y="380" width="400" height="320" fill="#d9bf6e"/>` + Array.from({length: 40}, (_, i) => `<path d="M${(i * 37) % 400} ${400 + (i * 13) % 50}q2 -16 0 -26" stroke="#b08f3e" stroke-width="2" fill="none"/>`).join('');
    if(f.feixes) s += [[90,446],[140,452],[330,448]].map(([x,y]) => `<g transform="translate(${x} ${y})"><path d="M-8 0l8 -28l8 28z" fill="#c9a24a"/><path d="M-8 -12h16" stroke="#8a6a2a" stroke-width="2"/></g>`).join('');
    if(f.porta) s += `<g transform="translate(200 380)"><rect x="-110" y="-110" width="220" height="110" fill="#b38a5a"/><path d="M-30 0V-70Q0 -96 30 -70V0Z" fill="#3a2a1c"/></g>`;
    return s + gente(f); },
  /* Gibeom e o vale de Aijalom: o sol e a lua parados, a saraivada (Js 10:11-13); Ai no alto e o montão de pedras de Acor (Js 7–8) */
  gibeom(f){ let s = sky(f.granizo ? '#8a8a88' : '#F2DFB0', f.granizo ? '#a8a294' : '#E6C48A', '#D6A86C');
    if(f.sol) s += `<circle cx="312" cy="276" r="18" fill="#FFE08A"/><circle cx="312" cy="276" r="30" fill="#FFE08A" opacity=".25"/><path d="M100 262a20 20 0 1 0 20 26a16 16 0 1 1 -20 -26z" fill="#F4F0E2" opacity=".95"/>`;
    s += hills('#B98E5A','#A07A48','#C2A06A') + `<path d="M60 380Q200 360 340 380L300 470H100Z" fill="#cdb27e" opacity=".7"/>`;
    if(f.ai) s += `<g transform="translate(300 318)"><path d="M-50 14L-40 -6H40L50 14Z" fill="#a98660"/><rect x="-36" y="-26" width="72" height="22" fill="${f.fumaca ? '#6b5a48' : '#b38a5a'}"/>` + [-32,-16,0,16].map(x => `<rect x="${x}" y="-34" width="12" height="9" fill="${f.fumaca ? '#6b5a48' : '#b38a5a'}"/>`).join('') + `</g>` + (f.fumaca ? `<path d="M300 290Q280 270 300 256Q320 240 304 222" stroke="#4a4038" stroke-width="16" fill="none" opacity=".55" stroke-linecap="round"/>` : '');
    if(f.pedras) s += `<g transform="translate(110 448)">` + Array.from({length: 15}, (_, i) => { const row = i < 6 ? 0 : i < 10 ? 1 : i < 13 ? 2 : 3, k = [0,6,10,13][row], n = [6,4,3,2][row]; return `<ellipse cx="${(i - k) * 13 - (n - 1) * 6.5}" cy="${-row * 9}" rx="7" ry="5" fill="${i % 2 ? '#9c8a70' : '#b9a58a'}"/>`; }).join('') + `</g>`;
    if(f.granizo){ const r = rng(31); for(let i=0;i<46;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(260 + r()*190).toFixed(0)}" r="${(1.5 + r()*2).toFixed(1)}" fill="#eef2f4" opacity=".85"/>`; }
    return s + gente(f); },
  /* o monte Tabor e o ribeiro de Quisom; a palmeira de Débora; os carros de Sísera; a tenda de Jael (Jz 4–5) */
  tabor(f){ let s = sky(f.chuva ? '#6a7078' : '#EFE0B8', f.chuva ? '#8a8a84' : '#E2C892', f.chuva ? '#a49a80' : '#CFAE74');
    s += `<path d="M-10 384Q80 250 190 384Z" fill="#8fa35a"/><path d="M40 330Q80 300 120 320" stroke="#a9b36a" stroke-width="8" fill="none"/><rect y="380" width="400" height="320" fill="#c9b27a"/>`;
    s += `<path d="M0 ${f.chuva ? 404 : 414}Q100 ${f.chuva ? 392 : 404} 200 ${f.chuva ? 410 : 418}T400 ${f.chuva ? 400 : 410}V${f.chuva ? 446 : 430}Q300 ${f.chuva ? 450 : 436} 200 ${f.chuva ? 444 : 432}T0 ${f.chuva ? 442 : 428}Z" fill="#6F9DB0"/>`;
    if(f.chuva){ for(let i=0;i<40;i++) s += `<path d="M${(i*41)%400} ${260 + (i*29)%120}l-6 14" stroke="#cfd8de" stroke-width="1.5" opacity=".7"/>`; }
    if(f.palmeira) s += palm(296,404,.85);
    if(f.carros) s += [210,260,310].map((x,i) => `<g transform="translate(${x} ${416 + i*6})${f.chuva ? ' rotate(-12)' : ''}"><rect x="-16" y="-14" width="26" height="10" fill="#5a4632"/><circle cx="-8" cy="-2" r="7" fill="none" stroke="#3a2a1c" stroke-width="3"/><path d="M10 -10h14" stroke="#3a2a1c" stroke-width="3"/></g>`).join('');
    if(f.tenda) s += tent(250,470,.6);
    return s + gente(f); },
  /* os altos de Baal: Balaão vê o arraial de Israel lá embaixo, com sete altares (Nm 22:41 – 23:1); a estrela de Jacó (Nm 24:17) */
  mispe(f){ let s = sky(f.noite ? '#141a30' : '#F2DCAE', f.noite ? '#28304e' : '#E6C08A', f.noite ? '#3a3a4a' : '#D29C64');
    if(f.estrela) s += `<g transform="translate(300 90)"><path d="M0 -26L6 -6 26 0 6 6 0 26 -6 6 -26 0 -6 -6Z" fill="#FFE9A8"/><circle r="40" fill="#FFE9A8" opacity=".15"/></g>` + Array.from({length: 30}, (_, i) => `<circle cx="${(i * 53) % 400}" cy="${(i * 37) % 200}" r="1" fill="#fff" opacity=".5"/>`).join('');
    s += `<path d="M0 340Q200 320 400 340V420H0Z" fill="${f.noite ? '#2a2a24' : '#b9a26a'}"/>` + [[60,352],[110,348],[160,354],[210,350],[260,352],[310,348],[350,354]].map(([x,y]) => tent(x,y,.28)).join('');
    s += `<path d="M-20 700V430Q120 380 260 410T420 400V700Z" fill="${f.noite ? '#3a3226' : '#a98660'}"/>`;
    if(f.altares) s += [40,80,120,300,340].map(x => `<g transform="translate(${x} 440)"><rect x="-12" y="-14" width="24" height="14" fill="#9c8a70"/>${f.noite ? '' : '<path d="M-4 -14q2 -10 4 -3q2 -8 4 3" fill="#E0812A" class="chama"/>'}</g>`).join('');
    if(f.jumenta) s += `<g transform="translate(300 470)"><ellipse cx="0" cy="-20" rx="24" ry="12" fill="#8a7a6a"/><path d="M20 -24l12 -16l6 2l-6 16z" fill="#8a7a6a"/><path d="M30 -42l-2 -10M36 -40l2 -10" stroke="#8a7a6a" stroke-width="3"/><rect x="-16" y="-10" width="4" height="14" fill="#8a7a6a"/><rect x="12" y="-10" width="4" height="14" fill="#8a7a6a"/></g>`;
    return s + gente(f); },
  /* o vale de Escol: os espias voltam com o cacho de uvas numa vara (Nm 13:23) */
  escol(f){ let s = sky('#EFE2BC','#DCCB92','#C8B57A') + `<path d="M0 330Q100 280 200 320T400 300V400H0Z" fill="#8fa35a"/><rect y="390" width="400" height="310" fill="#a9b36a"/>`;
    for(let i=0;i<7;i++){ const x = 20 + i*58; s += `<path d="M${x} 400V372" stroke="#6b4a22" stroke-width="3"/><circle cx="${x}" cy="366" r="12" fill="#6f8a3e"/><circle cx="${x+6}" cy="376" r="4" fill="#6a2c5a"/>`; }
    if(f.cacho) s += `<g transform="translate(200 410)"><path d="M-70 -40H70" stroke="#6b4a22" stroke-width="5" stroke-linecap="round"/><g fill="#6a2c5a">${Array.from({length: 18}, (_, i) => `<circle cx="${-14 + (i % 4) * 9 + ((i >> 2) % 2) * 4}" cy="${-30 + (i >> 2) * 9}" r="6"/>`).join('')}</g><path d="M0 -40v10" stroke="#4a6a2a" stroke-width="3"/></g>`;
    return s + gente(f); },
  /* o monte Nebo: Moisés vê a terra de Gileade até Dã, as campinas de Jericó e o mar (Dt 34:1-3) */
  nebo(f){ let s = sky('#F4DFB2','#EAC48A','#D9A86C') + `<path d="M0 300H400V340H0Z" fill="#9db7c4" opacity=".0"/><path d="M0 300Q120 280 220 296T400 288V350H0Z" fill="#9fb06a"/><path d="M60 330Q140 316 230 330T400 322V360H0V336Z" fill="#c8b77e"/><path d="M150 360Q170 340 200 352T260 346" stroke="#6F9DB0" stroke-width="4" fill="none"/><ellipse cx="96" cy="350" rx="40" ry="8" fill="#6F9DB0"/>` + [[250,346],[264,344],[278,348]].map(([x,y]) => `<path d="M${x} ${y}V332" stroke="#6b4a22" stroke-width="2"/><path d="M${x-6} ${y-12}Q${x} ${y-18} ${x+6} ${y-12}" stroke="#5f7438" stroke-width="3" fill="none"/>`).join('') + `<path d="M-20 470L80 380L170 400L260 372L420 470V700H-20Z" fill="#a98660"/><path d="M80 380L120 398L60 404Z" fill="#b99a70"/><rect y="460" width="400" height="240" fill="#a07a50"/>`;
    return s + gente(f); },
  /* o arraial no deserto: tendas, e conforme o texto o maná no chão, as codornizes, a rocha que dá água (Êx 16–17) */
  arraial(f){ let s = sky(f.manha ? '#F7E6C4' : '#F3DDB0', '#EBC994', '#DDB078') + `<path d="M0 330L60 270L110 300L170 230L230 290L290 250L360 300L400 280V380H0Z" fill="#c79a66" opacity=".75"/><rect y="372" width="400" height="328" fill="#D9B97E"/>`;
    for(const [x,y,k] of [[40,376,.45],[110,372,.4],[330,376,.45],[380,372,.35]]) s += tent(x,y,k);
    if(f.codornizes){ const r = rng(5); for(let i=0;i<16;i++){ const x = 20+r()*360, y = 262+r()*70; s += SOM('passaro', `<path d="M${x-7} ${y}q4 -5 7 0q3 -5 7 0" stroke="transparent" stroke-width="12" fill="none"/><path d="M${x-7} ${y}q4 -5 7 0q3 -5 7 0" stroke="#5a4430" stroke-width="2" fill="none"/>`); } }
    if(f.mana){ const r = rng(7); for(let i=0;i<130;i++) s += `<ellipse cx="${(r()*400).toFixed(0)}" cy="${(395+r()*300).toFixed(0)}" rx="${(1.6+r()*1.8).toFixed(1)}" ry="1.3" fill="#fbf7ec" opacity=".95"/>`; }
    if(f.rocha){ s += `<path d="M262 440Q252 380 290 350Q330 330 360 362Q392 396 380 440Z" fill="#9c8a70"/><path d="M290 352Q318 340 346 360L330 372Q306 360 290 366Z" fill="#b9a58a"/>`;
      if(f.agua) s += `<path d="M300 408Q296 430 280 446Q250 470 200 476Q150 482 110 500" stroke="#6F9DB0" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M300 408Q296 430 280 446Q250 470 200 476" stroke="#BFDCE8" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    if(f.colina) s += `<path d="M-10 440Q40 330 120 330Q170 340 190 440Z" fill="#b8956a"/>`;
    return s + gente(f); },
  /* o monte Sinai: o povo ao pé; quando o texto diz, nuvem espessa, fogo e fumaça (Êx 19:16-18). Deus não é desenhado. */
  sinai(f){ let s = sky(f.nuvem ? '#8a8378' : '#F1DDB2', f.nuvem ? '#b5a487' : '#E7C38E', '#D6A86C') + `<path d="M-20 400L120 210L170 240L210 120L262 200L300 180L420 400Z" fill="#8f6f4c"/><path d="M210 120L236 170L196 176Z" fill="#a98660"/><path d="M120 210L150 236L110 240Z" fill="#a98660"/><rect y="390" width="400" height="310" fill="#C9A66C"/>`;
    if(f.nuvem){ s += `<g class="nuvem-sinai"><ellipse cx="210" cy="270" rx="170" ry="48" fill="#3d3630" opacity=".9"/><ellipse cx="140" cy="256" rx="80" ry="34" fill="#2c2620" opacity=".85"/><ellipse cx="290" cy="258" rx="90" ry="34" fill="#2c2620" opacity=".85"/><path d="M180 320Q192 286 208 314Q218 280 234 316Z" fill="#E0812A" class="chama"/><path d="M196 318Q204 298 212 314Z" fill="#F4C64A" class="chama"/><path d="M150 236L164 266L154 268L170 300" stroke="#FFE28A" stroke-width="3" fill="none"/><path d="M276 234L264 262L274 264L260 292" stroke="#FFE28A" stroke-width="2.4" fill="none"/></g>`; }
    if(f.limites) s += [40,90,140,190,240,290,340].map(x => `<rect x="${x}" y="398" width="4" height="22" fill="#5a4430"/>`).join('') + `<path d="M40 404H344" stroke="#5a4430" stroke-width="1.6"/>`;
    if(f.bezerro) s += SOM('ouro', `<g transform="translate(96 436)"><rect x="-30" y="0" width="60" height="16" fill="#9c8a70"/><g fill="#D9A441" stroke="#8a5f14" stroke-width="1.5"><ellipse cx="0" cy="-14" rx="20" ry="11"/><circle cx="20" cy="-22" r="7"/><path d="M15 -28q2 -8 6 -4M23 -28q4 -6 6 -1"/><rect x="-14" y="-6" width="4" height="8"/><rect x="10" y="-6" width="4" height="8"/></g></g><g transform="translate(150 444)"><rect x="-14" y="-12" width="28" height="20" fill="#9c8a70"/><path d="M-6 -12q2 -14 6 -4q4 -12 6 4" fill="#E0812A" class="chama"/></g>`);
    if(f.tabuas) s += SOM('pedra', `<g transform="translate(200 420)"><path d="M-22 20V-14Q-22 -24 -12 -24Q-2 -24 -2 -14V20Z" fill="#cfc4ae" stroke="#7a6a54" stroke-width="1.5"/><path d="M2 20V-14Q2 -24 12 -24Q22 -24 22 -14V20Z" fill="#cfc4ae" stroke="#7a6a54" stroke-width="1.5"/><path d="M-17 -8H-7M-17 -2H-7M-17 4H-7M7 -8H17M7 -2H17M7 4H17" stroke="#7a6a54" stroke-width="1.2"/></g>`);
    if(f.quebradas) s += `<g transform="translate(230 470)" fill="#cfc4ae" stroke="#7a6a54" stroke-width="1.5"><path d="M-30 0L-16 -12L-8 -2L-18 8Z"/><path d="M0 4L12 -10L22 2L10 10Z"/><path d="M-10 14L2 8L6 18Z"/><path d="M28 12L38 4L44 14Z"/></g>`;
    return s + gente(f); },
  /* o tabernáculo: o pátio de linho, o altar de cobre, a pia e a tenda; a nuvem da glória quando o texto diz (Êx 40:34) */
  /* o interior do santuário: a arca e o propiciatório, a mesa, o candelabro, o altar do incenso, o véu (Êx 25–30). A glória é só luz. */
  santuario(f){ let s = `<rect width="400" height="700" fill="#2a2036"/>`;
    for(let x=0;x<400;x+=40) s += `<rect x="${x}" y="0" width="14" height="380" fill="#3F4E8E" opacity=".55"/><rect x="${x+14}" y="0" width="12" height="380" fill="#6A3F7A" opacity=".55"/><rect x="${x+26}" y="0" width="14" height="380" fill="#9E3324" opacity=".45"/>`;
    s += `<rect y="380" width="400" height="320" fill="#5a4630"/><path d="M0 380h400" stroke="#C9A24A" stroke-width="3"/>`;
    if(f.gloria) s += `<ellipse cx="200" cy="300" rx="190" ry="160" fill="#FFE7A8" opacity=".22"/><ellipse cx="200" cy="320" rx="110" ry="90" fill="#FFF6D8" opacity=".25"/>`;
    const ouro = '#D4A93A', ouro2 = '#B8892A';
    if(f.veu) s += `<rect x="20" y="150" width="360" height="232" fill="#3F4E8E"/>` + [0,1,2,3,4,5].map(i => `<rect x="${20+i*60}" y="150" width="20" height="232" fill="#6A3F7A"/><rect x="${40+i*60}" y="150" width="14" height="232" fill="#9E3324"/>`).join('') + [80,200,320].map(x => `<g transform="translate(${x} 260)" opacity=".75"><path d="M-22 10Q-30 -22 0 -30Q30 -22 22 10" fill="none" stroke="${ouro}" stroke-width="3"/><circle r="6" cy="-6" fill="${ouro}"/></g>`).join('') + `<rect x="16" y="146" width="368" height="8" fill="${ouro2}"/>`;
    if(f.arca){ const x = f.arcaX || 200; s += `<g transform="translate(${x} 440)"><rect x="-70" y="-44" width="140" height="48" rx="3" fill="${ouro}" stroke="${ouro2}" stroke-width="2"/><rect x="-74" y="-50" width="148" height="9" rx="2" fill="#E9C25A"/><rect x="-96" y="-22" width="192" height="6" rx="3" fill="${ouro2}"/>
      <path d="M-58 -50Q-66 -92 -18 -100Q-10 -70 -6 -52Z" fill="#E9C25A" stroke="${ouro2}" stroke-width="1.5"/><path d="M58 -50Q66 -92 18 -100Q10 -70 6 -52Z" fill="#E9C25A" stroke="${ouro2}" stroke-width="1.5"/><circle cx="-46" cy="-62" r="7" fill="${ouro}"/><circle cx="46" cy="-62" r="7" fill="${ouro}"/></g>`; }
    if(f.sangue) s += `<g transform="translate(${f.arcaX || 200} 392)"><circle r="4" fill="#8e1f1a"/><circle cx="-10" cy="2" r="2.5" fill="#8e1f1a"/><circle cx="9" cy="1" r="3" fill="#8e1f1a"/></g>`;
    if(f.mesa) s += `<g transform="translate(${f.mesaX || 100} 448)"><rect x="-46" y="-40" width="92" height="8" fill="${ouro}"/><rect x="-40" y="-32" width="6" height="34" fill="${ouro2}"/><rect x="34" y="-32" width="6" height="34" fill="${ouro2}"/>` + [0,1,2,3,4,5].map(i => `<ellipse cx="-20" cy="${-44 - i*7}" rx="15" ry="4" fill="#d9b77a" stroke="#a8844a"/><ellipse cx="20" cy="${-44 - i*7}" rx="15" ry="4" fill="#d9b77a" stroke="#a8844a"/>`).join('') + `</g>`;
    if(f.candelabro){ const x = f.candX || 300; s += `<g transform="translate(${x} 448)"><rect x="-20" y="-4" width="40" height="6" fill="${ouro2}"/><rect x="-3" y="-120" width="6" height="118" fill="${ouro}"/>` + [1,2,3].map(k => `<path d="M0 ${-40 - k*4}Q${-k*14} ${-50 - k*4} ${-k*14} -112M0 ${-40 - k*4}Q${k*14} ${-50 - k*4} ${k*14} -112" fill="none" stroke="${ouro}" stroke-width="4"/>`).join('') + [-42,-28,-14,0,14,28,42].map(dx => `<path d="M${dx} -114q-4 -8 0 -16q4 8 0 16Z" fill="#F4C64A" class="chama"/>`).join('') + `</g>`; }
    if(f.incenso) s += `<g transform="translate(${f.incX || 200} 448)"><rect x="-18" y="-50" width="36" height="52" fill="${ouro}" stroke="${ouro2}" stroke-width="2"/><rect x="-22" y="-56" width="44" height="7" fill="#E9C25A"/><path d="M-22 -56l-4 -6h8zM22 -56l4 -6h-8z" fill="${ouro}"/><path d="M0 -60Q-14 -90 4 -110Q18 -130 -2 -156" stroke="#d9d3c4" stroke-width="8" fill="none" opacity=".5" stroke-linecap="round"/></g>`;
    if(f.pia) s += `<g transform="translate(${f.piaX || 300} 448)"><path d="M-10 0h20l-4 -30h-12z" fill="#B87333"/><path d="M-34 -30Q0 -6 34 -30Z" fill="#C98A4A" stroke="#8a5a2a" stroke-width="2"/><ellipse cx="0" cy="-30" rx="34" ry="7" fill="#8DB7C6"/></g>`;
    if(f.oleo) s += `<g transform="translate(${f.oleoX || 120} 446)"><path d="M-12 0Q-16 -20 -8 -30V-40H8V-30Q16 -20 12 0Z" fill="#c9a86e" stroke="#8a6d44" stroke-width="2"/><rect x="-6" y="-46" width="12" height="6" fill="#6b4a22"/></g>`;
    return s + gente(f); },
  /* bezerros: o alto de Betel com o bezerro de ouro de Jeroboão (1Rs 12–13) */
  bezerros(f){ let s = sky('#EFDDB4','#E2C28C','#D2A66E') + hills('#BC9860','#A8854F','#A07E4C');
    s += `<rect x="70" y="372" width="260" height="22" fill="#9c8a70"/><rect x="90" y="354" width="220" height="20" fill="#b3a083"/>`;
    s += SOM('ouro', `<g transform="translate(${f.bezX || 290} 352) scale(1.5)"><rect x="-26" y="0" width="52" height="10" fill="#8f7c60"/><g fill="#D9A441" stroke="#8a5f14" stroke-width="1.5"><ellipse cx="0" cy="-14" rx="20" ry="11"/><circle cx="20" cy="-22" r="7"/><path d="M15 -28q2 -8 6 -4M23 -28q4 -6 6 -1"/><rect x="-14" y="-6" width="4" height="8"/><rect x="10" y="-6" width="4" height="8"/></g></g>`);
    const ax = f.altarX || 140;
    if(f.rachado) s += `<g transform="translate(${ax} 354)"><path d="M-30 0V-34H-3L-8 -16L0 0Z" fill="#8a7a62" stroke="#5e5040" stroke-width="2"/><path d="M30 0V-34H4L10 -18L3 0Z" fill="#8a7a62" stroke="#5e5040" stroke-width="2"/><path d="M-26 6q10 8 26 2q14 -4 24 4" stroke="#5a5048" stroke-width="7" fill="none" opacity=".6"/></g>`;
    else s += `<g transform="translate(${ax} 354)"><rect x="-30" y="-34" width="60" height="34" fill="#8a7a62" stroke="#5e5040" stroke-width="2"/><rect x="-34" y="-40" width="68" height="7" fill="#9e8e74"/><path d="M-16 -40q6 -22 12 -6q6 -24 12 -2q4 -14 8 8z" fill="#E0812A" class="chama"/></g>`;
    return s + gente(f); },
  /* carmelo: o cume do Carmelo com o mar ao fundo, o altar de Baal e o altar de doze pedras (1Rs 18) */
  carmelo(f){ const ch = f.chuva; let s = sky(ch ? '#4e5562' : '#F2DFB2', ch ? '#6e7480' : '#E6C690', ch ? '#8a8a88' : '#D4AC74');
    s += `<rect y="250" width="400" height="60" fill="${ch ? '#4a5a6a' : '#7FA8B8'}"/><path d="M0 250H400" stroke="#ffffff55" stroke-width="2"/>`;
    if(f.nuvem) s += `<g transform="translate(70 232)"><ellipse rx="16" ry="7" fill="#d8d6d0"/><ellipse cx="-8" cy="-4" rx="8" ry="6" fill="#e8e6e0"/></g>`;
    s += `<path d="M0 300Q120 270 220 292T400 300V700H0Z" fill="${ch ? '#5c5a44' : '#9C9A5A'}"/><path d="M0 340Q140 316 260 336T400 338V700H0Z" fill="${ch ? '#6a5e44' : '#B59A62'}"/><rect y="380" width="400" height="320" fill="${ch ? '#7a6a4e' : '#C9AA72'}"/>`;
    s += `<g transform="translate(${f.baalX || 92} 400)"><rect x="-32" y="-30" width="64" height="30" fill="#8a7a62" stroke="#5e5040" stroke-width="2"/><path d="M-22 -30h44l-4 -6h-36z" fill="#7a5a3a"/><ellipse cx="0" cy="-40" rx="22" ry="9" fill="#8a4a2a"/></g>`;
    const ex = f.eliasX || 300;
    s += `<g transform="translate(${ex} 402)">` + (f.agua ? `<ellipse cx="0" cy="2" rx="52" ry="12" fill="#7FB0C4" stroke="#5a7a8a" stroke-width="2"/>` : `<ellipse cx="0" cy="2" rx="52" ry="12" fill="#a8946a"/>`) + [[-22,-6],[-8,-6],[6,-6],[20,-6],[-15,-18],[-1,-18],[13,-18],[-22,-30],[-8,-30],[6,-30],[20,-30],[-1,-42]].map(([x,y]) => `<rect x="${x-7}" y="${y-6}" width="14" height="12" rx="2" fill="#9e9078" stroke="#6e6250" stroke-width="1.5"/>`).join('') + (f.fogo ? '' : `<path d="M-22 -48h44" stroke="#6b4a22" stroke-width="5"/><ellipse cx="0" cy="-56" rx="22" ry="9" fill="#8a4a2a"/>`) + `</g>`;
    if(f.fogo) s += `<path d="M${ex} 360Q${ex-10} 180 ${ex+8} 0" stroke="#F4C64A" stroke-width="40" stroke-linecap="round" fill="none" opacity=".6"/><path d="M${ex} 360Q${ex-4} 200 ${ex+6} 0" stroke="#FFF3C8" stroke-width="14" fill="none" opacity=".85"/><path d="M${ex-40} 380q20 -60 40 -20q20 -60 40 20z" fill="#E0812A" class="chama"/>`;
    if(ch) s += Array.from({length: 40}, (_, i) => `<path d="M${(i*37)%400} ${(i*53)%300}l-6 18" stroke="#c8d4dc" stroke-width="1.5" opacity=".6"/>`).join('');
    return s + gente(f); },
  templo(f){ const n = f.noite; let s = sky(n ? '#121628' : '#F2E0B8', n ? '#1e2440' : '#E6C894', n ? '#3a3a4a' : '#D6AE76') + `<path d="M0 300Q100 270 200 290T400 285V700H0Z" fill="${n ? '#3a3a44' : '#C8A872'}"/>`;
    s += `<rect y="378" width="400" height="322" fill="${n ? '#5a5248' : '#D9C79C'}"/>` + [410,450,500,560,630].map(y => `<path d="M0 ${y}H400" stroke="#0001" stroke-width="2"/>`).join('');
    const pedra = n ? '#8a8270' : '#E9DCB8', sombra = n ? '#6e6658' : '#CDBB90', ouro = '#D4A93A', bronze = '#B87333';
    if(f.construcao){
      s += `<rect x="110" y="268" width="180" height="112" fill="${pedra}"/>` + [288,308,328,348,368].map(y => `<path d="M110 ${y}H290" stroke="${sombra}" stroke-width="2"/>`).join('') + [130,170,210,250].map((x,i) => `<path d="M${x + (i%2)*10} 268V380" stroke="${sombra}" stroke-width="1.5" opacity=".6"/>`).join('');
      s += `<path d="M100 380V210M300 380V210M100 230H300M100 290H300" stroke="#8a6a42" stroke-width="5"/><path d="M100 230L160 290M240 230L300 290" stroke="#8a6a42" stroke-width="3"/>`;
      s += [[46,404],[76,410],[60,388],[330,408],[358,400]].map(([x,y]) => `<rect x="${x-14}" y="${y-10}" width="28" height="18" fill="${pedra}" stroke="${sombra}" stroke-width="2"/>`).join('');
      s += `<g transform="translate(350 440)"><rect x="-30" y="-8" width="60" height="9" fill="#9a6a3a"/><rect x="-28" y="-17" width="56" height="9" fill="#8a5a2e"/></g>`;
    } else {
      s += `<rect x="96" y="190" width="208" height="190" fill="${pedra}"/><path d="M96 190H304" stroke="${sombra}" stroke-width="6"/>` + [222,256,290,324,358].map(y => `<path d="M96 ${y}H304" stroke="${sombra}" stroke-width="1.5" opacity=".7"/>`).join('');
      s += [116,136,264,284].map(x => `<rect x="${x-5}" y="214" width="10" height="26" fill="${n ? '#2a2418' : '#6e5a3a'}"/>`).join('');
      s += `<rect x="150" y="140" width="100" height="240" fill="${pedra}" stroke="${sombra}" stroke-width="2"/><path d="M146 140H254" stroke="${sombra}" stroke-width="7"/><rect x="178" y="282" width="44" height="98" fill="${ouro}" stroke="#8a6a1e" stroke-width="2"/><path d="M200 282V380" stroke="#8a6a1e" stroke-width="2"/>` + [300,330,358].map(y => `<path d="M184 ${y}h10M206 ${y}h10" stroke="#8a6a1e" stroke-width="2"/>`).join('');
      for(const x of [130,270]) s += `<g transform="translate(${x} 380)"><rect x="-9" y="-170" width="18" height="170" fill="${bronze}"/><rect x="-9" y="-170" width="5" height="170" fill="#d59a5a" opacity=".6"/><path d="M-16 -170Q0 -206 16 -170Z" fill="${bronze}"/>` + [-12,-4,4,12].map(dx => `<circle cx="${dx}" cy="-176" r="3.4" fill="#9E3324"/>`).join('') + `<rect x="-14" y="-4" width="28" height="6" fill="#8a5a2a"/></g>`;
    }
    if(f.altar !== false){ const x = f.altarX || 64; s += `<g transform="translate(${x} 410)"><rect x="-34" y="-36" width="68" height="40" fill="${bronze}" stroke="#7a4a1e" stroke-width="2"/><rect x="-38" y="-42" width="76" height="8" fill="#a8683a"/>${(f.fogo || f.sacrificio) ? `<path d="M-20 -42q6 -26 14 -8q8 -30 16 -2q6 -18 10 10z" fill="#E0812A" class="chama"/><path d="M-8 -42q4 -14 8 -4q4 -12 8 4z" fill="#F4C64A" class="chama"/>` : ''}</g>`; }
    if(f.mar !== false && !f.construcao){ const x = f.marX || 340; s += `<g transform="translate(${x} 412)">` + [-24,-8,8,24].map(dx => `<g transform="translate(${dx} 0)"><rect x="-6" y="-14" width="12" height="14" fill="#9a6a3a"/><circle cx="0" cy="-16" r="5" fill="#8a5a2e"/></g>`).join('') + `<path d="M-40 -18Q0 6 40 -18Z" fill="${bronze}" stroke="#7a4a1e" stroke-width="2"/><ellipse cx="0" cy="-18" rx="40" ry="8" fill="#8DB7C6"/></g>`; }
    if(f.fogo) s += `<path d="M64 368Q58 200 72 0" stroke="#F4C64A" stroke-width="26" stroke-linecap="round" fill="none" opacity=".55"/><path d="M64 368Q60 220 70 0" stroke="#FFF3C8" stroke-width="10" fill="none" opacity=".8"/>`;
    if(f.gloria) s += `<ellipse cx="200" cy="250" rx="170" ry="120" fill="#FFF6D8" opacity=".55"/><ellipse cx="200" cy="230" rx="110" ry="80" fill="#fff" opacity=".7"/><ellipse cx="160" cy="300" rx="90" ry="40" fill="#FFE7A8" opacity=".4"/>`;
    return s + gente(f); },
  palacio(f){ let s = `<rect width="400" height="700" fill="#3a2618"/>`;
    for(let x=0;x<400;x+=50) s += `<rect x="${x}" y="0" width="48" height="380" fill="#6b4428"/><rect x="${x+6}" y="20" width="36" height="340" fill="none" stroke="#8a5a34" stroke-width="2"/>`;
    s += [40,360].map(x => `<rect x="${x-14}" y="0" width="28" height="380" fill="#7a5030"/><rect x="${x-18}" y="0" width="36" height="16" fill="#D4A93A"/><rect x="${x-18}" y="364" width="36" height="16" fill="#D4A93A"/>`).join('');
    s += `<rect y="380" width="400" height="320" fill="#8a6a44"/><path d="M0 380H400" stroke="#D4A93A" stroke-width="3"/>` + [420,470,540].map(y => `<path d="M0 ${y}H400" stroke="#0002" stroke-width="2"/>`).join('');
    if(f.trono !== false){
      s += `<g transform="translate(200 380)">` + [0,1,2,3,4,5].map(i => `<rect x="${-80 + i*7}" y="${-8 - i*8}" width="${160 - i*14}" height="8" fill="${i%2 ? '#E8DCC0' : '#D4A93A'}"/>`).join('');
      s += [0,1,2,3,4,5].map(i => `<g transform="translate(${-84 + i*7} ${-12 - i*8}) scale(.5)"><path d="M-8 0Q-10 -18 0 -22Q10 -18 8 0Z" fill="#C9962E"/><circle cy="-24" r="7" fill="#B8862A"/></g><g transform="translate(${84 - i*7} ${-12 - i*8}) scale(.5)"><path d="M-8 0Q-10 -18 0 -22Q10 -18 8 0Z" fill="#C9962E"/><circle cy="-24" r="7" fill="#B8862A"/></g>`).join('');
      s += `<rect x="-36" y="-150" width="72" height="104" rx="6" fill="#F1E6CC" stroke="#D4A93A" stroke-width="5"/><path d="M-36 -150Q0 -178 36 -150" fill="#F1E6CC" stroke="#D4A93A" stroke-width="5"/><rect x="-46" y="-96" width="10" height="44" fill="#D4A93A"/><rect x="36" y="-96" width="10" height="44" fill="#D4A93A"/></g>`;
    }
    if(f.tesouro) s += `<g transform="translate(330 440)"><rect x="-30" y="-24" width="60" height="26" fill="#7a4a24" stroke="#D4A93A" stroke-width="2"/>` + [-18,-6,6,18].map(dx => `<circle cx="${dx}" cy="-28" r="6" fill="#E9C25A"/>`).join('') + `</g><g transform="translate(70 444)"><path d="M-14 0Q-18 -22 -6 -30V-38H6V-30Q18 -22 14 0Z" fill="#c9a86e" stroke="#8a6d44" stroke-width="2"/></g>`;
    return s + gente(f); },
  tabernaculo(f){ let s = sky(f.noite ? '#1d2440' : '#F2E0B8', f.noite ? '#2e3858' : '#E8CA94', f.noite ? '#4a4a58' : '#D9B07A') + `<rect y="380" width="400" height="320" fill="#D7B77C"/>`;
    for(const [x,y,k] of [[30,372,.35],[370,372,.35]]) s += tent(x,y,k);
    s += `<rect x="60" y="330" width="280" height="56" fill="#F6F1E4"/>` + Array.from({length: 15}, (_, i) => `<rect x="${60 + i * 20}" y="326" width="3" height="62" fill="#8a6a42"/>`).join('') + `<rect x="170" y="336" width="60" height="50" fill="#3F5F8A"/><rect x="170" y="336" width="60" height="50" fill="url(#portao)" opacity=".001"/><path d="M178 340V386M190 340V386M202 340V386M214 340V386M222 340V386" stroke="#9E3324" stroke-width="2" opacity=".7"/>`;
    s += `<path d="M215 250L335 250L335 330L215 330Z" fill="#5a4a3a"/><path d="M205 252L225 236L345 236L325 252Z" fill="#7a6a54"/><path d="M215 250H335" stroke="#3F5F8A" stroke-width="5"/>`;
    s += `<g transform="translate(132 420)"><rect x="-22" y="-20" width="44" height="22" fill="#B87333" stroke="#7a4a1e" stroke-width="1.5"/><rect x="-24" y="-24" width="6" height="6" fill="#B87333"/><rect x="18" y="-24" width="6" height="6" fill="#B87333"/>${f.fogo !== false ? `<path d="M-8 -20q3 -14 8 -4q5 -12 8 4" fill="#E0812A" class="chama"/>` : ''}</g><g transform="translate(186 424)"><ellipse cx="0" cy="-12" rx="14" ry="5" fill="#B87333" stroke="#7a4a1e"/><rect x="-3" y="-12" width="6" height="12" fill="#B87333"/><ellipse cx="0" cy="0" rx="9" ry="3" fill="#B87333"/></g>`;
    if(f.bodes) s += bode(80,452,.9) + bode(30,448,.9,'#8a7a5a');
    if(f.shofar) s += `<g transform="translate(300 440)"><path d="M-30 6Q-26 -10 -8 -12Q12 -14 22 -30Q28 -38 34 -34Q30 -22 22 -12Q8 4 -24 12Z" fill="#E6D2A2" stroke="#8a6a42" stroke-width="2"/><path d="M28 -36l6 -4" stroke="#8a6a42" stroke-width="3"/></g>` + (f.prata ? `<g transform="translate(34 452)"><g transform="translate(0 0)"><rect x="0" y="-2" width="58" height="4" rx="2" fill="#D6DADF" stroke="#8C9399" stroke-width=".8"/><path d="M58 -2L74 -10V10L58 2Z" fill="#D6DADF" stroke="#8C9399" stroke-width=".8"/><circle cx="2" cy="0" r="3.5" fill="#D6DADF" stroke="#8C9399" stroke-width=".8"/></g><g transform="translate(0 16)"><rect x="0" y="-2" width="58" height="4" rx="2" fill="#D6DADF" stroke="#8C9399" stroke-width=".8"/><path d="M58 -2L74 -10V10L58 2Z" fill="#D6DADF" stroke="#8C9399" stroke-width=".8"/><circle cx="2" cy="0" r="3.5" fill="#D6DADF" stroke="#8C9399" stroke-width=".8"/></g></g>` : '');
    if(f.paes) s += `<g transform="translate(300 446)"><ellipse cx="-14" cy="0" rx="16" ry="7" fill="#E0C27A" stroke="#a8823e"/><ellipse cx="14" cy="-4" rx="16" ry="7" fill="#E0C27A" stroke="#a8823e"/></g>`;
    if(f.gloria) s += `<g><ellipse cx="275" cy="262" rx="100" ry="34" fill="${f.noite ? '#f0a040' : '#fbf6ea'}" opacity=".85"/><ellipse cx="258" cy="252" rx="60" ry="22" fill="${f.noite ? '#ffd27a' : '#fff'}" opacity=".9"/><path d="M266 240Q260 160 274 60" stroke="${f.noite ? '#ffd27a' : '#fff'}" stroke-width="30" stroke-linecap="round" fill="none" opacity=".55"/></g>`;
    return s + gente(f); },
});
MAPS.exodo = { proj:(lat,lon)=>[(lon-30.4)*68,(32.2-lat)*120+60], places:{
    gosen:{n:'Gósen (Ramessés)', ll:[30.8,31.85]}, sucote:{n:'Sucote', ll:[30.55,32.1]}, mar:{n:'Mar Vermelho', ll:[30.0,32.55]},
    sinai:{n:'Monte Sinai', ll:[28.54,33.97]}, midia:{n:'Midiã', ll:[28.0,35.05]},
    mara:{n:'Mara', ll:[29.45,33.02]}, elim:{n:'Elim', ll:[29.15,33.12]}, refidim:{n:'Refidim', ll:[28.72,33.6], side:'l'},
    cades:{n:'Cades', ll:[30.6,34.4]}, nebo:{n:'Monte Nebo', ll:[31.77,35.73], side:'l'}, egito:{n:'Egito', ll:[29.2,31.1], region:true}, canaa:{n:'Canaã', ll:[31.45,35.0], region:true}, deserto:{n:'Deserto', ll:[29.6,33.6], region:true}},
  draw(P){ let s=''; const L = pts => pts.map((p,i)=>{ const [x,y]=P(...p); return (i?'L':'M')+x.toFixed(0)+' '+y.toFixed(0); }).join('');
    s += `<path d="M0 0 ${L([[31.5,30.4],[31.55,31.0],[31.5,32.2],[31.15,33.0],[31.25,34.2],[31.6,34.5],[32.2,34.8]]).replace('M','L')} L400 0Z" fill="#9DB7C4"/>`;
    s += `<path d="${L([[30.0,32.55],[29.6,32.7],[29.0,33.0],[28.3,33.4],[27.4,34.0],[27.4,33.5],[28.2,33.0],[29.0,32.6],[29.6,32.45]])}Z" fill="#9DB7C4"/>`;
    s += `<path d="${L([[29.55,34.95],[28.9,34.7],[28.0,34.45],[27.4,34.1],[27.4,34.5],[28.1,34.65],[29.0,34.85]])}Z" fill="#9DB7C4"/>`;
    s += `<path d="M0 ${P(26.5,30)[1]} ${L([[27.4,33.5],[27.4,34.5]]).replace('M','L')} L400 ${P(26.5,36)[1]} L400 700 L0 700Z" fill="#9DB7C4"/>`;
    s += `<path d="${L([[31.45,31.4],[30.6,31.25],[30.0,31.2],[29.2,30.95],[28.4,30.8],[27.5,30.85]])}" stroke="#6f9db0" stroke-width="4" fill="none"/><path d="${L([[30.6,31.25],[31.4,30.6]])}" stroke="#6f9db0" stroke-width="3" fill="none"/>`;
    const [nx,ny]=P(28.6,30.9), [mx,my]=P(31.85,31.3); s += `<text x="${nx+8}" y="${ny}" font-size="11" fill="#3e5866" font-family="system-ui">Nilo</text><text x="${mx}" y="${my}" font-size="12" fill="#3e5866" font-family="system-ui">Mar Grande</text>`;
    return s; } };
for(const k of Object.keys(BG)){ const f0 = BG[k]; BG[k] = f => { EXPR = (f && f.ex) || {}; const r = f0(f); EXPR = {}; return r; }; }
return { DEFS, BG, person, mapSVG, MAPS, titleArt, rng, bichos: {sheep, donkey, camel, bode, oak} };
})();
