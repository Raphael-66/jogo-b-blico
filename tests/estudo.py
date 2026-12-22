"""Testa o estudo bíblico interativo: os 22 estudos abrem sem erro, os exercícios respondem, o caderno salva
e exporta, o estudo conclui e pede avaliação, e nada passa da largura de 360 px.
Uso: python3 -I tests/estudo.py <pasta-do-jogo> [pasta-de-prints]"""
import sys, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve(); shots = sys.argv[2] if len(sys.argv) > 2 else None
if shots: pathlib.Path(shots).mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 360, 'height': 640}, device_scale_factor=2); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto((root / 'index.html').as_uri()); pg.evaluate("localStorage.clear(); window.__ex = null; navigator.share = async (o) => { window.__ex = o.text; }; 0")
    pg.reload(); pg.evaluate("window.__ex = null; navigator.share = async (o) => { window.__ex = o.text; }; window.fetch = async () => ({ok:true,status:200,json:async()=>({success:'true'})}); 0")
    if shots: pg.screenshot(path=f'{shots}/inicio.png')
    pg.click('#bNew'); pg.wait_for_selector('#menu.on'); assert pg.is_visible('#eras .capcard.prox'), 'menu sem o próximo estudo'
    assert pg.evaluate("document.querySelector('meta[name=versao]').content === __T.VERSAO"), 'meta versao diferente de VERSAO_JOGO'
    pg.click('#eras .capcard.prox'); pg.wait_for_selector('#estudo.on')
    assert pg.evaluate("__T.CAP.id") == 'criacao'
    if shots: pg.screenshot(path=f'{shots}/estudo-topo.png')
    caps = pg.evaluate("__T.CAPS.map(c => c.id)")
    for cid in caps:
        pg.evaluate(f"__E.abrirEstudo('{cid}')"); pg.wait_for_timeout(30)
        assert pg.evaluate("document.querySelector('#estBody').scrollWidth <= innerWidth"), cid + ': rolagem lateral'
        n = pg.evaluate("document.querySelectorAll('#estBody .ln').length"); assert n >= 4, (cid, n)
        nx = pg.evaluate("document.querySelectorAll('#estBody .ex').length"); assert nx >= 5, (cid, nx)
        assert pg.evaluate("[...document.querySelectorAll('.grav svg')].every(s => s.innerHTML.length > 100)"), cid + ': gravura vazia'
        e = pg.evaluate("__T.CAP.estudo || null")
        assert e and len(e['interpretar']) >= 3 and e.get('comparar') and e.get('cristo') and e.get('aplicar') and e.get('leitura'), cid + ': estudo incompleto'
        assert all(q.get('com') and (('ops' not in q) or len(q['ops']) >= 3) for q in e['interpretar']), cid + ': pergunta sem comentário'
        assert pg.evaluate("document.querySelectorAll('#p-int .ex').length") >= 4, cid
    # a resposta certa não pode se entregar pelo tamanho (passo Interpretar) nem o "complete" ficar logo abaixo do verso
    mc = pg.evaluate("__T.CAPS.flatMap(c => c.estudo.interpretar.filter(q => q.ops).map(q => q.ops))")
    longa = sum(len(o[0]) > max(map(len, o[1:])) for o in mc); assert longa / len(mc) < .4, ('resposta certa é a mais comprida', longa, len(mc))
    assert all(len(set(o)) == len(o) for o in mc), 'alternativas repetidas'
    assert pg.evaluate("__E.abrirEstudo('queda'), !document.querySelector('.cena .exq') || ![...document.querySelectorAll('.cena .exq')].some(e => /^(Complete|Quem disse)/.test(e.textContent))"), 'exercício de memória junto do verso'
    print(f'Interpretar: a certa é a mais comprida em {longa} de {len(mc)} perguntas')
    nfig = 0
    for cid in caps:
        pg.evaluate(f"__E.abrirEstudo('{cid}')"); nfig += pg.evaluate("document.querySelectorAll('details.reg .figg svg').length")
    assert nfig >= 40, nfig
    falta = pg.evaluate("Object.entries(ARTE.MAPS).flatMap(([m, M]) => Object.entries(M.places).filter(([k, v]) => !v.region && !LUGARES[k]).map(([k]) => m + ':' + k))")
    assert not falta, ('lugar sem cartão', falta)
    falta = pg.evaluate("FIG.todas().flatMap(k => [...FIG.desenha(k).matchAll(/data-info=\"([^\"]+)\"/g)].map(m => m[1])).filter(k => !DEUSES[k] && !OBJETOS[k])")
    assert not falta, ('figura sem cartão', falta)
    pg.evaluate("__E.abrirEstudo('ur')"); pg.wait_for_timeout(50)
    pg.locator('.atlas .place-pt[data-p="siquem"]').first.click(force=True); pg.wait_for_timeout(50)
    assert 'Siquém' in pg.inner_text('.atlas .lugar-info') and 'Na Bíblia' in pg.inner_text('.atlas .lugar-info')
    pg.evaluate("document.querySelector('details.reg[data-note=idolos]').open = true")
    pg.locator('details.reg[data-note=idolos] .figg [data-info="nanna"]').click(force=True); pg.wait_for_timeout(50)
    assert 'Nanna' in pg.inner_text('details.reg[data-note=idolos] .lugar-info')
    pg.evaluate("__E.abrirEstudo('pragas'); document.querySelector('details.reg[data-note=\"deuses-egito\"]').open = true")
    for k, nome in [('hapi','Nilo'),('ra','sol'),('apis','touro'),('heqet','rã')]:
        pg.locator(f'details.reg[data-note="deuses-egito"] .figg [data-info="{k}"]').click(force=True); pg.wait_for_timeout(30)
        assert nome in pg.inner_text('details.reg[data-note="deuses-egito"] .lugar-info'), k
    n_mk = pg.evaluate("Object.keys(MACKINTOSH).filter(k => !__T.CAPS.some(c => c.id === k))")
    assert not n_mk, ('Mackintosh para estudo inexistente', n_mk)
    pg.evaluate("__E.abrirEstudo('pascoa')"); assert pg.evaluate("document.querySelectorAll('#estBody .mack').length") == pg.evaluate("[].concat(MACKINTOSH.pascoa || []).length + [].concat(HENRY.pascoa || []).length + (IGREJA.pascoa || []).length")
    n_mh = pg.evaluate("Object.keys(HENRY).filter(k => !__T.CAPS.some(c => c.id === k))")
    assert not n_mh, ('Matthew Henry para estudo inexistente', n_mh)
    pg.evaluate("__E.abrirEstudo('aca')"); assert 'Matthew Henry' in pg.inner_text('#estBody .mack')
    bad_vz = pg.evaluate("Object.entries(IGREJA).flatMap(([k, v]) => [!__T.CAPS.some(c => c.id === k) ? 'estudo:' + k : null, ...v.map(q => !AUTORES[q.a] ? 'autor:' + k : (!q.t || !q.en || !q.src) ? 'campos:' + k : null)]).filter(Boolean)")
    assert not bad_vz, ('vozes com problema', bad_vz)
    vk = pg.evaluate("Object.keys(IGREJA)[0] || ''")
    if vk:
        pg.evaluate(f"__E.abrirEstudo('{vk}')"); assert pg.evaluate("document.querySelectorAll('#estBody #p-cri .mack').length") == pg.evaluate(f"IGREJA['{vk}'].length + [].concat(HENRY['{vk}'] || []).length + [].concat(MACKINTOSH['{vk}'] || []).length")
    print(len(caps), 'estudos abrem, todos com os quatro passos; desenhos nos registros:', nfig)
    # estudo completo do capítulo 2
    pg.evaluate("__E.abrirEstudo('chamado')"); pg.wait_for_timeout(50)
    exs = pg.evaluate("[...document.querySelectorAll('#estBody .ex:not(.ordem):not(.aberta):not(.comparar)')].map(e => e.dataset.ex)")
    for k, ex in enumerate(exs):
        sel = f'#estBody .ex[data-ex="{ex}"]'
        if k == 0:
            certo = pg.get_attribute(sel, 'data-certo')
            pg.click(f'{sel} .exop:not([data-i="{certo}"]) >> nth=0')
        certo = pg.get_attribute(sel, 'data-certo')
        pg.click(f'{sel} .exop[data-i="{certo}"]')
        assert pg.evaluate(f"!document.querySelector('{sel} .excom').hidden")
    ords = pg.evaluate("[...document.querySelectorAll('#estBody .ex.ordem')].map(e => e.dataset.ex)")
    for ex in ords:
        sel = f'#estBody .ex.ordem[data-ex="{ex}"]'; n = int(pg.get_attribute(sel, 'data-n'))
        for i in range(n): pg.click(f'{sel} .exop[data-i="{i}"]')
        assert pg.evaluate(f"document.querySelector('{sel}').classList.contains('feito')")
    pg.fill('#estBody .ex.aberta textarea >> nth=0', 'Em Cristo as nações são abençoadas.')
    pg.click('#estBody .ex.aberta .vercom >> nth=0'); assert pg.is_visible('#estBody .ex.aberta .excom >> nth=0')
    pg.fill('#cad0', 'Deixou a terra, a parentela e a casa do pai.')
    pg.click('#eExport'); pg.wait_for_timeout(100); t = pg.evaluate("window.__ex")
    assert 'Deixou a terra' in t and 'Em Cristo as nações' in t, t
    if shots:
        pg.evaluate("document.querySelector('#p-int').scrollIntoView()"); pg.screenshot(path=f'{shots}/estudo-interpretar.png')
        pg.evaluate("document.querySelector('#p-cri').scrollIntoView()"); pg.screenshot(path=f'{shots}/estudo-cristo.png')
    pg.click('#eFim'); pg.wait_for_timeout(200)
    st = pg.evaluate("__T.S.stats.chamado"); assert st and st['tot'] == len(exs) + len(ords) and st['ok'] == st['tot'] - 1, (st, len(exs))
    assert pg.evaluate("__T.S.done.chamado") and pg.is_visible('#avalia .box.aval')
    if shots: pg.screenshot(path=f'{shots}/estudo-fim.png')
    # salvo depois de recarregar; Continuar e voltar
    pg.reload(); pg.wait_for_timeout(300)
    assert pg.evaluate("__T.S.caderno.chamado[0]").startswith('Deixou')
    pg.click('#bContinue'); pg.wait_for_selector('#menu.on, #estudo.on')
    pg.evaluate("__E.abrirEstudo('ur')"); pg.go_back(); pg.wait_for_timeout(200)
    assert pg.evaluate("!!document.querySelector('#menu.on')"), 'voltar no estudo não foi ao menu'
    pg.evaluate("(() => { const d = document.querySelector('#menu details.era[data-ids*=\",lo,\"]'); if(d && !d.open) d.querySelector('summary').click(); })()"); pg.wait_for_timeout(100)
    pg.click('#menu .capcard[data-cap="lo"]'); pg.wait_for_selector('#estudo.on'); assert pg.evaluate("__T.CAP.id") == 'lo'
    assert not errs, errs
    print('ESTUDO OK'); b.close()
