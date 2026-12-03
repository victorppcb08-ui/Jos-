# Planejamento: Nota Técnica Avaliativa (produto final da disciplina Transformação Digital)

Situação em 03/12/2026. Apresentação no Encontro 8, em **10/12/2026** (faltam 7 dias).

---

## 0. A decisão em uma página

**Recomendação: fazer a NT sobre a ALICE, mas com um recorte novo.**

Proposta de título: *Quem controla o algoritmo do controle? Avaliação da governança da Alice após sua integração ao Compras.gov.br*.

**Por que a ALICE**
1. **É a única das três que é sistema de IA.** A classificação de risco é conteúdo obrigatório "quando se tratar de IA". Com a ALICE, a NT cobre o conteúdo mais específico da disciplina. Com o Pix, esse item ficaria vazio. Com o gov.br, ficaria restrito à biometria.
2. **O critério de maior peso da rubrica** é "governança, riscos e implicações para o controle" (peso 1,2). Nesse critério a ALICE é o caso mais rico, porque é uma IA **de controle** que agora também é **objeto de controle**.
3. **Tem um fato novo de dez/2025:** desde então, os alertas chegam ao agente de contratação dentro do Compras.gov.br. A ferramenta deixou de servir só aos auditores (3ª linha de defesa) e passou a influenciar atos da 1ª linha. Esse é o objeto da NT, e ele quase não foi estudado.
4. **Desdobramento real:** o referencial teórico do seu mestrado já tem 7 textos sobre IA em licitações, dois deles sobre a ALICE. O seu artigo propõe auditoria preventiva com IA na contratação integrada. A NT vira um capítulo ou artigo derivado da dissertação.
5. **Prazo:** o que já pesquisamos no trabalho da matriz é reaproveitado como base de evidências. Sobra tempo para a parte que dá nota, que é governança, controle e recomendações.

**Como não ficar repetitivo:** o trabalho do Encontro 4 perguntou **"esta tecnologia é adequada?"** (avaliação *ex ante*, matriz de 6 critérios). A NT pergunta **"a governança e o controle acompanharam a mudança de dez/2025?"** (avaliação *ex post*). São perguntas, marcos teóricos e produtos diferentes (ver seção 3). Recomendo citar o trabalho anterior como etapa preliminar, porque isso conta a favor.

**Dois cuidados que precisam aparecer no texto:**
- **Conflito de interesse.** Você é servidor da CGU e vai avaliar uma ferramenta da CGU. Declare isso no item "Escopo e método" e use **apenas fontes públicas**. Em mestrado profissional isso é aceito e até valorizado (olhar de quem pratica), desde que declarado.
- **Combinar com a dupla.** Se o(a) colega preferir outro objeto, o **plano B é o gov.br**, que tem um acórdão do TCU de 2026 com evidências prontas (seção 1.3).

---

## 1. Ficha essencial das três candidatas

### 1.1 ALICE, Analisador de Licitações, Contratos e Editais (CGU)

