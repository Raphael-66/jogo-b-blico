# Publicar na Google Play (guia e decisões)

Este documento segue a skill lendario-mobile-hit, adaptada a um jogo bíblico para famílias. Confirme as regras atuais da Play antes de enviar: elas mudam.

## Decisões que são do Raphael

- [ ] **Modelo de negócio.** Recomendação: gratuito, sem anúncios e sem compras dentro do jogo. O público inclui crianças, a política de Famílias da Play restringe anúncios e dados, e o ECA Digital (em vigor desde 17/03/2026) proíbe aleatoriedade paga para menores no Brasil. Se quiser sustentar o projeto, use uma página de apoio fora do jogo, voltada aos adultos.
- [ ] **Público-alvo declarado.** O jogo é para famílias e crianças. Isso coloca o app no programa Famílias: sem SDK de anúncios não certificado, sem identificador de publicidade e sem coleta de dados pessoais.
- [ ] **Conta de desenvolvedor.** Contas pessoais novas precisam de teste fechado com 12 testadores por 14 dias antes da produção.

## O que o jogo já cumpre

- Não coleta dados pessoais, não usa analytics nem anúncios, e salva só no aparelho (localStorage).
- Funciona sem internet depois da primeira visita (service worker) e tem manifesto de app instalável.
- Não há compras nem itens pagos.
- Carrega em menos de 1 s localmente; o pacote web tem cerca de 330 KB.

## Caminho técnico: empacotar o PWA (TWA)

1. Publicar o site com HTTPS (GitHub Pages já serve).
2. Gerar ícones PNG 192 e 512 px a partir de `icone.svg` e incluir no `manifest.webmanifest`.
3. Usar Bubblewrap (`npx @bubblewrap/cli init --manifest https://raphael-66.github.io/jogo-b-blico/manifest.webmanifest`) para criar o projeto Android, e `bubblewrap build` para gerar o `.aab` assinado.
4. Publicar o arquivo `/.well-known/assetlinks.json` no site, ligando o domínio ao app (Digital Asset Links).
5. No Play Console: classificação de conteúdo, segurança dos dados ("nenhum dado coletado"), público-alvo e política de Famílias.

## Ficha da loja (honesta, mostra o que o jogo entrega)

- **Título:** Peregrinos — estudo bíblico de Ur a Belém
- **Descrição curta:** A história de Abraão a José, passagem por passagem, para ler e jogar em família.
- **Descrição:** Percorra Gênesis na Almeida Revista e Corrigida, com a referência de cada versículo. Responda ao próprio texto: quem disse cada fala, para onde a família foi no mapa, o que o versículo cita. Leia registros históricos e notas que mostram como o Novo Testamento lê cada passagem. Guarde um versículo por capítulo e treine com revisão espaçada. Modos Criança e Estudo, narração em voz, sem anúncios e sem compras.
- **Capturas sugeridas:** a cena dos irmãos se curvando diante de José; o mapa de Ur a Harã; "O que o texto diz?"; o fim de capítulo com o versículo e a linha da promessa; o treino de versículos.
