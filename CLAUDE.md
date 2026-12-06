# Instruções para o Claude neste repositório
- Projeto: Laboratório 403 (estudo para o PSS MS, banca Instituto Avalia). Dono: Kaio.
- Tudo está em `index.html` (um único script em bloco `{ ... }`) + `leis.json`.
- Nunca alterar texto legal à mão: regenerar `leis.json` com `tools/parse_leis.py` a partir do acervo github.com/ctresb/leis.
- Antes de publicar, rodar `tests/smoke.test.js` (jsdom) e garantir 0 erros.
- Respostas em português, curtas, em blocos rotulados.