| Item | Conteúdo | Fonte |
|---|---|---|
| Responsável | CGU, Secretaria Federal de Controle Interno (SFC) | Manual prático v1.0, dez/2025 |
| Histórico | Concebida em 2014, em uso desde 2015, compartilhada com o TCU em 2016 (confirmar na fonte primária) | Revista da CGU v.14 n.26 (2022); Souto, Gomes e Riveros |
| Como funciona | Ciclo diário em 4 etapas: **coleta** (Compras.gov.br, DOU, Licitações Caixa, Licitações-e), **análise** (**mais de 30 trilhas**, cruzamento com **mais de 40 bases** como sanções, vínculos empregatícios e Receita Federal, avaliação textual de editais e TR), **comunicação** (informe diário por e-mail) e **uso em auditoria** | Manual, seções 2.1 a 2.4 |
| Onde há IA | "modelos de inteligência artificial para classificar automaticamente alguns tipos de contratações" e "também usa inteligência artificial em trilhas de auditoria". A maior parte das trilhas é regra mais mineração de texto | Manual, seção 2.2 |
| Tipos de apontamento | "Indícios de irregularidade" (ilegalidade) e "Riscos" (exigem verificação), nas fases de planejamento, seleção do fornecedor e gestão contratual | Manual, seção 3 |
| Integração com o e-CGU | Alertas críticos podem **gerar tarefas de auditoria automaticamente** (critérios: valor e tipologia) | Manual, seção 2.4.b |
| Integração com o Compras.gov.br | Desde dez/2025. O agente aceita um "termo de ciência e responsabilidade"; cada alerta é numerado e tem "descrição do ponto identificado e a fundamentação"; o agente pode corrigir o edital ou registrar justificativa. A justificativa **não aparece como obrigatória**. Acesso automático, sem adesão. Nesta fase, pregões eletrônicos após a publicação | CGU, notícia de 16/12/2025 |
| Acesso direto | "restrito às unidades de auditoria interna e controle interno". Parte dos alertas vai para os gestores | Manual, nota 1 |
| Limitações declaradas | Sinais, não provas; ausência de alerta não garante ausência de problema; depende da qualidade das bases; trilhas não cobrem todos os riscos; IA sensível a variações de linguagem e anexos digitalizados | Manual, seção 5 |
| Escala | 2023: mais de 190 mil processos analisados. 2024: números divergentes entre fontes da CGU (161 mil x 118 mil; R$ 1,25 bi x R$ 257 mi) | Página da Alice; notícia CGU de 30/12/2024 |
| Alcance | 126 entes cadastrados (32 federais, 33 estaduais/distritais, 61 municipais). O TCU tem versão própria (Alice 360) | CGU |
| **Onda** | Da ferramenta interna do controle (digitalização/transformação) à **plataforma compartilhada e orientada a política pública** (integridade nas compras, art. 169 da Lei 14.133) | Ver seção 4.1 |
| Pontos fortes para a NT | IA de verdade, recorte novo, classificação de risco não trivial, controle do controlador, ligação com a dissertação | |
| Pontos fracos | Muito estudada (o recorte novo resolve); custo não é público; conflito de interesse (declarar) | |

### 1.2 Pix (Banco Central do Brasil)

| Item | Conteúdo |
|---|---|
| O que é | Arranjo de pagamentos instantâneos criado, regulado e operado pelo BCB. Lançado em 16/11/2020 |
| Números | 2025: volume 25,7% maior que em 2024 e mais de R$ 35 tri movimentados. 148,3 mi de pessoas físicas usuárias em dez/2025 (cerca de 86% dos adultos). Mais de 1 bilhão de chaves em out/2026 |
| Governança | O BCB é **dono, operador e regulador** ao mesmo tempo (bom tema). Fórum Pix com o mercado. Relatório de Gestão do Pix publicado pelo BCB |
| Riscos atuais | Golpes e fraudes (MED 2.0 em 2026), incidentes com dados de chaves (verificar comunicados do BCB), dependência sistêmica e questões geopolíticas (investigação comercial dos EUA de 2025, verificar) |
| Onda | **Infraestrutura pública digital** / governo como plataforma |
| IA | Não é núcleo. A classificação de risco de IA **não se aplica**, ou fica marginal (antifraude dos participantes) |
| Controle | TCU com jurisdição sobre o BCB, mas tema sensível após a autonomia (LC 179/2021). Pouca ligação com sua trajetória |
| Avaliação | Excelente caso de transformação digital e muita evidência. Mas é muito estudado, deixa um item obrigatório fraco e não conversa com a dissertação. Teria de começar do zero, em 7 dias |

### 1.3 gov.br (MGI, Secretaria de Governo Digital)

| Item | Conteúdo |
|---|---|
| O que é | Plataforma de identidade digital (Conta gov.br, níveis bronze, prata e ouro) e portal único de serviços. Base: Lei 14.129/2021 (Governo Digital) |
| Números | Cerca de 170 milhões de contas, segundo a Secom (verificar) |
| Evidência forte | **Acórdão TCU 2.019/2026-Plenário (29/07/2026)**: auditoria operacional da Conta gov.br (maturidade, segurança, gestão de identidade), com pedido de "revisão estrutural" da governança. Também o **Acórdão 1.535/2026** sobre golpes que usam a identidade de órgãos públicos. *Não consegui abrir as páginas do TCU, então todos os números precisam de conferência* |
| Onda | Governo como plataforma / infraestrutura pública digital (identidade) |
| IA | Parcial: validação biométrica facial. A classificação de risco é aplicável só a esse componente |
| Risco para o trabalho | O TCU **acabou de avaliar**. A NT pode virar resumo do acórdão. Para evitar isso, o recorte teria de ser outro (por exemplo, o monitoramento das deliberações ou a fraude no consignado/INSS) |
| Avaliação | **Melhor plano B**: evidência de controle externo pronta e muita aderência à disciplina. Pouca ligação com a dissertação |

