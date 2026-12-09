# Peregrinos

**O caderno do peregrino.** Este é o diário de viagem de quem caminha com Abraão de Ur até Belém, lido à luz de uma candeia. Ele é feito de pergaminho e tinta sépia, as referências à Escritura ficam em vermelho, como as rubricas das Bíblias antigas, e cada estudo concluído deixa um selo no caderno. A estrada vai sendo desenhada a cada passo.

Este design system é o do app **Peregrinos — estudo bíblico de Ur a Belém** (PWA em JavaScript e SVG). No código, ele vive em `css/peregrino.css`, `js/selo.js` e `fonts/`, no repositório `Raphael-66/jogo-b-blico`.

## Pilares

1. **A Escritura no centro.** O texto bíblico é o que há de mais bonito na tela. Usa a letra Cardo, desenhada para estudos bíblicos e clássicos, em tamanho generoso. Nada disputa atenção com ele.
2. **A estrada é o progresso.** O avanço aparece como caminho percorrido, de Ur a Belém, e não como porcentagem: a estrada do Caminho, a barra de leitura e a rota do título.
3. **Tinta e selo.** O retorno ao leitor tem forma de objeto do caderno. Um acerto carimba um selo. Um estudo concluído ganha o selo do lugar. Um erro só desbota.
4. **Calma que convida.** O movimento é lento e reverente. Nada pisca forte nem treme. O modo calmo e a opção de reduzir o movimento desligam tudo.

**O que não somos:** gamificação barulhenta (moedas, confete, vermelho de erro), painel de app genérico (roxo, degradês azuis), ilustração religiosa kitsch. **Deus nunca é desenhado.**

## Voz e conteúdo

- **Escritura primeiro, depois história.** Os cartões de lugar e os de deuses sempre seguem a ordem "Na Bíblia: …" e depois "Na história: …", com a fonte no fim.
- **Citações da ARC são curtas e exatas,** entre aspas curvas e com a referência: “O Deus da glória apareceu a nosso pai Abraão” At 7:2. Quem lê abre a própria Bíblia para o texto inteiro.
- **Referências** são abreviadas (Gn, Êx, Js, Rm), usam dois-pontos (Gn 12:1-9) e vão sempre na cor `rubrica`.
- **Ponto discutido é dito como discutido.** Escrevemos "a localização é discutida", nunca uma certeza inventada.
- **Tom:** português do Brasil, frases curtas, você. Sem exclamações de jogo.

## Cores: uma cor, uma função

| Token | Função | Nunca |
|---|---|---|
| `papel` · `folha` · `papel-2` | superfícies: página, cartão elevado, afundado | — |
| `tinta` · `tinta-2` · `tinta-3` | texto, do mais forte ao mais leve | texto em `filete` |
| `rubrica` | **só a Escritura**: referências, números dos passos, selos | erro, alerta, decoração |
| `candeia` | **só o que se toca**: botão principal, aba atual, próximo estudo | fundo decorativo |
| `oliva` | acerto | — |
| `terra` | história e arqueologia, rótulos em caixa alta | — |
| `lapis` | teologia, anel de foco | links soltos |
| `ouro-claro` | Cristo nesta passagem | — |
| `noite` · `noite-2` · `estrela` | a noite da promessa (Gn 15:5): título, versículo, fim do estudo | telas de leitura |

Sobre a noite, a rubrica muda para `rubrica-noite`, para manter o contraste. O erro não tem cor própria: a resposta errada fica desbotada (`tinta-3`) e riscada, com um ×.

## Letras

- **Cardo** (`livro`): marca, títulos, texto corrido do estudo e versículos. Foi feita para textos bíblicos e clássicos.
- **Fira Sans** (`ui`): botões, exercícios, registros e rótulos. Os números usam algarismos tabulares onde mudam.
- As duas são OFL e vêm embutidas em WOFF (latim e acentos), então funcionam sem internet.
- O texto corrido mínimo é de 19px, ajustável no Aa. Rótulos em caixa alta usam 12px com espaçamento de 0,14em.

## Componentes

