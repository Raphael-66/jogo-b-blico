# Da saída de Ur a Belém

Jogo bíblico em família, para celular e navegador, que percorre a história da redenção da saída de Abrão de Ur até o nascimento de Cristo. A medida de tudo é a Escritura (Almeida Revista e Corrigida).

## Como funciona
- **Texto bíblico**: cada fala e narração traz a referência do versículo. Só há fala onde o texto nomeia quem fala. Citações exatas são curtas e marcadas "(ARC)"; o resto segue a ARC de perto.
- **Registros históricos** (pontos claros na cena): contexto da época, sempre com a fonte.
- **Teologia** (pontos azuis): como o Novo Testamento lê a passagem e como ela aponta para Cristo (linha reformada, aliança da graça), sempre com referência bíblica.
- **Minijogos** reproduzem o que o versículo descreve (mapa, altar, olhar para os quatro lados).
- **Revisão** no fim de cada capítulo: coloque os fatos em ordem e leia a passagem na Bíblia.

## Capítulos prontos (versão 0.3.0)
Era dos patriarcas: 1 Ur dos Caldeus (Gn 11:27-32) · 2 O chamado de Abrão (Gn 12:1-9) · 3 Abrão no Egito (Gn 12:10 – 13:4) · 4 Abrão e Ló (Gn 13:5-18) · 5 A guerra dos reis e Melquisedeque (Gn 14) · 6 A aliança entre as metades (Gn 15) · 18 José vendido por seus irmãos (Gn 37).

Cada capítulo tem pelo menos 6 decisões sobre o próprio texto, versículo para guardar, a linha da promessa e perguntas para a família, nos modos Criança e Estudo.

## Em produção
Era por era, na ordem da Escritura: o resto de Gênesis, Êxodo a Deuteronômio, Josué a Rute, o reino, os profetas e o exílio, até Belém (cerca de 54 capítulos). O mapa completo aparece no menu do jogo.

## Rodar
Abra `index.html` (precisa servir os arquivos, por exemplo pelo GitHub Pages: https://raphael-66.github.io/jogo-b-blico/). Depois da primeira visita funciona sem internet (service worker) e pode ser instalado na tela do celular. Sem dependências externas.

## Estrutura
`js/arte.js` (arte em SVG) · `js/audio.js` (música e efeitos por Web Audio) · `js/motor.js` (cenas, minijogos, salvamento) · `js/dados/` (eras e capítulos) · `css/estilo.css` · `sw.js` (offline) · `tests/play.py` (joga tudo nos dois modos; roda no GitHub a cada envio).

## Fontes de estudo
Bíblia ARC; Comentário Bíblico Beacon (Pentateuco); Institutas de Calvino; Berkhof; Grudem; handouts de hermenêutica; seu próprio app de teologia (esboço das alianças). Notas que dependem de página específica estão marcadas para conferência.
