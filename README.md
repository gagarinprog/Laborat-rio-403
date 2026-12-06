# Laboratório 403

Plataforma de estudo para o PSS do Ministério da Saúde (Edital nº 1/2026, cargo 403, banca Instituto Avalia).
Página única em HTML, sem servidor: abra `index.html` (ou publique com GitHub Pages).

## O que tem
- **Hoje**: sessão diária em 4 blocos (revisar vencidas → trilha de RLM → lei do dia em lacunas → treino misto).
- **Raciocínio lógico**: trilha do zero com 15 módulos (11 de lógica, 4 de matemática), teste de nivelamento e geradores de questões.
- **Lei seca**: 9 normas do edital (texto compilado do acervo ctresb/leis), modos limpo / marca-texto / lacunas.
- **Treino Avalia**: questões de troca de palavra-trava montadas a partir do texto legal.
- **Simulado** de 35 questões e **Caderno** com revisão espaçada (caixas de Leitner).
- **Método**: revisão de literatura, referencial visual e auditoria de UX.

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | toda a interface e a lógica (HTML + CSS + JS) |
| `leis.json` | textos legais por artigo, carregados com `fetch` |
| `tools/parse_leis.py` | converte os Markdown do acervo em `leis.json` |
| `tests/smoke.test.js` | teste com jsdom: geradores, telas e trilha |

## Rodar localmente
```
python3 -m http.server 8000   # depois abra http://localhost:8000
```

## Testes
```
cd tests && npm i jsdom@24 && node smoke.test.js
```

## Publicar (GitHub Pages)
Settings → Pages → Source: *Deploy from a branch* → `main` / root.

## Regras de conteúdo
- Lei seca é sempre literal (fonte: Planalto / normas.leg.br via ctresb/leis). Nunca parafrasear.
- Progresso do aluno fica no `localStorage` do navegador.
