"use strict";
/* ÁUDIO — trilha composta como dados (Web Audio). Depende de S.opts (motor.js). */
var STAR_NOTES = [62,69,67,65,64,65,67,69,67,65,62,74,69];
let AC = null, master, musBus, sfxBus, cue = null, cueName = undefined, nextT = 0, step = 0, loopN = 0, drones = [];
const mtof = m => 440 * Math.pow(2, (m-69)/12);
function initAudio(){
  if(AC){ if(AC.state==='suspended') AC.resume(); return; }
  try{
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = .85;
    const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3;
    master.connect(comp); comp.connect(AC.destination);
    musBus = AC.createGain(); sfxBus = AC.createGain(); musBus.connect(master); sfxBus.connect(master);
    applyVol(); setInterval(tick, 50); try { aqueceVozes(); } catch(e){}
    const want = cueName; cueName = undefined; setCue(want === undefined ? 'titulo' : want);
  }catch(e){ AC = null; }
}
function applyVol(){ if(!AC) return; musBus.gain.setTargetAtTime(S.opts.music*.9, AC.currentTime, .1); sfxBus.gain.setTargetAtTime(S.opts.sfx, AC.currentTime, .05); }
const ks = {};
function ksBuf(m){
  if(ks[m]) return ks[m];
  const sr = AC.sampleRate, N = Math.max(2, Math.round(sr / mtof(m))), len = Math.floor(sr * 2);
  const b = AC.createBuffer(1, len, sr), d = b.getChannelData(0), ring = new Float32Array(N);
  let prev = 0; for(let i=0;i<N;i++){ const r = Math.random()*2-1; prev = prev*.5 + r*.5; ring[i] = prev; }
  const damp = m > 72 ? .993 : .997; let idx = 0;
  for(let i=0;i<len;i++){ const a = ring[idx], nx = ring[(idx+1)%N]; d[i] = a; ring[idx] = (a+nx)*.5*damp; idx = (idx+1)%N; }
  return ks[m] = b;
}
function pluck(t, m, vel=.6, bus=musBus){
  const src = AC.createBufferSource(); src.buffer = ksBuf(m);
  const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200;
  const g = AC.createGain(); g.gain.value = vel * .55;
  src.connect(f); f.connect(g); g.connect(bus); src.start(t); src.stop(t + 2);
}
function flute(t, m, dur, vel=.7, bus=musBus){
  const f = mtof(m), o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), g2 = AC.createGain();
  o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f*2; g2.gain.value = .06;
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f*.006, t + .35);
  lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
  const a = vel * .2; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .09); g.gain.setValueAtTime(a, t + Math.max(.1, dur - .12)); g.gain.linearRampToValueAtTime(0, t + dur + .2);
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus);
  [o,o2,lfo].forEach(x=>{ x.start(t); x.stop(t + dur + .3); });
}
function bell(t, m, vel=.6, bus=musBus){
  const f = mtof(m);
  [[1,1],[2.76,.32],[5.4,.1]].forEach(([k,a])=>{
    const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f*k;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel*.18*a, t+.006); g.gain.exponentialRampToValueAtTime(.0001, t + 2.6/k + .3);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + 3);
  });
}
function drum(t, vel=.6, bus=musBus){
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(48, t+.16);
  g.gain.setValueAtTime(vel*.55, t); g.gain.exponentialRampToValueAtTime(.0001, t+.4);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t+.45);
  noise(t, .06, vel*.12, 900, bus);
}
function noise(t, dur, vel, freq, bus=sfxBus, type='bandpass'){
  const len = Math.floor(AC.sampleRate*dur), b = AC.createBuffer(1, len, AC.sampleRate), d = b.getChannelData(0);
  for(let i=0;i<len;i++) d[i] = (Math.random()*2-1) * (1 - i/len);
  const s = AC.createBufferSource(); s.buffer = b; const f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = .8;
  const g = AC.createGain(); g.gain.value = vel; s.connect(f); f.connect(g); g.connect(bus); s.start(t);
}
function startDrone(ms){
  ms.forEach(m=>{
    const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
    o.type = 'triangle'; o.frequency.value = mtof(m); f.type = 'lowpass'; f.frequency.value = 420;
    g.gain.setValueAtTime(0, AC.currentTime); g.gain.linearRampToValueAtTime(.05, AC.currentTime + 2.5);
    o.connect(f); f.connect(g); g.connect(musBus); o.start(); drones.push({o,g});
  });
}
function stopDrones(){ const t = AC.currentTime; drones.forEach(({o,g})=>{ g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t+1.4); o.stop(t+1.5); }); drones = []; }

