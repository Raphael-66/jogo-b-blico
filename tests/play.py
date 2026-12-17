"""Joga todos os capítulos (motor de cenas e auditoria dos dados), com toques reais, audita a fidelidade e testa o modo offline.
Uso: python3 -I tests/play.py <pasta-do-jogo> <pasta-de-prints> [prints 0/1]"""
import sys, pathlib, subprocess, time, socket
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve()
out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
shots = (sys.argv[3] != '0') if len(sys.argv) > 3 else True
html = (root / 'index.html').as_uri()
errors = []
FALANTES = ['Maria','Malaquias','Ageu','Sofonias','Habacuque','Naum','Miqueias','Jonas','Obadias','Amós','Joel','Oseias','Nabucodonosor','Daniel','Ezequiel','Baruque','Jeremias','O amado','A esposa','O Pregador','A mãe de Lemuel','Agur','A Sabedoria','O pai','Os exilados','Etã','Hemã','Asafe','Os filhos de Corá','O acusador','A mulher de Jó','Elifaz','Bildade','Zofar','Harbona','Memucã','Ester','Mardoqueu','Hamã','Assuero','Zeres','Neemias','Artaxerxes','Sambalate','Tobias','Os pobres','Semaías','Zorobabel','Esdras','Secanias','Zacarias','Amazias','Obede','Ciro','Amasai','Jabez','Abias','Asa','Azarias','Hanani','Jaaziel','Hulda','Isaías','Ezequias','Rabsaqué','Hilquias','Josias','O rei Joás','Jeú','O filho do profeta','Hazael','A menina','A sunamita','Eliseu','Os servos de Naamã','Naamã','Elias','Acabe','O homem de Deus','Jeroboão','O profeta','Nabote','A viúva','Micaías','Josafá','Roboão','Os anciãos','Salomão','A outra mulher','A mãe do menino','A rainha de Sabá','Aías','Joabe','Natã','Urias','Itai','O amalequita','Abner','Mefibosete','Golias','Davi','Abisai','Abigail','Nabal','Saul','Jônatas','Jessé','O escudeiro','Elcana','Ana','Eli','Samuel','O mensageiro','A mulher de Fineias','Os filisteus','Os anciãos de Israel','A mãe de Mica','O levita','Os danitas','Manoá','A mulher de Manoá','Os homens de Judá','Dalila','Joás','Os efraimitas','O midianita','Os anciãos de Gileade','Adoni-Bezeque','Jael','O Príncipe do exército do Senhor','Acsa','Fineias','Os filhos de Rúben e de Gade','A irmã do menino','Os egípcios','Moisés','Arão','Miriã','A filha de Faraó','Os oficiais','Os filhos de Israel','O povo','As parteiras','Moisés e Arão','Os magos','O hebreu','O copeiro','Labão','Lia','O homem','Rebeca','Esaú','O servo','Labão e Betuel','Deus','O Anjo do Senhor','O Anjo de Deus','Agar','Abraão','Sara','Isaque','Os anjos','O Senhor','Abrão','Sarai','Ló','Faraó','José','Jacó','Israel','Os irmãos','Rúben','Judá','Um homem','Melquisedeque','O rei de Sodoma','Os espias','Calebe','Josué e Calebe','O Senhor Deus','A serpente','Adão','Eva','Caim','Jó','Eliú','Os homens','Raabe','Josué','Gideão','Sansão','Rute','Noemi','Boaz','As mulheres','Corá','A jumenta','Balaão','Balaque','Os levitas','Acã','Os gibeonitas','Débora','Baraque','Mica','Jefté','A filha de Jefté','Eúde','Abimeleque','Jotão','Os segadores','O remidor','Os anciãos e o povo','Jesus','Pedro','Os servos de Faraó','Jetro','Os artesãos']

