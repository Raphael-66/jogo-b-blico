"""Testa o Atlas bíblico: abre pelo menu, percorre as eras e os dois mapas, toca em cada lugar (o cartão abre
com texto e fonte), faz o desafio de cada era (com um erro de propósito), confere o progresso salvo e que nada
passa da largura de 360 px. Uso: python3 -I tests/atlas.py <pasta-do-jogo>"""
import sys, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 360, 'height': 640}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto((root / 'index.html').as_uri()); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.click('#bNew'); pg.wait_for_selector('#menu.on'); pg.click('#bAtlas'); pg.wait_for_selector('#atlas.on')
    eras = pg.evaluate("__A.erasAtlas().map(e => e.id)"); assert len(eras) >= 9, eras
    for i, eid in enumerate(eras):
        pg.evaluate(f"__A.abrirAtlas({i})")
        e = pg.evaluate(f"__A.erasAtlas()[{i}]")
        assert len(e['tempo']) >= 5 and len(e['fatores']) >= 4 and e['cristo'] and len(e['desafio']) >= 3, eid
        for k in ['w', 't']:
            if k not in e['vista']: continue
            if pg.locator(f'[data-k="{k}"]').count(): pg.click(f'[data-k="{k}"]')
            pts = pg.evaluate("[...document.querySelectorAll('#atlSvg .place-pt')].map(g => g.dataset.p)")
            assert pts, (eid, k, 'mapa sem lugares')
            vb = [float(x) for x in pg.evaluate("document.querySelector('#atlSvg svg').getAttribute('viewBox')").split()]
            for pk in pts:
                cx = pg.evaluate(f"+document.querySelector('#atlSvg .place-pt[data-p=\"{pk}\"] circle').getAttribute('cx')")
                assert vb[0] <= cx <= vb[0] + vb[2], (eid, k, pk, 'fora do recorte')
                pg.locator(f'#atlSvg .place-pt[data-p="{pk}"]').first.dispatch_event('click')
                t = pg.evaluate("document.querySelector('#atlInfo').innerText")
                assert 'Na Bíblia' in t and len(t) > 60, (eid, pk, t)
        for alvo, q, m in e['desafio']:
            assert m in e['vista'], (eid, alvo, 'mapa do desafio não existe')
            assert any(p['k'] == alvo and m in p.get('m', 'w') for p in e['lugares']), (eid, alvo, 'alvo não aparece no mapa do desafio')
        pg.click('#atlDes')
        for n, (alvo, q, m) in enumerate(e['desafio']):
            outros = pg.evaluate(f"[...document.querySelectorAll('#atlSvg .place-pt')].map(g => g.dataset.p).filter(k => k !== '{alvo}')")
            if n == 0 and outros:
                pg.locator(f'#atlSvg .place-pt[data-p="{outros[0]}"]').first.dispatch_event('click')
                assert 'Ainda não' in pg.inner_text('#atlDesBox'), eid
            pg.locator(f'#atlSvg .place-pt[data-p="{alvo}"]').first.dispatch_event('click')
        assert 'concluído' in pg.inner_text('#atlDesBox'), eid
        assert pg.evaluate(f"!!__T.S.atlas['{eid}']"), eid
        assert pg.evaluate("document.querySelector('#atlas').scrollWidth <= innerWidth"), (eid + ': rolagem lateral', pg.evaluate("[innerWidth, document.querySelector('#atlas').scrollWidth, [...document.querySelectorAll('#atlBody > *, #atlDesBox *')].map(c=>c.className+':'+Math.round(c.getBoundingClientRect().right))]"))
    pg.evaluate("__T.voltar()"); assert pg.is_visible('#menu.on'), 'voltar do atlas não leva ao menu'
    assert not errs, errs
    print(f'{len(eras)} eras ok; ATLAS OK')