// composição: [passo(colcheia), instrumento, nota MIDI, duração(colcheias), intensidade, papel]
function mel(start, notes, inst, vel=.8, role='m'){ const ev=[]; let s=start; for(const [m,d] of notes){ if(m!=null) ev.push([s,inst,m,d,vel,role]); s+=d; } return ev; }
function arp(chords, inst, pat, vel=.4, bar=8){ const ev=[]; chords.forEach((ch,i)=> pat.forEach(([st,ix])=> ev.push([i*bar+st, inst, ch[ix%ch.length], 2, vel, 'h']))); return ev; }
const Dm=[50,57,62,65], C=[48,55,60,64], Am=[45,52,57,60], Bb=[46,53,58,62], D=[50,57,62,66], GM=[43,50,55,59], A=[45,52,57,61];
const THEME = [[62,2],[69,2],[67,2],[65,2]];
const CUES = {
  titulo:{bpm:60, len:64, drone:[38,45], ev:[...arp([Dm,C,Dm,Am,Dm,Bb,C,Dm],'pluck',[[0,0],[2,1],[4,2],[6,3]],.32), ...mel(0,[...THEME,[64,4],[62,4],[null,8],...THEME,[67,4],[69,4],[null,24]],'flute',.7)]},
  egito:{bpm:52, len:64, drone:[38,45], ev:[...arp([Dm,Dm,Bb,C,Dm,Am,Bb,Dm],'pluck',[[0,0],[3,2],[6,1]],.3), ...mel(8,[...THEME,[64,4],[62,8],[null,12],[69,2],[67,2],[65,2],[64,2],[62,12]],'pluck',.6)]},
  hebrom:{bpm:84, len:64, drone:[38,45], ev:[...arp([D,C,D,C,D,C,D,D],'pluck',[[0,0],[2,1],[3,2],[4,3],[6,2]],.33), ...mel(0,[[62,2],[69,2],[67,2],[66,2],[64,3],[66,1],[67,2],[69,2],[71,2],[72,2],[71,2],[69,6],[null,4],[62,2],[69,2],[67,2],[66,2],[64,2],[62,2],[60,2],[62,10],[null,8]],'flute',.75)]},
  sonho:{bpm:46, len:64, drone:[50,57], ev:[...mel(0,[[74,4],[81,4],[79,4],[78,4],[76,8],[74,8],[null,32]],'bell',.7), ...arp([[62,69,74,78],[62,69,74,78],[60,67,72,76],[62,69,74,78]],'pluck',[[0,0],[4,2]],.22,16)]},
  campo:{bpm:70, len:64, drone:[50], ev:[...mel(0,[[62,2],[69,6],[null,8],[67,2],[65,6],[null,8],[64,2],[62,2],[60,4],[null,8],[62,8],[null,8]],'flute',.6)]},
  dota:{bpm:72, len:32, drone:[38,45], ev:[...[0,3,4,8,11,12,16,19,20,24,27,28].map((s,i)=>[s,'drum',0,1,i%3?.35:.6,'h']), ...mel(16,[[50,4],[53,4],[52,8]],'pluck',.45,'h')]},
  venda:{bpm:60, len:64, drone:[38,45], ev:[...mel(0,[[69,2],[67,2],[65,4],[null,8],[67,2],[65,2],[64,4],[null,8],[65,2],[64,2],[62,8],[null,20]],'pluck',.55)]},
  luto:{bpm:40, len:32, drone:[38,45], ev:[...mel(0,[[62,6],[null,10],[65,2],[64,2],[62,8],[null,4]],'flute',.45)]},
  tapete:{bpm:64, len:96, drone:[38,45], ev:[...arp([D,D,GM,D,A,D,D,GM,A,D,GM,D],'pluck',[[0,0],[2,1],[4,2],[6,3]],.3), ...mel(0,[[62,2],[69,2],[67,2],[66,2],[64,2],[66,2],[67,2],[69,2],[67,2],[66,2],[62,8],[null,8],[74,2],[81,2],[79,2],[78,2],[76,2],[78,2],[79,2],[81,2],[79,2],[78,2],[74,12],[null,28]],'flute',.7)]},
  /* Abraão: tema da promessa (ré dórico), quatro notas que voltam em toda era */
  abraao:{bpm:66, len:64, drone:[38,45], ev:[...arp([Dm,C,Dm,GM,Dm,C,Am,Dm],'pluck',[[0,0],[2,2],[4,1],[6,3]],.28), ...mel(0,[[62,2],[65,2],[67,2],[69,6],[null,4],[71,2],[69,2],[67,4],[65,2],[64,2],[62,8],[null,8],[62,2],[65,2],[67,2],[69,4],[72,2],[71,2],[69,8],[null,12]],'flute',.62)]},
  /* Isaque: o tema da promessa, calmo e pastoral (sinos e bordão) */
  isaque:{bpm:60, len:64, drone:[38,45], ev:[...arp([Dm,GM,Dm,C],'pluck',[[0,0],[4,2]],.2), ...mel(0,[[62,4],[65,4],[67,4],[69,8],[null,12],[69,4],[67,4],[65,8],[62,16]],'bell',.45)]},
  /* Jacó: inquieto, o tema da promessa em movimento */
  jaco:{bpm:88, len:64, drone:[38,45], ev:[...arp([Dm,C,Am,Dm,GM,C,Dm,Dm],'pluck',[[0,0],[1,2],[2,1],[3,2],[4,0],[5,2],[6,1],[7,3]],.24), ...mel(8,[[62,1],[65,1],[67,1],[69,3],[null,2],[67,1],[65,1],[64,2],[62,4],[null,8],[69,1],[72,1],[71,1],[69,3],[67,2],[65,2],[62,6]],'flute',.55)]},
  /* José: lamento que vira esperança, o tema da promessa com a segunda frase em maior */
  jose:{bpm:70, len:64, drone:[38,45], ev:[...arp([Dm,Am,GM,Dm,C,GM,C,Dm],'pluck',[[0,0],[2,1],[4,2],[6,1]],.24), ...mel(0,[[62,2],[65,2],[67,2],[69,6],[null,4],[67,2],[65,2],[64,4],[62,8],[null,4],[67,2],[69,2],[71,2],[72,6],[71,2],[69,2],[67,4],[66,4],[67,8]],'flute',.58)]},
  alianca:{bpm:44, len:64, drone:[38,45], ev:[...mel(8,[[62,8],[69,8],[null,16],[67,4],[65,4],[62,16]],'bell',.5)]}
};
/* volume de cada tema, medido em render (tests: medir.py) para ficarem a ±2 dB um do outro */
const VOL = {titulo: 0.75, egito: 1.78, hebrom: 0.6, sonho: 2.4, campo: 1.03, dota: 1.51, venda: 2.5, luto: 1.2, tapete: 0.68, abraao: 0.71, isaque: 2.7, jaco: 0.9, jose: 0.73, alianca: 3.4};
for(const k in CUES){ const c = CUES[k]; c.vol = VOL[k] || 1; c.by = {}; c.ev.forEach(e => (c.by[e[0] % c.len] ||= []).push(e)); }
function setCue(name){
  if(name === undefined) name = null;
  if(!AC){ cueName = name; return; }
  if(name === cueName) return;
  cueName = name; stopDrones(); cue = name ? CUES[name] : null; step = 0; loopN = 0; nextT = AC.currentTime + .5;
  if(cue && cue.drone) startDrone(cue.drone);
}
function tick(){
  if(!AC || !cue || AC.state !== 'running') return;
  const spb = 60 / cue.bpm / 2;
  if(nextT < AC.currentTime) nextT = AC.currentTime + .05;
  while(nextT < AC.currentTime + .3){
    (cue.by[step] || []).forEach(([,inst,m,d,vel,role]) => {
      if(role === 'm' && loopN % 3 === 2) return;               // volta de respiro: só harmonia
      const v = vel * (cue.vol || 1) * (role === 'h' && loopN % 3 === 1 ? 1.15 : 1);
      if(inst === 'pluck') pluck(nextT, m, v);
      else if(inst === 'flute') flute(nextT, m, d*spb, v);
      else if(inst === 'bell') bell(nextT, m, v);
      else if(inst === 'drum') drum(nextT, v);
    });
    step++; if(step >= cue.len){ step = 0; loopN++; }
    nextT += spb;
  }
}
function sfx(kind, c, n){
  if(!AC || AC.state !== 'running') return; const t = AC.currentTime + .01, v = 1;
  const j = () => [0,2,-2,1][Math.floor(Math.random()*4)];
  switch(kind){
    case 'tap': pluck(t, 74 + j(), (n ?? .5)*v, sfxBus); break;
    case 'mem': [74,78,81,86].forEach((m,i)=> bell(t + i*.09, m, .5, sfxBus)); break;
    case 'choice': ({gold:[74,78,81], blue:[69,74,78], green:[67,71,74]})[c||'gold'].forEach((m,i)=> pluck(t + i*.11, m, .7, sfxBus)); break;
    case 'bow': noise(t, .35, .25, 1800, sfxBus); pluck(t + .05, [62,64,65,67,69,71,72,74,76,77,79][Math.min(10,(n||1)-1)], .5, sfxBus); break;
    case 'star': bell(t, STAR_NOTES[n||0] + 12, .8, sfxBus); break;
    case 'wrong': pluck(t, 50, .5, sfxBus); break;
    case 'pagina': noise(t, .09, .045, 2600, sfxBus, 'highpass'); break;
    case 'encaixa': pluck(t, 69, .6, sfxBus); bell(t + .12, 81, .45, sfxBus); break;
    case 'passo': pluck(t, [62,64,65,67,69,71,72][Math.min(6, n||0)], .65, sfxBus); pluck(t + .08, [69,71,72,74,76,78,79][Math.min(6, n||0)], .4, sfxBus); break;
    case 'rota': [62,69].forEach((m,i)=> pluck(t + i*.1, m + (n||0)*2, .6, sfxBus)); break;
    case 'flip': noise(t, 1.2, .18, 600, sfxBus, 'lowpass'); [62,66,69,74].forEach((m,i)=> bell(t + .5 + i*.16, m, .5, sfxBus)); break;
  }
}
document.addEventListener('visibilitychange', () => { if(!AC) return; if(document.hidden) AC.suspend(); else AC.resume(); });


