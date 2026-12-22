"""Testes de aparelho: celular de entrada emulado (CPU 6x mais lenta), contraste de texto (WCAG AA)
e gesto de voltar do Android. Uso: python3 -I tests/aparelho.py <pasta-do-jogo>"""
import sys, pathlib, json
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve()
html = (root / 'index.html').as_uri()
falhas = []

CONTRASTE = """() => {
  const lum = c => { const m = c.match(/[\\d.]+/g).map(Number); const f = v => { v /= 255; return v <= .03928 ? v/12.92 : Math.pow((v+.055)/1.055, 2.4); };
    return .2126*f(m[0]) + .7152*f(m[1]) + .0722*f(m[2]); };
  const fundo = el => { for(let e = el; e; e = e.parentElement){ const cs = getComputedStyle(e);
      if(cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.startsWith('linear')) return null;
      const bg = cs.backgroundColor, a = (bg.match(/[\\d.]+/g) || [0,0,0,0]);
      if(a.length < 4 || +a[3] >= .85) return bg; } return 'rgb(255,255,255)'; };
  const out = [];
  for(const el of document.querySelectorAll('.screen.on *, #modal.on *')){
    if(!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const r = el.getBoundingClientRect(); if(!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if(cs.visibility === 'hidden' || +cs.opacity < .5) continue;
    const bg = fundo(el); if(!bg) continue;
    const L1 = lum(cs.color), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
    const grande = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
    out.push({t: el.textContent.trim().slice(0, 40), ratio: +ratio.toFixed(2), min: grande ? 3 : 4.5, px: parseFloat(cs.fontSize)});
  }
  return out; }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 360, 'height': 640}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    cdp = ctx.new_cdp_session(pg); cdp.send('Emulation.setCPUThrottlingRate', {'rate': 6})
    # 1. tempo até poder tocar, num celular lento
    pg.goto(html); t_load = pg.evaluate("performance.now()")
    pg.wait_for_selector('#bNew', state='visible'); t_vis = pg.evaluate("performance.now()")
    pg.evaluate("localStorage.clear()")
    # do toque até a tela pintada, medido dentro da página (o tap do Playwright espera as animações pararem e somava ~1 s que a pessoa não espera)
    TOQUE = """s => new Promise(r => { const t = performance.now(); document.querySelector(s).click();
      requestAnimationFrame(() => { const c = new MessageChannel(); c.port1.onmessage = () => r(performance.now() - t); c.port2.postMessage(0); }); })"""
    t_menu = pg.evaluate(TOQUE, '#bNew'); pg.wait_for_selector('#menu.on'); pg.wait_for_timeout(1500)
    t_est = pg.evaluate(TOQUE, '#eras .capcard.prox'); assert pg.evaluate("!!document.querySelector('#estudo.on') && document.querySelectorAll('#estBody .ln').length > 0"), 'estudo sem texto na primeira pintura'
    pg.wait_for_selector('#eFim', state='attached'); t_jogo = t_menu + t_est
    # 2. quadros por segundo durante a animação da cena e de um minijogo
    def quadros(ms):
        return pg.evaluate("""(ms) => new Promise(res => { const d = []; let last = performance.now(); const end = last + ms;
          const f = now => { d.push(now - last); last = now; if(now < end) requestAnimationFrame(f); else { d.sort((a,b)=>a-b); res({n: d.length, p50: d[Math.floor(d.length*.5)], p95: d[Math.floor(d.length*.95)], max: d[d.length-1]}); } };
          requestAnimationFrame(f); })""", ms)
    q_cena = quadros(2500)
    t1 = pg.evaluate("performance.now()"); pg.evaluate("__E.abrirEstudo('jose-37')"); t_troca = pg.evaluate("performance.now()") - t1
    q_jose = quadros(2500)
    cdp.send('Emulation.setCPUThrottlingRate', {'rate': 1})
    print(json.dumps({'cpu': '6x mais lenta', 'tela_pronta_ms': round(t_vis), 'toque_ate_texto_ms': round(t_jogo), 'troca_capitulo_ms': round(t_troca),
                      'quadros_cena': q_cena, 'quadros_jose': q_jose}, ensure_ascii=False))
    if t_jogo > 900: falhas.append(f'primeiro toque até o texto: {t_jogo:.0f} ms')
    if q_cena['p95'] > 34 or q_jose['p95'] > 34: falhas.append(f'quadros lentos: p95 {q_cena["p95"]:.0f}/{q_jose["p95"]:.0f} ms')
    # 3. contraste em todas as telas
    piores = []; medidos = []
    def checa(nome):
        rs = pg.evaluate(CONTRASTE); medidos.extend(rs)
        for r in rs:
            if r['ratio'] < r['min']: piores.append((nome, r))
    pg.evaluate("__T.S.opts.modo='estudo'"); pg.evaluate("toTitle()"); pg.wait_for_timeout(200); checa('início')
    pg.evaluate("__T.openMenu()"); pg.wait_for_timeout(200); checa('menu')
    pg.evaluate("__E.abrirEstudo('ur')"); pg.wait_for_timeout(300); checa('estudo')
    pg.evaluate("document.querySelector('#p-int').scrollIntoView()"); pg.wait_for_timeout(100); checa('interpretar')
    pg.evaluate("openOptions(true)"); pg.wait_for_timeout(200); checa('opções')
    pg.evaluate("closeModal(); openHow()"); pg.wait_for_timeout(200); checa('como jogar')
    pg.evaluate("closeModal()")
    print('textos medidos:', len(medidos), '· menor contraste:', min(r['ratio'] for r in medidos), '· abaixo do AA:', len(piores))
    for n, r in piores[:20]: print('  ', n, r)
    if piores: falhas.append(f'{len(piores)} textos abaixo do contraste AA')
    # 4. gesto de voltar do Android
    pg.evaluate("__E.abrirEstudo('ur')"); pg.wait_for_timeout(100)
    pg.evaluate("openHow()"); pg.wait_for_timeout(100)
    pg.go_back(); pg.wait_for_timeout(200)
    assert not pg.evaluate("document.querySelector('#modal').classList.contains('on')"), 'voltar não fechou a janela'
    assert pg.evaluate("!!document.querySelector('#estudo.on')"), 'voltar com janela aberta saiu do estudo'
    pg.go_back(); pg.wait_for_timeout(200)
    assert pg.evaluate("!!document.querySelector('#menu.on')"), 'voltar no estudo não abriu o menu'
    pg.go_back(); pg.wait_for_timeout(200)
    assert pg.evaluate("!!document.querySelector('#title.on')"), 'voltar no menu não foi ao início'
    print('gesto de voltar: janela → estudo → menu → início ok')
    if errs: falhas.append('erros: ' + '; '.join(errs[:3]))
    b.close()
print('FALHAS:', falhas if falhas else 'nenhuma')
sys.exit(1 if falhas else 0)