- **Botão candeia:** dourado, com borda inferior de 3px (`candeia-borda`). Ao tocar, afunda e acende um brilho. Na versão fantasma é só o contorno em `currentColor`.
- **Resposta:** folha com borda inferior em `filete` e letra num anel de tinta. No acerto, o anel vira um selo `oliva` carimbado. No erro, desbota, é riscada e treme de leve.
- **Selo:** carimbo circular com dois anéis, o nome do estudo e a passagem em volta, e o número no centro, com uma leve rotação. Há dois tamanhos: o pequeno (só anéis e número) no Caminho e o grande (com o texto em volta e uma textura de tinta) no fim do estudo.
- **Estrada:** linha ondulada de Ur a Belém. O trecho percorrido é `rubrica`, o disponível é `candeia` a 35% e o que falta é pontilhado. O peregrino é um ponto `candeia`.
- **O Caminho:** a lista de estudos é uma estrada vertical. Os estudos feitos levam selo, o próximo leva a candeia, e os que estão em produção ficam pontilhados.
- **Abas dos passos:** marcadores de livro. A aba atual é a fita `candeia` com um corte em V embaixo.
- **Registro:** gaveta que abre suave. História fica em `papel-2` com rótulo `terra`, e teologia em lápis-lazúli claro com rótulo `lapis`.
- **Cristo nesta passagem:** caixa `ouro-claro` com uma estrela `candeia` presa na borda.
- **Caixas da noite:** versículo e fim do estudo, num degradê `noite-2` → `noite` com estrelas pequenas.

## Ilustração e iconografia

- Gravuras planas e quentes em SVG, com pessoas de silhueta simples e sem contorno preto. Elas respiram e pulam ao toque.
- Mapas em tons de areia, com a rota em `rubrica` desenhada à tinta. Os pontos das cidades piscam devagar para convidar ao toque.
- Os ícones são poucos e tipográficos (✦ ✓ ×). Não usamos emoji em cartões.

## Movimento

Veja a seção **Movimento**. Resumo: `t-toque` 120ms, `t-estado` 240ms, `t-entra` 420ms e `t-solene` 900ms. As curvas são `e-passo` (padrão), `e-selo` (carimbo) e `e-tinta` (estrada).

## Acessibilidade

- Texto com contraste AA (4,5:1) em todas as superfícies, conferido por teste automático no app.
- Alvos de toque de pelo menos 44px. Foco do teclado com anel `lapis` de 3px.
- Informação nunca só por cor: acerto tem ✓, erro tem × e risco, e registros têm rótulo escrito.
- O modo calmo e `prefers-reduced-motion` desligam todas as animações de movimento.
# Movimento

O movimento do Peregrinos imita o caderno: a página vira, a tinta escorre, o selo carimba e a candeia acende. Tudo é lento o bastante para ser reverente e rápido o bastante para responder ao dedo.

## Tempos e curvas

| Token | Valor | Uso |
|---|---|---|
| `t-toque` | 120ms | o botão afunda sob o dedo |
| `t-estado` | 240ms | troca de aba, seleção de cidade ou ídolo |
| `t-entra` | 420ms | tela virando página, cartão surgindo ao rolar |
| `t-solene` | 900ms | selo do fim do estudo, estrada se desenhando |
| `e-passo` | cubic-bezier(.2,.7,.2,1) | padrão: sai rápido, pousa devagar |
| `e-selo` | cubic-bezier(.34,1.56,.64,1) | carimbo: passa do ponto e assenta |
| `e-tinta` | cubic-bezier(.65,0,.35,1) | tinta: começa e termina devagar |

## As seis assinaturas

1. **Virar a página.** Toda tela nova entra 18px da direita com opacidade, em `t-entra` e `e-passo`.
2. **A estrada de tinta.** Na abertura do Caminho, o trecho percorrido se desenha de Ur até onde o leitor está, em 1,4s com `e-tinta`. O peregrino anda junto, pela mesma estrada. No título, a rota de Ur a Belém se desenha uma vez.
3. **O selo.** A letra da resposta certa vira um selo `oliva`, que cai de 1,9× com giro de −16° e assenta (`e-selo`). No fim do estudo, o selo grande do lugar é carimbado em `t-solene`, com textura de tinta.
4. **A candeia.** O botão principal afunda 3px, perde a borda e acende um brilho dourado. O próximo estudo do Caminho pulsa devagar.
5. **O desbote.** A resposta errada treme duas vezes, desbota e é riscada. Não há flash vermelho.
6. **A vida na gravura.** As pessoas chegam à cena em cascata e respiram. Tocar nelas mostra o nome com um pulo. A cena aproxima 6% em 14s.

## Regras

- O toque responde no primeiro quadro. Antecipação longa só existe no selo, que é recompensa.
- Uma coisa se mexe por vez na tela, sem duas animações grandes simultâneas.
- Nada pisca mais de uma vez por segundo, e nada passa de 3px de tremor.
- O **modo calmo** e `prefers-reduced-motion` desligam todas as animações de deslocamento. As cores e os estados continuam.