### 1.4 Pontuação estimada pela rubrica (julgamento meu, para comparar)

| Critério (peso) | ALICE | gov.br | Pix |
|---|---|---|---|
| Aderência à disciplina (0,8) | 9 | 9 | 8 |
| Fundamentação teórica (1,0) | 9 | 8 | 8 |
| Diagnóstico e evidências (1,0) | 8 | 9 | 9 |
| Governança, riscos e controle (1,2) | **10** | 9 | 8 |
| Aplicabilidade, inovação, replicabilidade (1,0) | 9 | 8 | 7 |
| Clareza, ABNT e apresentação (1,0) | 9 | 8 | 8 |
| **Total estimado (de 60)** | **≈ 53** | ≈ 51 | ≈ 48 |

A diferença decisiva está no critério de maior peso e no tempo disponível: a ALICE parte de uma base de evidências já levantada.

---

## 2. Modalidade

**Recomendo a Nota Técnica Avaliativa (PTT), com 8 a 12 páginas**, por três motivos:
- é o formato natural para quem atua no controle;
- a estrutura exigida (contexto, escopo, análise, conclusão e recomendações numeradas) favorece o critério de "aplicabilidade prática";
- o seu artigo científico já existe, e a NT pode alimentá-lo depois.

---

## 3. Diferença entre o trabalho do Encontro 4 e a NT

| | Trabalho do Encontro 4 (Matriz) | NT final |
|---|---|---|
| Pergunta | A tecnologia é adequada ao problema? | A governança e o controle acompanharam a expansão da ferramenta para a 1ª linha? |
| Momento | *Ex ante* (adoção) | *Ex post* (operação, após dez/2025) |
| Marco | Matriz de 6 critérios | Ondas da TD, literatura de governança algorítmica, classificação de risco (PL 2338 e AI Act), linhas de defesa |
| Evidência nova | (sem evidência nova) | Manual prático v1.0 (dez/2025), integração ao Compras.gov.br, integração automática com o e-CGU |
| Produto | Enquadramento | **Recomendações numeradas** a CGU, MGI, TCU e AGU |

Frase sugerida para o texto: "Esta nota aprofunda avaliação preliminar de adequação tecnológica realizada no âmbito da disciplina, deslocando o foco da decisão de adoção para a governança da ferramenta em operação."

---

## 4. Estrutura da NT (cerca de 11 páginas) e conteúdo de cada parte

Os 5 conteúdos obrigatórios estão indicados como **[O1]** a **[O5]**.

| Seção | Pág. | Conteúdo obrigatório |
|---|---|---|
| Identificação e sumário executivo | 0,5 | (sem conteúdo obrigatório) |
| 1. Contexto | 1,5 | [O1] |
| 2. Escopo e método | 1 | (sem conteúdo obrigatório) |
| 3. Análise | 6 | [O2] [O3] [O4] |
| 4. Conclusão | 0,5 | (sem conteúdo obrigatório) |
| 5. Recomendações numeradas | 1 | [O5] |
| Referências (ABNT) | 1 | (sem conteúdo obrigatório) |

### 4.1 Contexto [O1]: descrição e situação nas ondas da transformação digital

- Descrição curta da ALICE (ficha da seção 1.1).
- **Trajetória em ondas.** ⚠️ Confirmar qual modelo de "ondas" a disciplina usou nos slides. Se não houver um modelo próprio, use **Janowski (2015)**, que tem quatro estágios: digitização, transformação, engajamento e contextualização. A trajetória da ALICE se encaixa bem nele:

