# Plenitude — estudo bíblico da Criação a Belém

"Vindo, porém, a plenitude dos tempos, Deus enviou seu Filho, nascido de mulher" (Gl 4:4). O nome anterior do app era Peregrinos.

Estudo bíblico interativo, para celular e navegador, da história do povo de Deus: da saída de Abrão de Ur até o nascimento de Cristo. Para adolescentes e adultos, sozinhos, em dupla, em família ou em grupo. A medida de tudo é a Escritura; o texto de referência é a Almeida Revista e Corrigida (ARC).

## Como funciona cada estudo
0. **Leitura**: o estudo pede que a pessoa leia o trecho na própria Bíblia (ARC). No aplicativo entram só citações curtas e exatas, marcadas "(ARC)"; o resto segue a ARC de perto, sempre com a referência.
1. **Observar**: o texto cena por cena, com uma gravura da cena, registros de história e de teologia (com fonte) e exercícios sobre o que o texto diz.
2. **Interpretar**: perguntas com comentário e comparação de passagens. A pessoa escreve a resposta antes de ver o comentário.
3. **Cristo nesta passagem**: como o texto aponta para Cristo e como o Novo Testamento o lê (linha reformada, cristocêntrica).
4. **Aplicar e guardar**: perguntas pessoais ou de grupo com respostas num caderno que pode ser exportado, o versículo para guardar e a linha do tempo.

No fim, um formulário curto de avaliação chega por e-mail ao autor.

## Estudos prontos (versão 0.10.0)
42 estudos, todos com os quatro passos: o princípio (Gênesis 1–11 e Jó 37–42), os patriarcas (Gênesis 11–50) e do Egito ao Jordão (Êxodo a Deuteronômio). O Pentateuco está completo; em seguida vêm os livros históricos, até Belém.

## Em produção
Era por era, na ordem da Escritura: o resto de Gênesis, Êxodo a Deuteronômio, Josué a Rute, o reino, os profetas e o exílio, até Belém (cerca de 54 capítulos). O mapa completo aparece no menu do jogo.

## Rodar
Abra `index.html` (precisa servir os arquivos, por exemplo pelo GitHub Pages: https://raphael-66.github.io/jogo-b-blico/). Depois da primeira visita funciona sem internet (service worker) e pode ser instalado na tela do celular. Sem dependências externas.

## Estrutura
`js/arte.js` (arte em SVG) · `js/audio.js` (música e efeitos por Web Audio) · `js/estudo.js` (tela de estudo) · `js/motor.js` (menu, salvamento, versículos) · `js/avaliacao.js` (avaliação por e-mail) · `js/dados/` (eras e capítulos) · `css/estilo.css` · `sw.js` (offline) · `tests/` (estudo.py, avaliacao.py, aparelho.py, audio.py, play.py; rodam no GitHub a cada envio).

## Fontes de estudo
Bíblia ARC; Comentário Bíblico Beacon (Pentateuco); Institutas de Calvino; Berkhof; Grudem; handouts de hermenêutica; seu próprio app de teologia (esboço das alianças). Notas que dependem de página específica estão marcadas para conferência.
