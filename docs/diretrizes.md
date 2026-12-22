# Diretrizes do projeto Plenitude

Regras fixas para criar e revisar qualquer estudo. Leia antes de cada lote.

## 1. Autoridade
- **A Bíblia é a autoridade máxima.** Toda afirmação do estudo nasce do texto bíblico e é conferida nele.
- **Texto de referência: ARC** (Almeida Revista e Corrigida). Citações curtas e exatas; cada uma registrada em `docs/citacoes-arc.md`.
- **Contexto histórico e arqueologia entram como apoio**, sempre subordinados à Escritura. Quando a datação ou a identificação de um sítio é discutida, diga que é discutida; nunca use a arqueologia para corrigir o texto.
- **Deus nunca é desenhado.** A presença e a glória aparecem só como luz.

## 2. Linha teológica
- Segue Romeu Bornelli (detalhes em `docs/linha-teologica.md`): Cristo no centro de toda a Escritura; a cruz; a casa de Deus; o deserto como escola de Deus; a graça antes da lei.
- Use essa linha como **filtro** para decidir o que aproveitar dos outros teólogos e comentaristas.
- Todo estudo termina mostrando Cristo (campo `cristo`) e apontando o Novo Testamento (campo `nt`).

## 3. Comentaristas
- **Matthew Henry** (Concise) e **C. H. Mackintosh**: domínio público. Pode citar traduzido, com crédito (`js/dados/henry.js`, `docs/mackintosh.md`).
- **Woudstra, Block, Hubbard** e outros com direitos: **só paráfrase**, com crédito; nunca transcrever.

## 4. Formato de cada estudo
- `CAPS.push({...ERA, id, title, ref, scenes:[3], notes, endTitle, endText, events(6), nt, promessa, versiculo, conversa, read, estudo})`.
- Três cenas, cada uma com pelo menos 2 falas (`nar`/`who`), exercícios variados (lacuna, texto, quem, ordem, classificar, versiculo) e um ponto de registro (`hot`).
- Lacuna: a palavra (com a mesma caixa) precisa estar na fala imediatamente anterior.
- Versículo para memorizar com no máximo 18 palavras.
- `estudo`: leitura, interpretar (3), comparar, cristo, aplicar.
- Hot: x 60–340, y 190–330. Cues válidos: alianca, sonho, luto, abraao, venda, campo, jose.
- Todo falante novo entra em `FALANTES` (tests/play.py) e nas cores `WHO` (js/motor.js).

## 5. Publicação
- Versão sobe em três lugares: `VERSAO_JOGO` (js/motor.js), meta `versao` (index.html) e `V` (sw.js).
- Testes antes de cada commit: `tests/estudo.py`, `tests/avaliacao.py`, `tests/aparelho.py`, `tests/atlas.py`, `tests/salvos.py`, `tests/busca.py` e a auditoria de `tests/play.py`.
- CHANGELOG.md atualizado a cada lote.

## 6. Comunicação
- Respostas ao usuário em português, **curtas**, sem narrar a pesquisa.
- Lotes de 5 a 6 capítulos; avisar ao começar e ao terminar.
