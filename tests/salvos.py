"""Testa o que fica guardado entre uma abertura e outra: revisão de versículos, exercícios resolvidos, dia local,
aviso de falha ao salvar e narração das cenas. Uso: python3 -I tests/salvos.py <pasta-do-jogo>"""
import sys, pathlib
from playwright.sync_api import sync_playwright
u = (pathlib.Path(sys.argv[1]).resolve() / 'index.html').as_uri()
VOZ = """window.__ditas = []; Object.defineProperty(window, 'speechSynthesis', {value: {getVoices: () => [], cancel(){ clearTimeout(this.t); },
  speak(x){ __ditas.push(x.text); this.t = setTimeout(() => x.onend && x.onend(), 5); }}});"""
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 360, 'height': 640}, timezone_id='America/Sao_Paulo')
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.add_init_script(VOZ); pg.goto(u)
    # o versículo volta depois de um dia, e as datas antigas (texto) são recuperadas
    pg.evaluate("__E.abrirEstudo('ur'); __E.concluirEstudo(__T.CAP)")
    assert pg.evaluate("__T.versDue().length") == 0
    assert pg.evaluate("(() => { const r = Date.now; Date.now = () => r() + 864e5 + 1000; const n = __T.versDue().length; Date.now = r; return n; })()") == 1, 'versículo não volta'
    pg.evaluate("__T.S.rev.ur = {n: 0, t: '2026-01-01'}; save()"); pg.reload()
    assert pg.evaluate("__T.versDue().length") == 1, 'data antiga não recuperada'
    # exercícios continuam resolvidos; refazer limpa
    pg.evaluate("__E.abrirEstudo('chamado')")
    ex = pg.locator('#estBody .ex[data-certo]').first; certo = ex.get_attribute('data-certo')
    ex.locator(f'.exop:not([data-i="{certo}"])').first.click(); ex.locator(f'.exop[data-i="{certo}"]').click()
    o = pg.locator('#estBody .ex.ordem').first; n = int(o.get_attribute('data-n'))
    for i in range(n): o.locator(f'.exop[data-i="{i}"]').click()
    ordem = o.locator('li').all_inner_texts()
    pg.reload(); pg.evaluate("__E.abrirEstudo('chamado')")
    assert pg.locator('#estBody .ex.feito').count() == 2 and o.locator('li').all_inner_texts() == ordem and ex.locator('.exop.ok').count() == 1
    assert pg.evaluate("[__T.corrida.ok, __T.corrida.tot]") == [1, 2], 'erros anteriores esquecidos'
    pg.click('#eRefaz'); assert pg.locator('#estBody .ex.feito').count() == 0 and not pg.is_visible('#eRefaz')
    # narração: a cena inteira, na ordem; parar; sair do estudo cala
    pg.click('.ouvir >> nth=0'); pg.wait_for_timeout(400)
    esp = pg.evaluate("__T.CAP.scenes[0].beats.filter(b => b.nar || b.t).map(b => b.nar || b.who + ': ' + b.t)")
    assert pg.evaluate("__ditas") == esp and pg.inner_text('.ouvir >> nth=0') == 'Ouvir'
    pg.evaluate("__ditas.length = 0"); pg.evaluate("document.querySelector('.ouvir').click(); __T.openMenu()"); pg.wait_for_timeout(200)
    assert pg.evaluate("__ditas.length") == 1, 'continuou falando fora do estudo'
    pg.evaluate("__ditas.length = 0; __T.S.opts.tts = true; __E.abrirEstudo('chamado')"); pg.wait_for_timeout(900)
    assert pg.evaluate("__ditas.length") == pg.evaluate("__T.CAP.scenes.flatMap(s => s.beats.filter(b => b.nar || b.t)).length"), 'opção não narrou o estudo'
    # falha ao salvar
    pg.evaluate("__E.abrirEstudo('chamado'); window.__o = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new DOMException('cheio', 'QuotaExceededError'); }; 0")
    pg.fill('#cad0', 'nota'); assert pg.is_visible('#avisoSalvar') and pg.evaluate("document.querySelector('#avisoSalvar').getBoundingClientRect().right <= innerWidth")
    pg.evaluate("Storage.prototype.setItem = __o; 0"); pg.fill('#cad0', 'nota 2'); assert pg.locator('#avisoSalvar').count() == 0
    # sem o modo Criança
    pg.evaluate("openOptions(false)"); assert 'Criança' not in pg.inner_text('#mcard')
    # 22h em Brasília ainda é o mesmo dia
    pg.clock.install(time='2026-12-23T01:00:00Z'); pg.reload(); assert pg.evaluate("hoje()") == '2026-12-22'
    assert not errs, errs; b.close()
print('SALVOS OK')