/* SONS DOS DESENHOS — tocar num animal ou objeto das gravuras faz o seu som (sintetizado, sem arquivos).
   Cada desenho marca o que é com data-som; motor.js liga o toque. */
const SOM_ULT = {};
function voz(t, {tipo='sawtooth', f=[400], dur=.6, vib=0, vibD=0, trem=0, tremD=0, bp=0, q=1.5, lp=3000, vol=.5, att=.04}){
  const o = AC.createOscillator(), g = AC.createGain(), lpf = AC.createBiquadFilter();
  o.type = tipo; o.frequency.setValueAtTime(f[0], t);
  f.slice(1).forEach((x, i) => o.frequency.linearRampToValueAtTime(x, t + dur * (i + 1) / (f.length - 1)));
  lpf.type = 'lowpass'; lpf.frequency.value = lp; let ult = lpf;
  o.connect(lpf);
  if(bp){ const b = AC.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = bp; b.Q.value = q; lpf.connect(b); ult = b; }
  const ga = AC.createGain(); ga.gain.value = 1; ult.connect(ga); ga.connect(g);
  if(trem){ const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = trem; lg.gain.value = tremD; l.connect(lg); lg.connect(ga.gain); ga.gain.value = 1 - tremD; l.start(t); l.stop(t + dur + .1); }
  if(vib){ const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = vib; lg.gain.value = vibD; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + .1); }
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.setValueAtTime(vol, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur);
  g.connect(sfxBus); o.start(t); o.stop(t + dur + .05);
}
function toque(t, f, dur, vol=.5, tipo='sine'){
  const o = AC.createOscillator(), g = AC.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .8, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + dur + .02);
}
/* balido: fonte rica (dente de serra) em formantes de "é", começando fechado como um "m",
   com o tremor característico (altura e volume oscilando juntos, ~8 vezes por segundo) */