AUDIT = """(ok) => { const bad=[]; const okS=new Set(ok); const refRe=/^(\\d?[A-ZÊa-zçãõéó]+) \\d+:\\d+/;
  for(const c of __T.CAPS){ for(const sc of c.scenes){ for(const b of sc.beats){
      if((b.nar||b.t) && !refRe.test(b.ref||'')) bad.push(c.id+': sem ref '+(b.nar||b.t).slice(0,30));
      if(b.who && !okS.has(b.who)) bad.push(c.id+': falante '+b.who);
      if(b.game==='map' && b.note && !c.notes[b.note]) bad.push(c.id+': nota do mapa '+b.note);
      if(b.game==='texto' && b.ops.length<3) bad.push(c.id+': texto com poucas opções');
      if(b.game==='versiculo' && b.v.split(' ').length>18) bad.push(c.id+': versículo longo demais para citação');
    }
    if((sc.hot||[]).length && !sc.beats.some(b=>b.explore)) bad.push(c.id+': cena com pontos e sem exploração');
    for(const h of sc.hot||[]){ if(!c.notes[h.n]) bad.push(c.id+': registro faltando '+h.n); if(h.y<190||h.y>330||h.x<60||h.x>340) bad.push(c.id+': ponto fora da faixa '+h.n); }
  }
  for(const k in c.notes){ const n=c.notes[k];
    if(!c.scenes.some(sc=>(sc.hot||[]).some(h=>h.n===k)) && !c.scenes.some(sc=>sc.beats.some(b=>b.note===k||(b.hotAdd||[]).some(h=>h.n===k)))) bad.push(c.id+': nota inalcançável '+k); if(!n.src||!n.p.length||!['hist','teo'].includes(n.tipo)) bad.push(c.id+': nota incompleta '+k);
    if(/Institutas|app de teologia/.test(n.src)) bad.push(c.id+': fonte sem página '+k); }
  if(c.events.length<5) bad.push(c.id+': linha do tempo curta');
  for(const sc of c.scenes){ if(!sc.place) continue; let f={...(sc.flags||{})}; const chk=()=>{ const h=ARTE.BG[sc.bg](f);
      for(const m of h.matchAll(/data-pp="anon-([a-z]+)"/g)) if(!['trader','egy'].includes(m[1])) bad.push(c.id+': pessoa sem nome em '+sc.ref+' ('+m[1]+')'); };
    chk(); for(const b of sc.beats) if(b.set){ Object.assign(f,b.set); chk(); } }
  for(const sc of c.scenes) sc.beats.forEach((b,i)=>{ if(b.game==='lacuna'){ for(const k of [false,true]) if(!__T.fonteLacuna(sc.beats,i,b.w,k)) bad.push(c.id+': lacuna sem fonte '+b.w); if(b.ops.length<2) bad.push(c.id+': lacuna com poucas opções'); }
    if(b.game==='rota' && (b.refs.length!==b.stops.length || b.tips.length!==b.stops.length || b.legs.length!==b.stops.length-1)) bad.push(c.id+': rota incompleta'); });
  { let w=0, run=0, maxRun=0; const W=t=>t.trim().split(/\\s+/).length;
    for(const sc of c.scenes) for(const b of sc.beats){ const t=b.nar||b.t; if(t){ w+=W(t); run+=W(t); maxRun=Math.max(maxRun,run); } if(b.game && __T.decisoes({scenes:[{beats:[b]}]})) run=0; }
    if(w/__T.decisoes(c) > 40) bad.push(c.id+': ritmo '+(w/__T.decisoes(c)).toFixed(1)+' palavras por decisão (máx. 40)');
    if(maxRun > 150) bad.push(c.id+': '+maxRun+' palavras sem decisão (máx. 150)'); }
  if(__T.decisoes(c) < 5) bad.push(c.id+': só '+__T.decisoes(c)+' decisões');
  if(!c.versiculo || !c.promessa || !c.conversa || c.conversa.length<3) bad.push(c.id+': falta versículo, promessa ou conversa');
  } return bad; }"""