| Período | Estágio da ALICE | Onda (Janowski) |
|---|---|---|
| 2014–2015 | Leitura automática de editais publicados | Digitização / transformação interna do controle |
| 2016–2024 | Compartilhamento com TCU, estados e municípios; integração com o e-CGU | Engajamento (interorganizacional) |
| dez/2025 em diante | Alertas na plataforma Compras.gov.br para o agente de contratação, a serviço da política de integridade (art. 169 da Lei 14.133) | **Contextualização** (*policy-driven*) |
| Próximas fases | Ciclo de vida completo da contratação (previsto no acordo CGU–MGI) | (fases futuras) |

- Alternativas ou complementos: Dunleavy et al. (2006) e Dunleavy e Margetts (2015), com *Digital Era Governance* e *Essentially Digital Governance*; e o *Digital Government Policy Framework* da OCDE (2020), que traz as dimensões *data-driven*, *government as a platform* e *proactiveness*.

### 4.2 Escopo e método

- **Questão avaliativa:** "Os arranjos de governança, gestão de riscos e controle da Alice são proporcionais ao novo alcance da ferramenta, após a disponibilização de alertas aos agentes de contratação no Compras.gov.br?"
- **Escopo:** governança e controle da ferramenta. Ficam fora a eficácia técnica das trilhas e o código-fonte.
- **Método:** análise documental de fontes públicas (manual, notícias oficiais, relatórios, normas, jurisprudência do TCU), interpretada à luz da literatura da disciplina. Os critérios de avaliação vêm do PL 2338/2023, do AI Act, da LGPD, da Lei 14.133 e do Acórdão TCU 1.139/2022.
- **Limitações:** não há acesso a dados internos, métricas de acurácia nem custo. **Declaração de conflito de interesse.**

### 4.3 Análise [O2–O4], cerca de 6 páginas

**3.1 Diagnóstico à luz da literatura [O2] (1,5 pág.)**. Ideias a mobilizar:
- **Da burocracia de balcão à burocracia de sistema** (Bovens e Zouridis, 2002): parte da discricionariedade migra para quem desenha as trilhas.
- **Viés de automação e adesão seletiva a conselhos algorítmicos** (Alon-Barkat e Busuioc, 2023; Parasuraman e Manzey, 2010). Risco duplo: o gestor que acata tudo e o que ignora tudo.
- **Accountability algorítmica** (Wieringa, 2020; Diakopoulos, 2016): quem responde pelo alerta?
- **Literatura brasileira sobre a ALICE** (Souto, Gomes e Riveros; Menezes e Resende; Garbaccio e Costa). Os textos estão em `Mestrado/Referencial_Teórico/`.
- **Literatura do professor:** Filgueiras, por exemplo Filgueiras e Almeida (2021), *Governance for the Digital World*. ⚠️ Verificar quais textos do docente estão na bibliografia da disciplina e citá-los, porque isso pesa em "diálogo com a literatura da disciplina".

**3.2 Benefícios (0,75 pág.)**
- Cobertura do universo de contratações.
- Análise diária e preventiva.
- Correção do edital antes da disputa.
- Exemplo de redução de cerca de R$ 100 mi em valor de referência.
- Priorização por materialidade (os "cifrões").
- Prêmios (ENAP 2023, Tesouro 2024).

**3.3 Riscos e classificação de risco de IA [O3] (1,5 pág.)**. Esta subseção é o coração da nota.
- Matriz de riscos: falso positivo, falso negativo, viés de automação, perfilamento de pessoas jurídicas e físicas (sócios, vínculos), LGPD, opacidade, deriva das trilhas, dependência de bases externas e "efeito inibidor" no gestor (ligação com o "apagão das canetas", texto que está no seu repositório).
- **Classificação de risco** (hipótese a testar na leitura dos textos):
  - **PL 2338/2023**, texto aprovado pelo Senado em dez/2024: a matéria está parada na Câmara, em comissão especial, desde out/2026 (confirmar na ficha oficial). Em princípio, a ferramenta **não se enquadra** nas hipóteses típicas de alto risco, porque não decide sobre acesso a benefícios, não faz identificação biométrica e não decide sobre pessoas.
  - **AI Act da UE** (Regulamento 2024/1689, Anexo III) como parâmetro comparado: chega à mesma conclusão.
  - **Fatores de agravamento:**
    - efeitos sobre atos administrativos e sobre empresas (alertas de "baixo capital social" e "quadro de funcionários insuficiente" funcionam como perfilamento);
    - escala nacional;
    - uso em função potencialmente sancionadora;
    - geração automática de tarefas de auditoria.
  - **Proposta de enquadramento:** "risco não alto (limitado), com adoção voluntária de salvaguardas próprias de alto risco", ou seja, avaliação de impacto algorítmico, supervisão humana documentada e registro.