function balido(t, {f0=270, dur=.95, ritmo=8, prof=.07, f1=650, f2=1750, f3=2650, vol=.6, queda=.85}){
  const o = AC.createOscillator(), o2 = AC.createOscillator(); o.type = 'sawtooth'; o2.type = 'sawtooth';
  o.frequency.setValueAtTime(f0 * .88, t); o.frequency.linearRampToValueAtTime(f0, t + .09);
  o.frequency.setValueAtTime(f0, t + dur * .6); o.frequency.linearRampToValueAtTime(f0 * queda, t + dur);
  o2.frequency.setValueAtTime(f0 * .88 * 1.006, t); o2.frequency.linearRampToValueAtTime(f0 * 1.006, t + .09);
  o2.frequency.setValueAtTime(f0 * 1.006, t + dur * .6); o2.frequency.linearRampToValueAtTime(f0 * queda * 1.006, t + dur);
  const lfo = AC.createOscillator(), lp = AC.createGain(), la = AC.createGain(); lfo.frequency.setValueAtTime(ritmo * .8, t); lfo.frequency.linearRampToValueAtTime(ritmo, t + .3);
  lp.gain.value = f0 * prof; lfo.connect(lp); lp.connect(o.frequency); lp.connect(o2.frequency);
  const mix = AC.createGain(); mix.gain.value = .5; o.connect(mix); o2.connect(mix);
  const boca = AC.createBiquadFilter(); boca.type = 'lowpass'; boca.Q.value = .7;
  boca.frequency.setValueAtTime(350, t); boca.frequency.linearRampToValueAtTime(5000, t + .12); boca.frequency.setValueAtTime(5000, t + dur * .75); boca.frequency.linearRampToValueAtTime(1200, t + dur);
  mix.connect(boca);
  const trem = AC.createGain(); trem.gain.value = .62; la.gain.value = .38; lfo.connect(la); la.connect(trem.gain);
  [[f1, 4, 1], [f2, 7, .55], [f3, 9, .3], [f0 * 1.02, 2, .35]].forEach(([f, q, g]) => {
    const b = AC.createBiquadFilter(), bg = AC.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; bg.gain.value = g * 2.2;
    boca.connect(b); b.connect(bg); bg.connect(trem);
  });
  const env = AC.createGain(); env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(vol, t + .06); env.gain.setValueAtTime(vol, t + dur - .22); env.gain.linearRampToValueAtTime(0, t + dur);
  trem.connect(env); env.connect(sfxBus);
  noise(t + .04, dur * .8, vol * .05, f2, sfxBus);
  [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + dur + .05); });
}
const SONS = {
  ovelha: t => balido(t, {}),
  cabra: t => balido(t, {f0:340, dur:.7, ritmo:11, prof:.1, f1:750, f2:1900, vol:.5}),
  carneiro: t => balido(t, {f0:190, dur:1.05, ritmo:6.5, prof:.06, f1:560, f2:1550, vol:.7}),
  camelo: t => { voz(t, {f:[110,95,80], dur:1.1, trem:11, tremD:.6, bp:450, q:1, lp:900, vol:.7}); noise(t, 1, .08, 500, sfxBus, 'lowpass'); },
  jumento: t => { [0,.75].forEach(d => { voz(t + d, {f:[820,900], dur:.32, vib:8, vibD:20, bp:1300, q:1.5, vol:.45}); voz(t + d + .34, {f:[330,280], dur:.38, bp:700, q:1.2, vol:.55}); }); },
  boi: t => voz(t, {f:[135,128,105], dur:1.3, bp:600, q:.8, lp:1200, vol:.7, att:.15}),
  cavalo: t => { voz(t, {f:[950,1050,700,500], dur:.9, vib:13, vibD:70, bp:1500, q:1.3, vol:.45}); noise(t + .95, .25, .12, 700, sfxBus, 'bandpass'); },
  serpente: t => noise(t, .9, .22, 5200, sfxBus, 'highpass'),
  pomba: t => [0,.45].forEach((d,i) => voz(t + d, {tipo:'sine', f:[430,440,370], dur:i ? .45 : .28, trem:6, tremD:.3, vol:.4, att:.08})),
  passaro: t => [0,.12,.24].forEach(d => voz(t + d, {tipo:'sine', f:[1900,2700], dur:.07, vol:.25, att:.01})),
  madeira: t => { toque(t, 880, .09, .5); toque(t + .14, 700, .1, .45); noise(t, .03, .15, 1800, sfxBus); noise(t + .14, .03, .12, 1600, sfxBus); },
  pedra: t => { [0,.11].forEach((d,i) => { noise(t + d, .05, .35, 1100 - i * 200, sfxBus); toque(t + d, 190 - i * 30, .07, .4); }); },
  metal: t => { bell(t, 86, .7, sfxBus); bell(t + .05, 93, .35, sfxBus); },
  ouro: t => [88,92,95,100].forEach((m,i) => bell(t + i * .07, m, .45, sfxBus)),
  moedas: t => [0,.06,.15,.21,.3].forEach((d,i) => bell(t + d, 96 + (i % 3) * 2, .35, sfxBus)),
  agua: t => { noise(t, .7, .06, 700, sfxBus, 'lowpass'); for(let i = 0; i < 7; i++){ const d = i * .09 + Math.random() * .05, f = 380 + Math.random() * 500; voz(t + d, {tipo:'sine', f:[f, f * 2.2], dur:.07, vol:.22, att:.005}); } },
  fogo: t => { noise(t, .8, .1, 300, sfxBus, 'lowpass'); for(let i = 0; i < 12; i++) noise(t + Math.random() * .75, .012, .4, 2500 + Math.random() * 2000, sfxBus); },
  barro: t => { toque(t, 340, .16, .55); noise(t, .04, .2, 700, sfxBus); toque(t + .18, 300, .14, .4); },
  pano: t => noise(t, .35, .12, 1600, sfxBus),
  palha: t => { for(let i = 0; i < 5; i++) noise(t + i * .06, .08, .12, 5500, sfxBus, 'highpass'); },
  shofar: t => voz(t, {f:[220,233,233,247], dur:1.1, bp:900, q:.9, lp:1800, vol:.55, att:.12, vib:5, vibD:3}),
  osso: t => { toque(t, 1250, .05, .4, 'triangle'); toque(t + .09, 1050, .05, .35, 'triangle'); }
};
/* vozes e batidas calculadas em amostras (vozes.js): tocam com pequena variação de altura */
const VOZ_BUF = {}, VOZ_ULT = {};
function tocaVoz(k, t){
  const {s: v, a} = VOZES.amostras(k, 22050, VOZ_ULT[k]); VOZ_ULT[k] = v;
  const ch = k + v, b = VOZ_BUF[ch] ||= (() => { const x = AC.createBuffer(1, a.length, 22050); x.getChannelData(0).set(a); return x; })();
  const src = AC.createBufferSource(), g = AC.createGain(); src.buffer = b; src.playbackRate.value = 1 + (Math.random() - .5) * .06;
  g.gain.value = .9; src.connect(g); g.connect(sfxBus); src.start(t);
}
let vozesProntas = false;
function aqueceVozes(){ if(vozesProntas || typeof VOZES === 'undefined') return; vozesProntas = true;
  const fila = ['ovelha', 'madeira', 'pedra', 'jumento', 'camelo', 'cabra', 'carneiro', 'boi', 'cavalo', 'metal', 'barro', 'osso'];
  const passo = () => { const k = fila.shift(); if(!k) return; try { VOZES.amostras(k, 22050, -1); } catch(e){} (window.requestIdleCallback || (f => setTimeout(f, 60)))(passo); };
  setTimeout(passo, 1500); }
function somDe(k){
  if(!SONS[k] && !(typeof VOZES !== 'undefined' && VOZES.tem(k))) return;
  initAudio(); if(!AC) return;
  const agora = performance.now(); if(SOM_ULT[k] && agora - SOM_ULT[k] < 350) return; SOM_ULT[k] = agora;
  try { if(typeof VOZES !== 'undefined' && VOZES.tem(k)) tocaVoz(k, AC.currentTime + .02); else SONS[k](AC.currentTime + .02); } catch(e){}
}
