"""Testa o formulário de avaliação do fim do capítulo: respostas, texto enviado, memória entre sessões e "Agora não".
Uso: python3 -I tests/avaliacao.py <pasta-do-jogo>"""
import pathlib, sys
from playwright.sync_api import sync_playwright
u=(pathlib.Path(sys.argv[1]).resolve()/'index.html').as_uri()
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':360,'height':640},device_scale_factor=2); errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(u); pg.evaluate("localStorage.clear(); window.__aberto=null; window.open = (x) => { window.__aberto = x; return {}; }")
    pg.evaluate("__T.goCap('jose-37',0); endChapter()"); pg.wait_for_timeout(300)
    assert pg.is_disabled('#avEnviar')
    for k,v in [('div','4'),('claro','mais ou menos'),('volta','sim'),('quem','adulto e criança'),('idade','7 a 9')]:
        pg.click(f'#avalia .chips[data-k="{k}"] [data-v="{v}"]')
    pg.fill('#av-historia','Os irmãos venderam José'); pg.fill('#av-chato','O mapa foi difícil')

    assert not pg.is_disabled('#avEnviar'); pg.click('#avEnviar'); pg.wait_for_timeout(200)
    url = pg.evaluate("window.__aberto"); import urllib.parse as up; txt = up.unquote(url.split('text=')[1])
    print(txt)
    a = pg.evaluate("__T.S.aval"); assert len(a)==1 and a[0]['enviada'] and a[0]['div']=='4', a
    pg.evaluate("location.reload()"); pg.wait_for_timeout(400)
    assert pg.evaluate("__T.S.aval.length")==1
    pg.evaluate("__T.goCap('ur',0); endChapter()"); pg.wait_for_timeout(200)
    assert pg.evaluate("document.querySelector('#avalia [data-k=idade] .sel').dataset.v")=='7 a 9'
    pg.click('#avPular'); assert pg.inner_html('#avalia')==''
    print('AVALIAÇÃO OK', errs); b.close()