**3.4 Requisitos de governança (1 pág.)**
- Papéis da CGU (dona), do MGI (plataforma) e das unidades usuárias. Sugestão: uma matriz RACI curta.
- Ciclo de vida das trilhas: criação, validação, versionamento e desativação.
- Transparência em camadas: categorias públicas e lógica detalhada só para os órgãos de controle.
- Métricas de desempenho.
- Relatório de impacto (art. 38 da LGPD).
- Canal de contestação.
- Metodologia de benefícios (divergência de 2024).

**3.5 Implicações para o controle externo e interno [O4] (1,25 pág.)**
- **Mudança de natureza do controle:** de corretivo para preventivo e concomitante. A 3ª linha (CGU) passa a alimentar a 1ª linha (art. 169 da Lei 14.133).
- **O algoritmo passa a pautar a agenda do controle:** a integração com o e-CGU cria tarefas automaticamente. Quem decide o que é auditado?
- **O registro do alerta e da justificativa vira evidência** em futura responsabilização. Daí a necessidade de segurança jurídica: LINDB, arts. 22 e 28 (dolo ou erro grosseiro).
- **Como o TCU audita a ALICE sem ler o código:**
  - documentação das trilhas;
  - logs;
  - teste de completude;
  - amostra de processos não alertados (falsos negativos);
  - reexecução de trilhas;
  - histórico de alterações dos editais;
  - metodologia de benefícios.
  - Fundamento: o Acórdão TCU 1.139/2022 determinou a criação de referencial para auditar IA.
- **Independência:** o TCU usa versão própria (Alice 360), o que traz risco de autorrevisão.

### 4.4 Conclusão (0,5 pág.)

A ferramenta é robusta e meritória. A governança, porém, foi desenhada para um instrumento **interno da auditoria** e ainda não foi plenamente ajustada ao uso **pela 1ª linha em escala nacional**.

### 4.5 Recomendações numeradas [O5]

Cada recomendação deve indicar o destinatário, o fundamento e o indicador de cumprimento.

| # | Recomendação | Destinatário |
|---|---|---|
| 1 | Instituir campo estruturado e obrigatório de tratamento do alerta no Compras.gov.br (acatado ou afastado, com motivação), que serve ao mesmo tempo de evidência e de retroalimentação das trilhas | CGU e MGI |
| 2 | Publicar indicadores por trilha: taxa de confirmação, taxa de tratamento e tempo de resposta | CGU |
| 3 | Elaborar avaliação de impacto algorítmico e relatório de impacto à proteção de dados (LGPD, art. 38) | CGU |
| 4 | Formalizar o ciclo de vida das trilhas (validação, versionamento, revisão periódica, desativação) | CGU |
| 5 | Padronizar e divulgar a metodologia de cálculo de benefícios | CGU |
| 6 | Criar instância de governança conjunta do acordo de cooperação, com papéis definidos | CGU e MGI |
| 7 | Avaliar periodicamente processos não alertados (falsos negativos) e testar as trilhas com abordagem adversarial (*red team*) | CGU |
| 8 | Orientar sobre responsabilização do agente que afasta o alerta de forma motivada (LINDB, art. 28), para evitar o "apagão das canetas" | CGU e AGU |
| 9 | Incluir a ALICE em auditoria de governança de IA, com base no referencial previsto no Acórdão 1.139/2022 | TCU |
| 10 | Estender as trilhas aos anteprojetos de contratação integrada, com cruzamento SINAPI/SICRO (ponte com a dissertação) | CGU |
| 11 | Difundir a adesão de estados, municípios e TCEs, com um guia mínimo de governança | CGU |

---

## 5. Base de evidências

