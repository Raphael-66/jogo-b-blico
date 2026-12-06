# Da saída de Ur a Belém

Jogo bíblico em família, para celular e navegador, que percorre a história da redenção da saída de Abrão de Ur até o nascimento de Cristo. A medida de tudo é a Escritura (Almeida Revista e Corrigida).

## Como funciona
- **Texto bíblico**: cada fala e narração traz a referência do versículo. Só há fala onde o texto nomeia quem fala. Citações exatas são curtas e marcadas "(ARC)"; o resto segue a ARC de perto.
- **Registros históricos** (pontos claros na cena): contexto da época, sempre com a fonte.
- **Teologia** (pontos azuis): como o Novo Testamento lê a passagem e como ela aponta para Cristo (linha reformada, aliança da graça), sempre com referência bíblica.
- **Minijogos** reproduzem o que o versículo descreve (mapa, altar, olhar para os quatro lados).
- **Revisão** no fim de cada capítulo: coloque os fatos em ordem e leia a passagem na Bíblia.

## Capítulos prontos (versão 0.7.0)
Era dos patriarcas completa, 21 capítulos: 1 Ur dos Caldeus · 2 O chamado · 3 Egito · 4 Abrão e Ló · 5 Melquisedeque (Gn 14) · 6 A aliança (Gn 15) · 7 Agar (Gn 16) · 8 O sinal da aliança (Gn 17) · 9 Os visitantes e Sodoma (Gn 18–19) · 10 Isaque nasce (Gn 20–21) · 11 O monte Moriá (Gn 22) · 12 Macpela e Rebeca (Gn 23–25) · 13 Esaú e Jacó (Gn 25–27) · 14 A escada em Betel (Gn 28) · 15 Labão (Gn 29–31) · 16 Peniel (Gn 32–33) · 17 De volta a Betel (Gn 34–36) · 18 José vendido (Gn 37) · 19 José no Egito (Gn 39–41) · 20 José e seus irmãos (Gn 42–45) · 21 Israel no Egito (Gn 46–50).

Cada capítulo tem pelo menos 6 decisões sobre o próprio texto, versículo para guardar, a linha da promessa e perguntas para a família, nos modos Criança e Estudo.

## Em produção
Era por era, na ordem da Escritura: o resto de Gênesis, Êxodo a Deuteronômio, Josué a Rute, o reino, os profetas e o exílio, até Belém (cerca de 54 capítulos). O mapa completo aparece no menu do jogo.

## Rodar
Abra `index.html` (precisa servir os arquivos, por exemplo pelo GitHub Pages: https://raphael-66.github.io/jogo-b-blico/). Depois da primeira visita funciona sem internet (service worker) e pode ser instalado na tela do celular. Sem dependências externas.

## Estrutura
`js/arte.js` (arte em SVG) · `js/audio.js` (música e efeitos por Web Audio) · `js/motor.js` (cenas, minijogos, salvamento) · `js/dados/` (eras e capítulos) · `css/estilo.css` · `sw.js` (offline) · `tests/play.py` (joga tudo nos dois modos; roda no GitHub a cada envio).

## Fontes de estudo
Bíblia ARC; Comentário Bíblico Beacon (Pentateuco); Institutas de Calvino; Berkhof; Grudem; handouts de hermenêutica; seu próprio app de teologia (esboço das alianças). Notas que dependem de página específica estão marcadas para conferência.
