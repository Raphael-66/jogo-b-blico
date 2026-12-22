# Plenitude — estudo bíblico da Criação a Belém

"Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher" (Gl 4:4). O nome anterior do app era Peregrinos.

Estudo bíblico interativo, para celular e navegador, da história do povo de Deus: da saída de Abrão de Ur até o nascimento de Cristo. Para adolescentes e adultos, sozinhos, em dupla, em família ou em grupo. A medida de tudo é a Escritura; o texto de referência é a Almeida Revista e Corrigida (ARC).

## Como funciona cada estudo
0. **Leitura**: o estudo pede que a pessoa leia o trecho na própria Bíblia (ARC). No aplicativo entram só citações curtas e exatas, marcadas "(ARC)"; o resto segue a ARC de perto, sempre com a referência.
1. **Observar**: o texto cena por cena, com uma gravura da cena, registros de história e de teologia (com fonte) e exercícios sobre o que o texto diz.
2. **Interpretar**: perguntas com comentário e comparação de passagens. A pessoa escreve a resposta antes de ver o comentário.
3. **Cristo nesta passagem**: como o texto aponta para Cristo e como o Novo Testamento o lê (linha reformada, cristocêntrica).
4. **Aplicar e guardar**: perguntas pessoais ou de grupo com respostas num caderno que pode ser exportado, o versículo para guardar e a linha do tempo.

No fim, um formulário curto e opcional de avaliação chega por e-mail ao autor. Veja a [política de privacidade](privacidade.html).

## Estudos prontos
617 estudos em 11 eras, da Criação a Belém, todos com os quatro passos. O histórico está em `CHANGELOG.md`.

## Rodar
Abra `index.html` (precisa servir os arquivos, por exemplo pelo GitHub Pages: https://raphael-66.github.io/jogo-b-blico/). Depois da primeira visita funciona sem internet (service worker) e pode ser instalado na tela do celular. Sem dependências externas.

## Estrutura
`js/arte.js` (arte em SVG) · `js/audio.js` (música e efeitos por Web Audio) · `js/estudo.js` (tela de estudo) · `js/motor.js` (menu, salvamento, versículos) · `js/avaliacao.js` (avaliação por e-mail) · `js/dados/` (eras e capítulos) · `css/estilo.css` · `sw.js` (offline) · `tests/` (estudo.py, avaliacao.py, aparelho.py, audio.py, play.py; rodam no GitHub a cada envio).

## Fontes de estudo
Bíblia ARC; Comentário Bíblico Beacon (Pentateuco); Institutas de Calvino; Berkhof; Grudem; handouts de hermenêutica; seu próprio app de teologia (esboço das alianças). Notas que dependem de página específica estão marcadas para conferência.
