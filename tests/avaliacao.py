"""Testa o formulário de avaliação do fim do capítulo: respostas, envio por e-mail (FormSubmit, simulado),
avaliação guardada sem internet e enviada depois, memória entre sessões e "Agora não".
Uso: python3 -I tests/avaliacao.py <pasta-do-jogo>"""
import pathlib, sys, json
from playwright.sync_api import sync_playwright
u = (pathlib.Path(sys.argv[1]).resolve() / 'index.html').as_uri()
FALSO = """window.__envios = []; window.__rede = %s;
window.fetch = async (url, o) => { if(!window.__rede) throw new TypeError('sem rede');
  window.__envios.push({url, body: JSON.parse(o.body)});
  return {ok: true, status: 200, json: async () => ({success: 'true', message: 'The form was submitted successfully.'})}; }; 0;"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 360, 'height': 640}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(u); pg.evaluate("localStorage.clear()"); pg.evaluate(FALSO % 'true')
    pg.evaluate("__E.abrirEstudo('jose-37'); __E.concluirEstudo(__T.CAP)"); pg.wait_for_timeout(300)
    assert pg.is_disabled('#avEnviar')
    for k, v in [('div', '4'), ('aprendeu', 'sim'), ('claro', 'mais ou menos'), ('volta', 'sim'), ('quem', 'grupo')]:
        pg.click(f'#avalia .chips[data-k="{k}"] [data-v="{v}"]')
    pg.fill('#av-historia', 'Os irmãos venderam José'); pg.fill('#av-chato', 'O mapa foi difícil')
    pg.click('#avEnviar'); pg.wait_for_timeout(300)
    env = pg.evaluate("window.__envios")
    assert len(env) == 1 and env[0]['url'] == 'https://formsubmit.co/ajax/jraphael2505@gmail.com', env
    corpo = env[0]['body']; print(corpo['_subject']); print(corpo['avaliacao'])
    assert 'Os irmãos venderam José' in corpo['avaliacao'] and corpo['interesse'] == '4/5'
    assert 'enviada' in pg.inner_text('#avalia')
    assert pg.evaluate("__T.S.aval[0].enviada") is True
    # sem internet: fica guardada e sai depois sozinha
    pg.evaluate("window.__rede = false; __E.abrirEstudo('ur'); __E.concluirEstudo(__T.CAP)"); pg.wait_for_timeout(200)
    assert pg.evaluate("document.querySelector('#avalia [data-k=quem] .sel').dataset.v") == 'grupo'
    for k, v in [('div', '5'), ('aprendeu', 'um pouco'), ('claro', 'sim'), ('volta', 'talvez')]:
        pg.click(f'#avalia .chips[data-k="{k}"] [data-v="{v}"]')
    pg.click('#avEnviar'); pg.wait_for_timeout(300)
    assert 'guardada' in pg.inner_text('#avalia') and pg.evaluate("__T.S.aval[1].enviada") is not True
    pg.evaluate("window.__rede = true"); n = pg.evaluate("enviarPendentes()")
    assert n == 1 and pg.evaluate("__T.S.aval[1].enviada") is True and pg.evaluate("window.__envios.length") == 2
    # memória entre sessões e "Agora não"
    pg.evaluate("location.reload()"); pg.wait_for_timeout(400)
    assert pg.evaluate("__T.S.aval.length") == 2
    pg.evaluate("__E.abrirEstudo('ur'); __E.concluirEstudo(__T.CAP)"); pg.wait_for_timeout(200)
    pg.click('#avPular'); assert pg.inner_html('#avalia') == ''
    # privacidade: a idade não é pedida, a guardada por versões antigas some antes do envio, e tudo pode ser apagado
    assert 'idade' not in json.dumps(env).lower() and pg.locator('#avalia [data-k=idade]').count() == 0
    pg.evaluate("(() => { const d = JSON.parse(localStorage.getItem('jogobiblico.v2')); d.aval[0].idade = '13 a 17'; localStorage.setItem('jogobiblico.v2', JSON.stringify(d)); })()")
    pg.reload(); pg.wait_for_timeout(300); assert 'idade' not in pg.evaluate("localStorage.getItem('jogobiblico.v2')")
    pg.click('#bOpts'); assert pg.locator('#modal a[href="privacidade.html"]').count() == 1
    pg.click('#oApaga'); pg.click('#modal [data-close]'); assert pg.evaluate("!!localStorage.getItem('jogobiblico.v2')"), 'cancelar apagou'
    pg.click('#bOpts'); pg.click('#oApaga'); pg.click('#oApagaSim'); pg.wait_for_timeout(400)
    assert pg.evaluate("__T.S.aval.length") == 0 and not pg.evaluate("localStorage.getItem('jogobiblico.v2')")
    assert not errs, errs
    print('AVALIAÇÃO OK'); b.close()