**Já temos (com link e lido):**
- Página da Alice (CGU) e notícia de 30/12/2024: resultados e entes cadastrados.
- Notícia CGU de 16/12/2025 sobre a integração ao Compras.gov.br: termo de ciência, fundamentação dos alertas, justificativa e pregões.
- **Manual prático Alice v1.0 (dez/2025)**, 14 páginas: mais de 30 trilhas, mais de 40 bases, IA, e-CGU, limitações. Link: https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/alice/arquivos/sfc-manual-pratico-alice.pdf
- Página do Compras.gov.br sobre a Alice e as perguntas frequentes.
- Artigos do seu `Mestrado/Referencial_Teórico/`.

**A obter ou ler:**
- [ ] Revista da CGU v.14 n.26 (2022), relato técnico sobre a Alice (autores, datas, resultados).
- [ ] Texto do PL 2338/2023 aprovado pelo Senado: artigos sobre alto risco e sobre uso pelo poder público. Ficha de tramitação na Câmara.
- [ ] Regulamento (UE) 2024/1689 (AI Act): art. 6 e Anexo III.
- [ ] Acórdão TCU 1.139/2022-Plenário (texto oficial e data da sessão).
- [ ] Relatório de gestão ou de resultados da CGU de 2025 (números atualizados da Alice).
- [ ] Notícia do Compras.gov.br de 11/12/2025 (lançamento da integração).
- [ ] Slides e bibliografia da disciplina: modelo de "ondas" e textos do prof. Filgueiras.

**Correção do trabalho do Encontro 4:** naquele trabalho retirei "cruza CPF/CNPJ, sanções" por falta de fonte. O manual de dez/2025 confirma o cruzamento com mais de 40 bases (sanções, vínculos empregatícios, Receita Federal) e mais de 30 trilhas. Se quiser, atualizo aquele documento.

---

## 6. Bibliografia preliminar (conferir cada item antes de citar)

- ALON-BARKAT, S.; BUSUIOC, M. Human–AI interactions in public sector decision making: "automation bias" and "selective adherence" to algorithmic advice. *Journal of Public Administration Research and Theory*, v. 33, n. 1, 2023.
- BOVENS, M.; ZOURIDIS, S. From street-level to system-level bureaucracies. *Public Administration Review*, v. 62, n. 2, 2002.
- BRASIL. Lei nº 14.133/2021 (art. 169); Lei nº 13.709/2018 (LGPD); Decreto-Lei nº 4.657/1942 (LINDB, arts. 22 e 28); Lei nº 14.129/2021.
- BRASIL. Senado Federal. Projeto de Lei nº 2.338/2023 (texto aprovado em dez/2024).
- BRASIL. TCU. Acórdão nº 1.139/2022-Plenário.
- CGU. *Manual prático: solução Alice*. Versão 1.0. Brasília: CGU/SFC, dez. 2025.
- DUNLEAVY, P. et al. New public management is dead: long live digital-era governance. *JPART*, v. 16, n. 3, 2006.
- JANOWSKI, T. Digital government evolution: from transformation to contextualization. *Government Information Quarterly*, v. 32, n. 3, 2015.
- OECD. *The OECD Digital Government Policy Framework*. Paris: OECD, 2020.
- SOUTO, A. L.; GOMES, V. C.; RIVEROS, J. L. T. Inteligência artificial em auditoria de licitações: o caso Alice na CGU e no TCU (no seu repositório).
- MENEZES, A. P. V. C.; RESENDE, C. C. Inteligência artificial para identificação de indícios de fraude e corrupção em compras públicas no TCU (no seu repositório).
- UNIÃO EUROPEIA. Regulamento (UE) 2024/1689 (AI Act).
- WIERINGA, M. What to account for when accounting for algorithms. *FAccT*, 2020.
- \+ textos do prof. Filgueiras da bibliografia da disciplina.

---

## 7. Cronograma até 10/12 (com divisão para a dupla)

