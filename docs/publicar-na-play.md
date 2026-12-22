# Publicar na Google Play (guia e decisões)

Situação conferida em 22/12/2026. As regras da Play mudam: confirme no Play Console antes de enviar.

## Bloqueios: resolver antes de publicar

- [ ] **Autorização da ARC.** A ARC traz aviso de direitos da Sociedade Bíblica do Brasil. O app tem cerca de 4.150 falas (103 mil palavras) que citam a ARC ou a seguem de perto. Pedido pronto para enviar: `docs/pedido-sbb.md`. Enquanto não houver resposta por escrito, não publicar na loja.
- [ ] **E-mail das avaliações.** O endereço pessoal do autor está em `EMAIL_AVALIACOES` (js/avaliacao.js), num repositório público. O FormSubmit oferece um código para usar no lugar do endereço: pegue-o com o serviço e troque a constante (e o teste `tests/avaliacao.py`). O endereço antigo continua no histórico do Git.
- [ ] **Contato da política.** `privacidade.html` usa a página pública de pedidos do GitHub. Para a loja, é melhor um e-mail só do aplicativo.

## Decisões que são do Raphael

- [ ] **Modelo de negócio.** Recomendação: gratuito, sem anúncios e sem compras.
- [ ] **Público-alvo declarado.** O app é para adolescentes e adultos. Declarar qualquer faixa abaixo de 18 traz exigências extras: leia a política de Famílias e as regras do ECA Digital antes de escolher. Recomendação para o primeiro envio: declarar 18+ só se o app de fato não for divulgado a menores; se for usado com adolescentes, declarar isso e cumprir as exigências.
- [ ] **Conta de desenvolvedor.** Contas pessoais criadas depois de 13/11/2023 precisam de teste fechado com pelo menos 12 testadores inscritos por 14 dias seguidos antes da produção.

## O que o app já cumpre

- Sem cadastro, anúncios, compras ou ferramentas de análise. Progresso e caderno ficam só no aparelho.
- Política de privacidade em https://raphael-66.github.io/jogo-b-blico/privacidade.html (depois de publicada na `main`), com link em Opções e na avaliação.
- Apagar os dados do aparelho em Opções.
- A avaliação é opcional e não pede nome, e-mail, telefone nem idade.
- Funciona sem internet depois da primeira visita e tem manifesto instalável.

## Segurança dos dados no Play Console

**Não marcar "nenhum dado coletado"**: a avaliação sai do aparelho. Ponto de partida para o formulário, a confirmar com as definições da Play:

| Pergunta | Resposta |
| --- | --- |
| Coleta dados? | Sim, só se a pessoa enviar a avaliação |
| Tipos | Outros conteúdos gerados pelo usuário (respostas e textos); interações no app (tempo, acertos e erros) |
| Obrigatório? | Não, opcional |
| Finalidade | Melhorar o aplicativo (análise) |
| Compartilha? | Passa pelo FormSubmit, que entrega o e-mail; confirmar se conta como prestador de serviço |
| Criptografado no envio? | Sim, HTTPS |
| Pode pedir exclusão? | Sim, pelo contato da política |

Alternativa mais simples: na versão da loja, desligar a avaliação por e-mail. Aí nada seria enviado pelo app.

## Caminho técnico: empacotar o PWA (TWA)

1. Publicar o site com HTTPS (GitHub Pages já serve).
2. Bubblewrap: `npx @bubblewrap/cli init --manifest https://raphael-66.github.io/jogo-b-blico/manifest.webmanifest` e depois `bubblewrap build`, que gera o `.aab`. Guarde a chave de assinatura fora do repositório.
3. Publicar o `assetlinks.json` na **raiz do domínio**: `https://raphael-66.github.io/.well-known/assetlinks.json`. A pasta deste projeto não serve; é preciso um repositório `raphael-66.github.io` (com `.nojekyll`) ou um domínio próprio. Sem isso, o app abre com a barra do navegador.
4. No Play Console: classificação de conteúdo, segurança dos dados, público-alvo e link da política.

## Ficha da loja

- **Título (até 30 caracteres):** Plenitude: estudo bíblico
- **Descrição curta (até 80):** Estudo bíblico da Criação a Belém, passagem por passagem. Sem anúncios.
- **Descrição:** Percorra o Antigo Testamento até o nascimento de Cristo em 617 estudos. Cada um tem quatro passos: observar o texto, interpretar, ver Cristo na passagem e aplicar. Leia registros de história e de teologia com a fonte, explore mapas, responda perguntas, escreva no seu caderno e guarde um versículo por estudo. Funciona sem internet depois da primeira abertura. Sem anúncios, sem compras e sem cadastro.
- Só citar a ARC na ficha depois da autorização.
- **Capturas sugeridas:** tela inicial; "O caminho" com as eras; uma cena com o texto; uma pergunta de interpretação; Cristo nesta passagem; o Atlas.