def play_game(pg, cid):
    g = pg.evaluate("__T.game.kind"); gb = pg.evaluate("__T.game.b"); kid = pg.evaluate("__T.S.opts.modo") == 'crianca'
    if g == 'map':
        others = pg.eval_on_selector_all('.place-pt', 'els => els.map(e => e.dataset.p)')
        wrong = [o for o in others if o not in (gb['to'], gb['at'])][0]
        pg.click(f'.place-pt[data-p="{wrong}"] circle >> nth=-1', force=True); pg.wait_for_timeout(30)
        assert pg.evaluate("__T.game.err") == 1
        pg.click(f'.place-pt[data-p="{gb["to"]}"] circle >> nth=-1', force=True); pg.wait_for_timeout(30)
        if gb.get('note'): pg.click('#bRead'); pg.click('#modal [data-close]')
    elif g == 'altar':
        for i in range(6): pg.click('.stone', force=True); pg.wait_for_timeout(15)
    elif g == 'direcoes':
        for d in ['norte','sul','oriente','ocidente']: pg.click(f'.dir[data-d="{d}"]', force=True); pg.wait_for_timeout(15)
    elif g == 'sheaves':
        for i in range(11): pg.click(f'.sheaf[data-s="{i}"]', force=True); pg.wait_for_timeout(10)
        pg.wait_for_timeout(1300); return
    elif g == 'stars':
        for i in range(13): pg.click(f'.bowable[data-i="{i}"]', force=True); pg.wait_for_timeout(10)
        pg.wait_for_timeout(1400); return
    elif g == 'estrelas':
        pg.eval_on_selector_all('.st', 'els => els.slice(0, 12).forEach(e => e.dispatchEvent(new MouseEvent("click", {bubbles: true})))')
    elif g == 'achar':
        pg.mouse.click(30, 120); pg.wait_for_timeout(30)
        assert pg.evaluate("__T.game.err") == 1
        pg.eval_on_selector('.alvo', 'e => e.dispatchEvent(new MouseEvent("click", {bubbles: true}))')
    elif g == 'texto':
        right = gb['ops'][0]
        btns = pg.eval_on_selector_all('.opbtn', 'els => els.map(e => e.textContent)')
        assert len(btns) == (3 if kid else len(gb['ops'])), btns
        w = [i for i, t in enumerate(btns) if t != right][0]
        pg.click(f'.opbtn[data-i="{w}"]'); pg.wait_for_timeout(480)
        assert pg.evaluate("__T.game.err") == 1
        r = [i for i, t in enumerate(pg.eval_on_selector_all('.opbtn', 'els => els.map(e => e.textContent)')) if t == right][0]
        pg.click(f'.opbtn[data-i="{r}"]')
    elif g == 'quem':
        for k, it in enumerate(gb['items']):
            if k == 0:
                w = [o for o in gb['ops'] if o != it['who']][0]
                pg.click(f'.chipbtn[data-o="{w}"]'); pg.wait_for_timeout(430)
            pg.click(f'.chipbtn[data-o="{it["who"]}"]'); pg.wait_for_timeout(20)
    elif g in ('classificar', 'arvore'):
        if g == 'classificar':
            for it in gb['items']: pg.click(f'.chipbtn[data-c="{it["c"]}"]'); pg.wait_for_timeout(20)
        else:
            for n in gb['nodes']:
                if n.get('fixed'): continue
                pg.click(f'.chipbtn[data-o="{n["ans"]}"]'); pg.wait_for_timeout(20)
    elif g == 'versiculo':
        words = gb['v'].split(' '); pos = len(words)//3 if kid else 0
        first = True
        while pos < len(words):
            chips = pg.eval_on_selector_all('#extra .chipbtn', 'els => els.map(e => [e.dataset.j, e.textContent])')
            if first:
                bad = [j for j, t in chips if t != words[pos]]
                if bad: pg.click(f'#extra .chipbtn[data-j="{bad[0]}"]'); pg.wait_for_timeout(380)
                first = False; continue
            j = [j for j, t in chips if t == words[pos]][0]
            pg.click(f'#extra .chipbtn[data-j="{j}"]'); pos += 1; pg.wait_for_timeout(10)
    elif g == 'objetos':
        pg.click('#bChk'); assert pg.evaluate("__T.game.err") == 1
        chips = pg.eval_on_selector_all('#extra .chipbtn', 'els => els.map(e => [e.dataset.j, e.textContent])')
        oks = {o['t'] for o in gb['items'] if o['ok']}
        for j, t in chips:
            if t in oks: pg.click(f'#extra .chipbtn[data-j="{j}"]'); pg.wait_for_timeout(10)
        pg.click('#bChk')
    elif g == 'lacuna':
        chips = pg.eval_on_selector_all('#extra .chipbtn', 'els => els.map(e => [e.dataset.i, e.textContent])')
        assert len(chips) == 1 + len(gb['ops']), chips
        w = [i for i, t in chips if t != gb['w']][0]
        pg.click(f'#extra .chipbtn[data-i="{w}"]'); pg.wait_for_timeout(470)
        assert pg.evaluate("__T.game.err") == 1
        r = [i for i, t in chips if t == gb['w']][0]
        pg.click(f'#extra .chipbtn[data-i="{r}"]')
        assert pg.evaluate("document.querySelectorAll('#txt .lac.ok').length") == 1
    elif g == 'ordem':
        for k, item in enumerate(gb['items']):
            btns = pg.eval_on_selector_all('#extra .opbtn', 'els => els.map(e => [e.dataset.j, e.textContent])')
            if k == 0:
                w = [j for j, t in btns if t != item][0]
                pg.click(f'#extra .opbtn[data-j="{w}"]'); pg.wait_for_timeout(470)
                assert pg.evaluate("__T.game.err") == 1
                btns = pg.eval_on_selector_all('#extra .opbtn', 'els => els.map(e => [e.dataset.j, e.textContent])')
            j = [j for j, t in btns if t == item][0]
            pg.click(f'#extra .opbtn[data-j="{j}"]'); pg.wait_for_timeout(15)
        assert pg.evaluate("document.querySelectorAll('.board.ordem li.ok').length") == len(gb['items'])
    elif g == 'rota':
        pg.click(f'.place-pt[data-p="{gb["stops"][1]}"] circle >> nth=-1', force=True); pg.wait_for_timeout(30)
        assert pg.evaluate("__T.game.err") == 1
        for st in gb['stops']:
            pg.click(f'.place-pt[data-p="{st}"] circle >> nth=-1', force=True); pg.wait_for_timeout(30)
    else:
        raise AssertionError('minijogo desconhecido ' + g)
    if shots and g in ('lacuna','ordem','rota','achar','texto','quem','versiculo','objetos','estrelas','classificar','arvore'):
        p = out / f'jogo_{g}.png'
        if not p.exists(): pg.screenshot(path=str(p))
    pg.click('#bOn')

