# Relatório de revisão do rascunho

Revisão feita com olhar de auditor: cada afirmação do rascunho foi conferida com fontes públicas. As afirmações sem fonte foram retiradas ou reescritas, e os pontos de dúvida ficaram marcados em amarelo no .docx.

## 1. Erro principal: o rascunho usou outra matriz

O slide da disciplina tem estes 6 critérios:

| # | Matriz do professor (correta) | Critérios usados no rascunho |
|---|---|---|
| 1 | Problema público | Adequação do custo-benefício |
| 2 | Alternativa convencional | Compatibilidade com a organização |
| 3 | Ganho específico da tecnologia | Compatibilidade com sistemas existentes |
| 4 | Custos e capacidades | Capacidade de implementar |
| 5 | Riscos e governança | Complexidade de operação e uso |
| 6 | Implicações para o controle | Aceitação e cultura organizacional |

Só o critério 4 tinha alguma correspondência com o rascunho. O trabalho foi reestruturado inteiramente sobre os 6 critérios do slide. Em cada um, a pergunta original do slide aparece em destaque e é respondida.

Como as perguntas do slide citam blockchain e IoT, elas foram adaptadas para IA, e o texto diz isso de forma explícita.

Os critérios novos mais exigentes são o **2 (Alternativa convencional)** e o **6 (Implicações para o controle)**, que não apareciam no rascunho.

## 2. Informações incorretas ou imprecisas

| Rascunho dizia | Problema | Correção |
|---|---|---|
| "ALICE - Análise de Licitações e Editais" | Nome errado | **Analisador de Licitações, Contratos e Editais** (CGU, página oficial) |
| Lê "editais e atas publicados no Compras.gov.br" | Incompleto. As fontes oficiais não falam de "atas" | Compras.gov.br, Licitações-e (BB), Licitações Caixa e dispensas/inexigibilidades publicadas no DOU |
| "Foi integrada ao Compras.gov.br" desde o início | Anacronismo | A ferramenta coletava os dados publicados e enviava alertas por e-mail a auditores. A integração na Área de Trabalho do Governo (ATG) do Compras.gov.br só começou em **dezembro de 2025** |
| O alerta vai para o auditor | Incompleto | Também vai para gestores (126 entes cadastrados) e, desde dez/2025, para agentes de contratação no Compras.gov.br |
| "Área: Administração Pública Federal" | Desatualizado | A ferramenta também atende estados e municípios (33 entes estaduais/distritais e 61 municipais) |
| Controle de risco: "uso restrito … dentro da rede da CGU" | Incompatível com o uso atual | A ferramenta tem usuários externos. O controle foi trocado por perfis de acesso e logs |
| "Cruza … CPF, CNPJ, sócios em comum, textos copiados" | Detalhes de trilhas sem fonte pública verificada | As fontes oficiais falam em "trilhas de auditoria" e "mineração de textos e IA". O texto foi generalizado |
| "Uma única fraude evitada já paga o sistema" e "custo baixo" | **Sem fonte**, porque a CGU não divulga o custo da ferramenta | O trabalho passou a dizer que o custo não é público e fez apenas uma análise qualitativa |
| "Auditores tiveram medo de serem substituídos" | **Sem fonte** (afirmação inventada) | Retirado. O risco de dependência excessiva (viés de automação) foi tratado como risco, sem citar fato não comprovado |
| "Um auditor levava dias para ler um único edital" | **Sem fonte** | Substituído por dado verificável: mais de 190 mil processos analisados em 2023 |
| "Passou nos 6 critérios" | Conclusão forte demais para as evidências | Enquadramento por critério (atende / atende com ressalva / atende parcialmente). Resultado final: **adequada, com condicionantes** |
| Frase final: "Quer que eu já deixe isso formatado em Word…?" | Sobra de texto de chatbot | Retirada |

## 3. Inconsistência encontrada nas fontes oficiais

A própria CGU publica números diferentes para 2024:

- **Página institucional da Alice:** mais de 161 mil processos, 212 auditorias, R$ 30,57 bi em compras auditadas e R$ 1,25 bi em benefícios.
- **Notícia da CGU de 30/12/2024:** 118.069 processos, 206 auditorias, R$ 25,57 bi em compras auditadas e R$ 257,25 mi economizados.

Essa divergência foi incluída no trabalho (Tabela 1) e usada no critério 6 como argumento de que **a metodologia de cálculo dos benefícios precisa ser auditável**.

## 4. O que foi acrescentado

- Ficha de identificação do caso e introdução com o método (só fontes rastreáveis).
- Fundamento legal: art. 169 da Lei 14.133/2021 (controle preventivo com uso de TI e linhas de defesa) e LGPD (arts. 7º III, 20, 23 e 38).
- Análise honesta da alternativa convencional: parte das trilhas é automação de regras, que não exige IA. A IA se justifica na leitura de textos não estruturados.
- Matriz de riscos com 9 riscos. Os controles marcados como "existentes" têm fonte pública. Os demais aparecem como recomendações.
- Critério 6 com as evidências que o controle externo pode obter, o risco de autorrevisão do TCU (que usa versão própria da Alice) e o Acórdão TCU 1.139/2022.
- Quadro-síntese, conclusão com 5 condicionantes e referências no padrão ABNT.

## 5. Pendências para você conferir (em amarelo no .docx)

1. Dados da capa (instituição, curso, nome, cidade).
2. Datas de origem 2014/2015/2016. Aparecem na literatura técnica, mas não consegui abrir as fontes primárias (o site revista.cgu.gov.br estava bloqueado no ambiente usado).
3. Autores da Revista da CGU (v. 14, n. 26, 2022) e volume e ano do artigo de Borges et al. (Cadernos Técnicos da CGU).
4. Data da sessão do Acórdão 1.139/2022-Plenário. As fontes indicam 25/05/2022.

## Fontes consultadas

- CGU, página da Alice: https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/alice
- CGU, notícia de 30/12/2024: https://www.gov.br/cgu/pt-br/assuntos/noticias/2024/12/orgaos-federais-economizaram-em-2024-257-milhoes-de-reais-com-apoio-do-robo-alice-da-controladoria-geral-da-uniao
- MGI, Alice no Compras.gov.br: https://www.gov.br/compras/pt-br/sistemas/conheca-o-compras/alice
- MGI, Perguntas frequentes Alice: https://www.gov.br/compras/pt-br/acesso-a-informacao/perguntas-frequentes/alice
- Revista da CGU, v. 14, n. 26, 2022: https://revista.cgu.gov.br/Revista_da_CGU/article/view/530
- Cadernos Técnicos da CGU (Borges et al.): https://revista.cgu.gov.br/Cadernos_CGU/article/view/867
- TCU, Acórdão 1.139/2022-Plenário (IA na APF): https://portal.tcu.gov.br/imprensa/noticias/tcu-avalia-uso-de-inteligencia-artificial-pelo-governo-federal
