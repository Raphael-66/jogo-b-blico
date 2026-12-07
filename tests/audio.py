"""Renderiza cada tema de música sem tocar (OfflineAudioContext) e mede volume e silêncio.
Falha se os temas ficarem mais de 3 dB distantes entre si, se o pico passar de -3 dBFS ou se houver mais de 5 s de silêncio.
Uso: python3 -I tests/audio.py <pasta-do-jogo> [segundos]"""
import sys, json, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve()
JS = r"""async (dur) => {
  const out = {};
  for(const name of Object.keys(CUES)){
    const sr = 22050, ctx = new OfflineAudioContext(1, sr*dur, sr);
    AC = ctx; master = ctx.createGain(); master.gain.value = .85;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3;
    master.connect(comp); comp.connect(ctx.destination);
    musBus = ctx.createGain(); sfxBus = ctx.createGain(); musBus.connect(master); sfxBus.connect(master); musBus.gain.value = .7*.9;
    drones = []; const c = CUES[name]; cue = c; if(c.drone) startDrone(c.drone);
    const vol = c.vol || 1;
    let t = .5, st = 0, ln = 0; const spb = 60 / c.bpm / 2;
    while(t < dur - 2){
      (c.by[st] || []).forEach(([,inst,m,d,vel,role]) => { if(role === 'm' && ln % 3 === 2) return; const v = vel * vol * (role === 'h' && ln % 3 === 1 ? 1.15 : 1);
        if(inst === 'pluck') pluck(t, m, v); else if(inst === 'flute') flute(t, m, d*spb, v); else if(inst === 'bell') bell(t, m, v); else if(inst === 'drum') drum(t, v); });
      st++; if(st >= c.len){ st = 0; ln++; } t += spb; }
    const buf = await ctx.startRendering(), d = buf.getChannelData(0);
    let pk = 0, sum = 0, n = 0; const win = sr*0.4, blocks = [];
    for(let i = 0; i < d.length; i++){ const a = Math.abs(d[i]); if(a > pk) pk = a; sum += d[i]*d[i]; n++; if(n === win){ blocks.push(sum/n); sum = 0; n = 0; } }
    const lin = blocks.filter(x => x > 1e-7), gated = lin.filter(x => 10*Math.log10(x) > 10*Math.log10(lin.reduce((a,b)=>a+b,0)/lin.length) - 10);
    const ms = gated.reduce((a,b)=>a+b,0)/gated.length;
    let sil = 0; for(const x of blocks) if(10*Math.log10(x+1e-12) < -50) sil++;
    out[name] = {rms: +(10*Math.log10(ms)).toFixed(1), peak: +(20*Math.log10(pk)).toFixed(1), silencio: +(sil*0.4).toFixed(1)};
  }
  AC = null; return out; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto((root/'index.html').as_uri())
    r = pg.evaluate(JS, float(sys.argv[2]) if len(sys.argv) > 2 else 40)
    b.close()
for k, v in sorted(r.items(), key=lambda x: x[1]['rms']): print(f"{k:10} volume {v['rms']:6.1f} dB  pico {v['peak']:6.1f} dBFS  silêncio {v['silencio']} s")
x = [v['rms'] for v in r.values()]; faixa = max(x) - min(x)
print(f'faixa entre temas: {faixa:.1f} dB')
ruins = [k for k, v in r.items() if v['peak'] > -3 or v['silencio'] > 5]
assert faixa <= 3 and not ruins, (faixa, ruins)
print('ÁUDIO OK')