def play_all(pg, modo, prints):
    pg.evaluate(f"__T.S.opts.modo='{modo}'")
    for cid in pg.evaluate("__T.CAPS.map(c=>c.id)"):
        pg.evaluate(f"__T.goCap('{cid}',0)")
        last, guard = -1, 0
        while guard < 900:
            guard += 1
            if pg.evaluate("document.querySelector('#end').classList.contains('on')"): break
            sc = pg.evaluate("__T.S.scene"); mode = pg.evaluate("__T.mode")
            if sc != last:
                pg.wait_for_timeout(80)
                if prints: pg.screenshot(path=str(out / f"{cid}_{sc+1:02d}.png"))
                r = pg.evaluate("({sw:document.documentElement.scrollWidth, iw:innerWidth})"); assert r['sw'] <= r['iw'], r
                last = sc
            if mode == 'explore':
                ov = pg.evaluate("""() => { const r=[...document.querySelectorAll('.hot .lab')].map(e=>e.getBoundingClientRect()); let n=0;
                  for(let i=0;i<r.length;i++) for(let j=i+1;j<r.length;j++){ const a=r[i], b=r[j]; if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom) n++; } return n; }""")
                assert ov == 0, (cid, sc, 'rótulos sobrepostos')
                for h in pg.eval_on_selector_all('[data-hot]', 'els => els.map(e => e.dataset.hot)'):
                    pg.click(f'[data-hot="{h}"] .dot', force=True); pg.wait_for_timeout(30)
                    pg.click('#modal [data-close]')
                pg.click('#bGo')
            elif mode == 'game':
                try: play_game(pg, cid)
                except Exception: print("FALHOU no jogo de", cid, pg.evaluate("__T.game.kind"), pg.evaluate("JSON.stringify(__T.game.b).slice(0,160)")); raise
            else:
                pg.click('#dlg'); pg.wait_for_timeout(8)
                if pg.evaluate("__T.mode") == 'say' and pg.evaluate("document.querySelector('#next').style.display") == 'block':
                    pg.click('#dlg')
        assert pg.evaluate("document.querySelector('#end').classList.contains('on')"), cid
        n = pg.evaluate("document.querySelectorAll('#tl button').length")
        pg.click('#tl [data-e="1"]', force=True)
        for i in range(n): pg.click(f'#tl [data-e="{i}"]', force=True)
        assert 'Muito bem' in pg.inner_text('#tlMsg')
        order = pg.eval_on_selector_all('#tl button', 'els => els.map(e => +e.dataset.e)'); assert order == sorted(order), order
        found = pg.evaluate("__T.S.notes[__T.CAP.id].filter(k => !(__T.S.opts.modo==='crianca' && __T.CAP.notes[k].estudo)).length")
        allk = pg.evaluate("Object.keys(__T.CAP.notes).filter(k => !(__T.S.opts.modo==='crianca' && __T.CAP.notes[k].estudo)).length")
        assert found == allk, (cid, modo, found, allk)
        assert pg.is_visible('#endExtra .prom') and pg.is_visible('#endExtra .conv')
        assert pg.is_visible('#endExtra .atenta') and pg.is_visible('#endExtra .gancho'), 'fim sem leitura atenta ou gancho'
        st = pg.evaluate("__T.S.stats[__T.CAP.id]"); assert st['tot'] == pg.evaluate("__T.decisoes(__T.CAP)") and 0 <= st['ok'] <= st['tot'], st
        if prints: pg.screenshot(path=str(out / f'{cid}_fim.png'))
        print(modo, cid, 'ok', found, 'notas,', pg.evaluate(f"__T.decisoes(__T.CAPS.find(c=>c.id==='{cid}'))"), 'decisões')

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    pg.route("http*://**", lambda r: r.fulfill(status=200, content_type='application/json', body='{"success":"true"}') if 'formsubmit.co' in r.request.url else r.abort())
    pg.add_init_script("window.open = () => ({}); navigator.share = undefined; const _f = window.fetch; window.fetch = (u, o) => String(u).includes('formsubmit.co') ? Promise.resolve(new Response('{\"success\":\"true\"}', {status: 200, headers: {'Content-Type': 'application/json'}})) : _f(u, o);")  # o envio da avaliação não sai para a rede (nem o preflight)  # o macaco não abre WhatsApp nem a folha de compartilhar
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(html); pg.evaluate("localStorage.clear()"); pg.reload()
    assert not pg.is_visible('#bContinue')
    if shots: pg.screenshot(path=str(out / '00_titulo.png'))
    audit = pg.evaluate(AUDIT, FALANTES); assert not audit, audit
    # primeira vez: 1 toque até jogar, com dica de toque; versículo do dia na tela inicial
    assert pg.inner_text('#vDia').strip(), 'sem versículo do dia'
    pg.click('#bNew'); pg.wait_for_timeout(150); assert pg.is_visible('#menu'), 'Estudos não abriu a lista'
    pg.click('#eras .capcard.prox'); pg.wait_for_timeout(150)
    assert pg.evaluate("__T.CAP && __T.CAP.id") == 'criacao' and pg.is_visible('#estudo'), 'primeira vez não abriu o estudo 1'
    pg.evaluate("localStorage.clear()"); pg.reload()
    pg.evaluate("__T.S.opts.calm = true; __T.S.opts._calm = true; document.querySelector('#app').classList.add('calm')")
    play_all(pg, 'estudo', shots)
    pass  # o modo Criança saiu na versão 0.10.0
    # menu, versículos, modo
    pg.evaluate("__T.openMenu()"); 
    if shots: pg.screenshot(path=str(out / '00_menu.png'), full_page=True)
    pg.click('#bVers'); assert pg.locator('#mcard p').count() == pg.evaluate("__T.CAPS.length"); 
    if shots: pg.screenshot(path=str(out / '00_versiculos.png'))
    # treino de versículos (revisão espaçada)
    pg.evaluate("__T.S.rev = {}")
    pg.click('#modal [data-close]'); pg.click('#bVers'); pg.click('#bTreino')
    cap = pg.evaluate("__T.versDue()[0]"); words = cap['versiculo']['v'].split(' '); pos = len(words)//3 if pg.evaluate("__T.S.opts.modo")=='crianca' else 0
    while pos < len(words):
        chips = pg.eval_on_selector_all('#mcard [data-j]', 'els => els.map(e => [e.dataset.j, e.textContent])')
        j = [j for j, t in chips if t == words[pos]][0]; pg.click(f'#mcard [data-j="{j}"]'); pos += 1
    assert pg.evaluate(f"__T.S.rev['{cap['id']}'].n") == 1, 'revisão não registrada'
    if shots: pg.screenshot(path=str(out / '00_treino.png'))
    pg.click('#modal [data-close]') if pg.is_visible('#modal [data-close]') else None
    # som: todos os temas tocam sem erro
    bad = pg.evaluate("""() => { const out = []; try { initAudio(); } catch(e) { return ['init: ' + e.message]; }
      for(const k of Object.keys(CUES)) { try { setCue(k); for(let i = 0; i < 40; i++) tick(); } catch(e) { out.push(k + ': ' + e.message); } }
      setCue(null); return out; }""")
    assert not bad, bad
    print('temas de música:', pg.evaluate("Object.keys(CUES).length"), 'sem erro')
    # salvar / continuar / save corrompido
    pg.evaluate("__T.S.done={}; __T.goCap('chamado',1)"); pg.reload()
    assert pg.is_visible('#bContinue'); pg.click('#bContinue')
    assert pg.evaluate("__T.CAP.id") == 'chamado' and pg.is_visible('#estudo')
    pg.evaluate("localStorage.setItem('jogobiblico.v2','{{{ruim')"); pg.reload(); assert not pg.is_visible('#bContinue')
    pg.evaluate("localStorage.setItem('jogobiblico.v2', JSON.stringify({started:true,cap:'inexistente',scene:-4,opts:{modo:'crianca'}}))"); pg.reload()
    assert pg.evaluate("__T.S.opts.modo") == 'estudo'
    pg.click('#bNew'); assert pg.is_visible('#menu')
    # monkey: 600 toques aleatórios no capítulo de Melquisedeque
    import random; rnd = random.Random(7)
    pg.evaluate("__T.goCap('melquisedeque',0)")
    for i in range(600):
        els = pg.eval_on_selector_all('button:visible, [data-hot], .place-pt, #dlg', 'els => els.length')
        if els == 0: break
        k = rnd.randrange(els)
        try: pg.locator('button:visible, [data-hot], .place-pt, #dlg').nth(k).click(force=True, timeout=500)
        except Exception: pass
        if pg.evaluate("document.querySelector('#modal').classList.contains('on')") and rnd.random() < .7:
            try: pg.click('#modal [data-close]', timeout=500)
            except Exception: pass
    b.close()

# offline de verdade: servidor local, service worker, rede cortada
port = (lambda s: (s.bind(('127.0.0.1', 0)), s.getsockname()[1], s.close())[1])(socket.socket())
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=str(root), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 390, 'height': 844}); pg = ctx.new_page()
        pg.on('pageerror', lambda e: errors.append('offline: ' + str(e)))
        pg.goto(f'http://127.0.0.1:{port}/'); pg.evaluate("navigator.serviceWorker.ready.then(()=>1)"); pg.wait_for_timeout(800)
        pg.reload(); pg.wait_for_timeout(300)
        ctx.set_offline(True); pg.reload(); pg.wait_for_timeout(300)
        assert pg.is_visible('#bNew'), 'não abriu offline'
        pg.evaluate("__T.goCap('alianca',0)"); assert pg.evaluate("__T.CAP.id") == 'alianca'
        print('offline ok')
        b.close()
finally:
    srv.terminate()
print('erros no console:', errors); assert not errors
print('TUDO OK')