| Dia | Tarefa | Quem |
|---|---|---|
| **qui 03/12** | Fechar o objeto com a dupla. Conferir nos slides qual modelo de "ondas" a disciplina usa. Confirmar o prazo de entrega do texto | Os dois |
| **sex 04/12** | Leitura dirigida: PL 2338 e AI Act (A); Revista da CGU 2022, Acórdão 1.139/2022 e manual (B) | A / B |
| **sáb 05/12** | Redação: Contexto e ondas, Escopo e método, Diagnóstico (A); Benefícios e Riscos, com a classificação (B) | A / B |
| **dom 06/12** | Redação: Governança e Implicações para o controle (B, núcleo de peso 1,2); Conclusão (A) | A / B |
| **seg 07/12** | Recomendações numeradas (juntos); referências ABNT; revisão cruzada (cada um revisa a parte do outro) | Os dois |
| **ter 08/12** | Formatação final e PDF; slides (cerca de 12) | A texto / B slides |
| **qua 09/12** | Dois ensaios cronometrados (18 min) e simulação da arguição (seção 9) | Os dois |
| **qui 10/12** | Apresentação | Os dois |

---

## 8. Roteiro da apresentação (20 min)

| Min | Slide | Conteúdo |
|---|---|---|
| 0–1 | Título | Pergunta-provocação: "quem controla o algoritmo do controle?" |
| 1–3 | Objeto | O que é a ALICE e o que mudou em dez/2025 |
| 3–5 | Ondas | Linha do tempo 2014 → 2025 → próximas fases |
| 5–8 | Diagnóstico | Burocracia de sistema, viés de automação, accountability |
| 8–10 | Benefícios | Números e exemplo concreto, com a ressalva das divergências |
| 10–14 | Riscos e classificação | Matriz de riscos e o raciocínio da classificação (PL 2338 e AI Act) |
| 14–17 | Controle | Como auditar a ALICE; e-CGU; justificativa como evidência |
| 17–19 | Recomendações | As 5 principais, com destinatários |
| 19–20 | Fecho | Conclusão em uma frase e desdobramentos |

---

## 9. Perguntas prováveis da banca (preparar respostas)

1. **"Você é da CGU. A avaliação é independente?"** Declaramos o conflito, usamos só fontes públicas e as recomendações são críticas à própria CGU (métricas, metodologia de benefícios, relatório de impacto).
2. **"Isso não repete o trabalho da matriz?"** Lá a pergunta era *ex ante* (adequação). Aqui é *ex post* (governança após dez/2025), com evidências novas (manual, integração, e-CGU).
3. **"A ALICE é mesmo IA ou só regras?"** O manual afirma que há classificadores de IA e trilhas com IA, mas a maioria das trilhas é baseada em regras. Isso pesa na classificação de risco e na transparência.
4. **"Por que não é alto risco?"** Ela não decide sobre direitos nem benefícios; apenas sinaliza para decisão humana. Mas os fatores de agravamento justificam salvaguardas voluntárias.
5. **"Como o TCU audita sem acesso ao código?"** Auditando governança, processo e resultados, com a lista de evidências da seção 4.3.
6. **"Os resultados divulgados são confiáveis?"** Há divergência entre fontes oficiais para 2024. Por isso existe a Recomendação 5.
7. **"O alerta não vai paralisar o gestor?"** É o risco do efeito inibidor. A Recomendação 8 trata disso (LINDB, art. 28).
8. **"É replicável?"** Sim: há 126 entes cadastrados, e a Recomendação 11 propõe um guia de governança.

---

## 10. Riscos do próprio trabalho

| Risco | Mitigação |
|---|---|
| Parecer repetitivo | Pergunta, marco e recomendações diferentes; citar o Encontro 4 como etapa preliminar |
| Conflito de interesse | Declaração expressa e só fontes públicas |
| PL 2338 ainda não é lei | Usar como "parâmetro normativo em tramitação" e combinar com o AI Act |
| Falta de dados internos (métricas, custos) | Transformar a lacuna em achado e recomendação |
| Passar de 12 páginas | Seguir o orçamento de páginas da seção 4; a matriz de riscos vai em tabela |
| Modelo de "ondas" diferente do usado pela disciplina | Confirmar nos slides antes de redigir a seção 1 |

---

## 11. Desdobramentos

- **Artigo:** "Governança de IA de controle na 1ª linha: o caso Alice", com método documental ampliado e, se possível, entrevistas.
- **Dissertação:** a NT funciona como estudo de caso de **controle preventivo baseado em IA**, que é o eixo do seu artigo sobre contratação integrada. A Recomendação 10 é a ponte.
