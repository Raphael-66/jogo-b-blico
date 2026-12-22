"""Testa a busca dos estudos e a abertura sem internet com troca de versão.
Uso: python3 -I tests/busca.py <pasta-do-jogo>"""
import sys, pathlib, shutil, tempfile, threading, functools, http.server
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve(); tmp = pathlib.Path(tempfile.mkdtemp()) / 'app'
shutil.copytree(root, tmp, ignore=shutil.ignore_patterns('.git', 'tests', 'docs'))
pedidos = []
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pedidos.append(self.path)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(tmp))); threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 360, 'height': 640}); pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.goto(url)
    pg.evaluate("BUSCA.prepara().then(() => 1)")
    ids = lambda q: pg.evaluate("q => BUSCA.procura(q).map(x => x.c.ref)", q)
    assert ids('Gn 22')[0] == 'Gn 22' and ids('salmo 23')[0] == 'Sl 23–24' and ids('1 samuel 17')[0] == '1Sm 17', 'passagem'
    assert ids('isaias 53') == ['Is 52:13 – 53:12'] and len(ids('salmos 119')) == 2, 'capítulo dentro da faixa'
    assert ids('PERDAO') == ids('perdão') and len(ids('perdão')) > 20, 'acentos'
    assert ids('Golias')[0] == '1Sm 17' and ids('xyzzy') == [], 'palavra'
    pg.click('#bNew'); pg.fill('#bBusca', 'perdão'); pg.wait_for_selector('.achado mark')
    assert not pg.is_visible('#eras') and pg.evaluate("document.querySelector('#menu').scrollWidth <= innerWidth"), 'lista por baixo dos resultados'
    pg.go_back(); pg.wait_for_timeout(150); assert pg.is_visible('#eras') and pg.input_value('#bBusca') == '', 'voltar não limpou a busca'
    pg.fill('#bBusca', 'Gn 22'); pg.wait_for_selector('.achado'); pg.click('.achado'); pg.wait_for_selector('#eFim', state='attached')
    assert 'Moriá' in pg.inner_text('#estTit')
    # versão guardada no aparelho
    pg.evaluate("navigator.serviceWorker.ready.then(() => 1)"); pg.goto(url); pg.wait_for_function("navigator.serviceWorker.controller"); pg.wait_for_timeout(300)
    pedidos.clear(); pg.goto(url); pg.wait_for_selector('#bNew'); pg.wait_for_timeout(300)
    assert len([x for x in pedidos if '.js' in x and 'sw.js' not in x]) == 0, ('abriu pela rede', pedidos[:5])
    pg.goto(url + 'privacidade.html'); assert 'Política de privacidade' in pg.inner_text('h1'), 'a política abriu a tela do app'
    pg.goto(url); pg.wait_for_selector('#bNew'); v = pg.evaluate("__T.VERSAO")
    for f in ('index.html', 'sw.js', 'js/motor.js'): q = tmp / f; q.write_text(q.read_text().replace(v, '9.9.9'))
    pg.goto(url); pg.wait_for_function("window.__T && __T.VERSAO === '9.9.9'", timeout=20000)   # a tela inicial se atualiza sozinha
    ctx.set_offline(True); pg.goto(url); pg.wait_for_selector('#bNew'); assert pg.evaluate("__T.VERSAO") == '9.9.9'; pg.click('#bNew'); pg.wait_for_selector('.capcard.prox')
    assert not errs, errs[:3]; b.close()
srv.shutdown(); shutil.rmtree(tmp.parent)
print('BUSCA E VERSÃO GUARDADA OK')
