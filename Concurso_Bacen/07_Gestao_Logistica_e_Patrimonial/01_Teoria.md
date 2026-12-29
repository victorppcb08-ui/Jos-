# Gestão Logística e Patrimonial — Teoria

> **Peso na prova:** 8 questões × 1,2 = 9,6 pontos. É a disciplina com mais **cálculo** nos Específicos (ponto de pedido, giro, custo médio, depreciação) e com a parte de **licitações**, que também cai em Orçamentária e Financeira.
>
> **Referências-base:** Petrônio Garcia Martins e Paulo Renato Campos Alt (*Administração de Materiais e Recursos Patrimoniais*); Marco Aurélio P. Dias (*Administração de Materiais*); Hamilton Pozo; Idalberto Chiavenato; Ronald Ballou (*Gerenciamento da Cadeia de Suprimentos*); Jorge Jacoby Fernandes, Marçal Justen Filho e Rafael Oliveira (licitações); Marilena Leite Paes (*Arquivo: Teoria e Prática*); MCASP, 11ª edição; Lei nº 14.133/2021.
>
> **Legenda:** 💡 BIZU · ⚠️ ALERTA · 🎯 APOSTA.

## 1. Recursos materiais e patrimoniais

| | **Materiais** | **Patrimoniais** |
|---|---|---|
| O que são | Itens que entram no processo e são **consumidos** ou estocados | Bens que **permanecem** (prédios, equipamentos, veículos) |
| Registro | **Estoque** (circulante) | **Imobilizado** (não circulante) |
| Controle | Almoxarifado | Tombamento e inventário |

**Objetivo da administração de materiais:** ter o material **certo**, na **quantidade** certa, no **momento** certo, no **local** certo, com **qualidade** e ao **menor custo total**.

⚠️ **ALERTA:** há **conflito de objetivos**: estoque alto dá segurança, mas imobiliza capital; estoque baixo libera capital, mas aumenta o risco de falta. A boa gestão busca o **equilíbrio**.

**Material permanente × de consumo.** A Lei nº 4.320/1964 considera **permanente** o de duração **superior a dois anos** (art. 15, § 2º). A Portaria STN nº 448/2002 traz critérios para considerar **consumo**: **durabilidade** (até 2 anos), **fragilidade**, **perecibilidade**, **incorporabilidade** e **transformabilidade**. Basta **um**.

💡 **BIZU:** **D**ois **F**ilhos **P**equenos **I**nventam **T**udo = **D**urabilidade, **F**ragilidade, **P**erecibilidade, **I**ncorporabilidade, **T**ransformabilidade.

**Classificação dos bens públicos (Código Civil, art. 99):** uso **comum** do povo (ruas, praças), uso **especial** (edifício do Bacen) e **dominicais** (sem destinação). Os dois primeiros são **inalienáveis enquanto afetados**; os dominicais podem ser alienados, observada a lei. Nenhum está sujeito a **usucapião**.

## 2. Nível de serviço 🎯

É o quanto o sistema logístico **atende** ao cliente/usuário.

- **Atendimento:** proporção de pedidos atendidos. **NS = requisições atendidas ÷ requisições efetuadas.**
- **Pontualidade:** entregas **no prazo** ÷ total de entregas.
- **Flexibilidade:** capacidade de responder a mudanças de volume, mistura, local ou prazo.

*Exemplo:* 1.200 requisições, 1.140 atendidas → NS = 1.140 ÷ 1.200 = **95%**.

⚠️ **ALERTA:** a relação nível de serviço × custo **não é linear**: chegar perto de 100% exige estoques desproporcionalmente altos.

**OTIF** (*on time in full*): no prazo **e** completo. **SLA:** acordo de nível de serviço, com metas e consequências.

## 3. Ética na administração de materiais

- **Conflito de interesses**, presentes e favorecimento de fornecedor são vedados. Use critérios **objetivos**, transparência e registro.
- **Segregação de funções:** quem **pede** não deve comprar, receber, atestar e pagar sozinho.
- **Lei nº 14.133/2021, art. 9º:** o agente não pode restringir a competição, criar preferências impertinentes nem **opor resistência injustificada** ao andamento do processo.
- **Sigilo:** não antecipar informação a um só licitante.
- **Sustentabilidade:** logística reversa e critérios ambientais integram a compra responsável.

## 4. Função suprimento

### 4.1 Previsão da demanda 🎯

- **Qualitativos:** opinião de especialistas, **Delphi** (rodadas anônimas), pesquisa com usuários.
- **Quantitativos:** séries temporais e modelos causais (regressão).

| Método | Cálculo | Exemplo (consumo: 90, 100, 110, 120) |
|---|---|---|
| Último período | Repete o último valor | 120 |
| **Média móvel** (3) | Média dos 3 últimos | (100 + 110 + 120) ÷ 3 = **110** |
| **Média ponderada** (0,2; 0,3; 0,5) | Peso maior ao recente | 20 + 33 + 60 = **113** |
| **Suavização exponencial** | Pₜ₊₁ = Pₜ + α × (Rₜ − Pₜ) | Prev. 110, real 120, α = 0,3 → **113** |

**Padrões:** horizontal (constante), **tendência**, **sazonalidade** (repete em períodos conhecidos) e aleatório.

⚠️ **ALERTA:** α **alto** reage mais às mudanças recentes; α **baixo** suaviza mais.

### 4.2 Reposição de estoques 🎯🎯

| Conceito | Fórmula |
|---|---|
| **Estoque de segurança (ES)** | Simples: consumo × atraso (ou × fator de segurança) |
| **Ponto de pedido (PP)** | **PP = D × TR + ES** |
| **Estoque máximo** | ES + lote de compra |
| **Estoque médio** | ES + lote ÷ 2 |
| **Giro (rotatividade)** | Consumo (ou custo) do período ÷ estoque médio |
| **Cobertura** | Estoque médio ÷ consumo médio (= período ÷ giro) |
| **LEC** (lote econômico) | √(2 × D × Cp ÷ Ca) |

*D* = consumo médio; *TR* = tempo de reposição; *Cp* = custo de **um pedido**; *Ca* = custo **anual** de armazenar uma unidade.

*Exemplo:* consumo de 20 unidades/dia, TR = 15 dias, ES = 100. PP = 20 × 15 + 100 = **400**. Se o saldo chegar a 400, dispara-se a compra.

*Exemplo de LEC:* D = 3.600/ano, Cp = R$ 50, Ca = R$ 4. LEC = √(2 × 3.600 × 50 ÷ 4) = √90.000 = **300 unidades**, ou 12 pedidos por ano.

⚠️ **ALERTA:** iguale as **unidades de tempo**. Consumo **mensal** com TR em **dias** é a pegadinha preferida: divida por 30 antes.

⚠️ **ALERTA:** no LEC, o custo de **pedir** iguala-se ao de **armazenar**, e o custo total é **mínimo**.

- **Sistema de ponto de pedido (Q, revisão contínua):** quantidade **fixa**, intervalo **variável**.
- **Revisão periódica (P):** intervalo **fixo**, quantidade **variável**.
- **Duas gavetas:** quando acaba a primeira, pede-se. Útil para itens **C**.
- **Just in time:** produção **puxada**, estoque mínimo, fornecedor confiável; *kanban* é o cartão de sinalização.
- **MRP:** calcula necessidades de itens de demanda **dependente**.

**TR** = tempo de emissão do pedido + preparação pelo fornecedor + transporte e recebimento.

### 4.3 Compras e contratações: Lei nº 14.133/2021 🎯🎯

**Princípios (art. 5º):** legalidade, impessoalidade, moralidade, publicidade, eficiência, interesse público, probidade, igualdade, **planejamento**, transparência, eficácia, **segregação de funções**, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável.

**Planejamento de compras (art. 40):** consumo anual, padronização, **parcelamento** (se viável e vantajoso), responsabilidade fiscal, guarda adequada e SRP, quando pertinente.

**Fases (art. 17):** preparatória → divulgação do edital → propostas e lances → **julgamento** → **habilitação** → recursal → homologação.

💡 **BIZU:** **P**re**D**i **P**ropostas, **J**ulguei, **H**abilitei, **R**ecorreram, **H**omologuei. A **inversão** (habilitar antes) exige ato **motivado** e previsão no edital.

#### Modalidades (art. 28)

| Modalidade | Objeto | Critério |
|---|---|---|
| **Pregão** | Bens e serviços **comuns** (obrigatório) | Menor preço ou maior desconto |
| **Concorrência** | Bens e serviços **especiais**, obras e serviços de engenharia comuns e especiais | Todos, salvo maior lance |
| **Concurso** | Trabalho técnico, científico ou artístico | Melhor técnica ou conteúdo artístico |
| **Leilão** | **Alienação** de imóveis e de móveis inservíveis ou legalmente apreendidos | **Maior lance** |
| **Diálogo competitivo** | Inovação, soluções não disponíveis sem adaptação | Definido após o diálogo |

⚠️ **ALERTA:** **não existem mais** tomada de preços e convite. Modalidade é definida pelo **objeto**, e **não pelo valor**. É vedado criar outras ou **combiná-las**.

⚠️ **ALERTA:** o edital fala em "tipos de licitação" (termo da lei antiga). Hoje são **critérios de julgamento** (art. 33): **menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance, maior retorno econômico**.

- **Maior retorno econômico:** exclusivo de **contrato de eficiência**.
- **Modos de disputa:** aberto e fechado. O **fechado isolado** é vedado em menor preço/maior desconto; o **aberto** é vedado em técnica e preço.
- **Menor dispêndio** pode considerar o **ciclo de vida** (manutenção, reposição, depreciação, impacto ambiental).

**Prazos mínimos (art. 55), em dias úteis:**

| Objeto | Prazo |
|---|---|
| Bens, menor preço/maior desconto | **8** |
| Bens, demais casos | 15 |
| Serviços comuns e obras comuns, menor preço/maior desconto | **10** |
| Serviços e obras especiais, menor preço/maior desconto | 25 |
| Maior lance | 15 |
| Técnica e preço; melhor técnica | 35 |
| Contratação integrada | 60 |
| Contratação semi-integrada | 35 |

#### Pregão e pregão eletrônico

- Conduzido pelo **pregoeiro**, com equipe de apoio.
- **Não se aplica** a serviço técnico especializado **predominantemente intelectual**, nem a obras e serviços de engenharia, **salvo serviço comum de engenharia**.
- Forma **eletrônica é a preferencial**; a presencial exige motivação, com sessão gravada em áudio e vídeo.
- Recurso: intenção **imediata**; razões em **3 dias úteis**.
- **Negociação** com o primeiro colocado, após o julgamento.

#### Contratação direta

| **Inexigibilidade** (art. 74) | **Dispensa** (art. 75) |
|---|---|
| Competição **inviável** | Competição possível, mas a lei **autoriza** não licitar |
| Rol **exemplificativo** | Rol **taxativo** |
| Fornecedor exclusivo, artista consagrado, serviço técnico com notória especialização, credenciamento, imóvel singular | Baixo valor, emergência, licitação deserta/fracassada (até 1 ano), entre outros |

- **Baixo valor em 2026** (Decreto nº 12.807/2025): obras, serviços de engenharia e manutenção de veículos: inferior a **R$ 130.984,20**; outros serviços e compras: inferior a **R$ 65.492,11**.
- **Emergência/calamidade:** contrato de até **1 ano**, sem prorrogação e vedada a recontratação da mesma empresa com base no mesmo inciso (o STF, na ADI 6.890, admite a recontratação se a soma não passar de 1 ano).
- **Publicidade:** a dispensa por valor terá, preferencialmente, aviso por **3 dias úteis**.

⚠️ **ALERTA:** os valores são **atualizados todo ano** por ato do Poder Executivo. Não localizamos, até 29/12/2026, o ato com os valores de **2027**: confira no PNCP em janeiro. A FGV costuma cobrar mais a **regra** do que o centavo.

⚠️ **ALERTA:** **inexigibilidade é vedada para publicidade e divulgação.**

#### Sistema de Registro de Preços (SRP) 🎯

- **É procedimento auxiliar**, e **não modalidade** (art. 78). Os demais: credenciamento, pré-qualificação, manifestação de interesse e registro cadastral.
- Usa **pregão ou concorrência**; também cabe em contratação direta para atender mais de um órgão.
- **Ata:** vigência de **1 ano**, prorrogável por igual período, se comprovado preço vantajoso. O contrato dela decorrente segue sua própria vigência.
- **Não obriga** a Administração a contratar; **obriga** o fornecedor. A Administração pode licitar à parte, com motivação.
- Critério: **menor preço ou maior desconto** sobre tabela.
- **Intenção de registro de preços:** mínimo de **8 dias úteis**, dispensável se o gerenciador for o único contratante.

| Quem | Papel |
|---|---|
| **Gerenciador** | Conduz e gerencia a ata |
| **Participante** | Participa desde o início |
| **Não participante ("carona")** | Adere depois |

**Limites da carona:** até **50%** dos quantitativos por órgão aderente e, no total das adesões, até o **dobro** do quantitativo de cada item registrado. Exige justificativa de vantagem, preço compatível e aceitação do gerenciador e do fornecedor.

⚠️ **ALERTA:** órgão **federal** não adere a ata gerenciada por **Município, Estado ou DF** (art. 86, § 8º).

⚠️ **NOVIDADE 2025/2026:** a **Lei nº 15.266/2025** criou o **Sicx — Sistema de Compras Expressas**, com contratação por **credenciamento** no comércio eletrônico, para bens e serviços comuns padronizados. Foi regulamentado pelo **Decreto nº 13.106/2026**, em vigor desde setembro de 2026. Não é nova modalidade.

#### Planejamento da contratação

**DFD** (demanda) → **PCA** (plano anual) → **ETP** (estudo da solução) → **TR** (definição do objeto) → **pesquisa de preços** → edital. Detalhes na apostila 08.

**Seleção de fornecedores (visão da Administração):** qualidade, preço, prazo, capacidade, idoneidade. Avaliação posterior alimenta o cadastro. **Fonte única** (por escolha) ≠ **exclusiva** (só um existe) ≠ **múltipla**.

**Habilitação:** jurídica; técnica; fiscal, social e trabalhista; econômico-financeira. **Sanções:** advertência; multa (**0,5% a 30%**); impedimento de licitar (até **3 anos**, no ente federativo que aplicou); inidoneidade (**3 a 6 anos**, em **todos** os entes).

### 4.4 Economicidade na função suprimento

Economicidade é obter o **melhor resultado com o menor custo**, sem perder qualidade. **Menor preço de etiqueta não é menor custo total** (TCO: aquisição + uso + manutenção + descarte). Ferramentas: economia de escala, compras compartilhadas, SRP, padronização, análise de valor e "fazer ou comprar".

## 5. Função armazenagem

### 5.1 Especificação, classificação e codificação

**Classificar** = catalogar + simplificar + especificar + normalizar + padronizar + codificar.

- **Simplificação:** reduzir a diversidade de itens com a mesma finalidade.
- **Especificação:** descrição detalhada.
- **Normalização:** normas de **uso** dos materiais. **Padronização:** fixar **medidas e formatos** iguais.
- **Codificação:** **alfabética**, **alfanumérica** ou **numérica/decimal** (mais usada). Referências: *Federal Supply Classification* (FSC) e, no governo federal, **CATMAT/CATSER**.

**Atributos de um bom sistema de classificação:** **abrangência**, **flexibilidade** e **praticidade**.

### 5.2 Classificação ABC 🎯

| Classe | Itens (aprox.) | **Valor** (aprox.) | Controle |
|---|---|---|---|
| **A** | 20% | 80% | **Rigoroso**, menor estoque de segurança relativo, inventário frequente |
| **B** | 30% | 15% | Intermediário |
| **C** | 50% | 5% | Simples, lotes maiores |

**Passos:** consumo anual × custo unitário → ordenar em ordem **decrescente de valor** → acumular → percentuais → classes.

⚠️ **ALERTA:** o critério é o **valor total consumido**, e não o preço unitário nem a quantidade.

| Outras | Critério |
|---|---|
| **XYZ** | **Criticidade**: X (baixa), Y (média), **Z (vital, sem similar)** |
| **PQR** | **Popularidade/frequência** de movimentação |
| **123** | **Dificuldade de aquisição** |

💡 **BIZU:** clipes = classe C no ABC, mas uma peça barata que paralisa a central de segurança é **C no ABC e Z no XYZ**. Uma classificação não substitui a outra.

### 5.3 Armazenagem, estocagem e movimentação

- **Critérios:** por **agrupamento/complementaridade**, **tamanho/peso**, **frequência** (alto giro perto da saída) e **especiais** (inflamáveis, perecíveis).
- **Leiaute:** aproveitar o espaço **cúbico**, reduzir percursos, garantir acesso, sinalização e segurança.
- **Técnicas:** **carga unitária** (paletização), **caixas/gavetas** (itens pequenos), **prateleiras**, **raques** (peças longas), **empilhamento**, **contêineres flexíveis**.
- **Estruturas:** porta-paletes convencional (acesso a **todos**), ***drive-in*** (**UEPS**; alta densidade), ***drive-through*** e **dinâmica** (**PEPS**), *push-back* (UEPS), *cantilever* (cargas longas).
- **Movimentação:** empilhadeiras, transpaletes, esteiras, pontes rolantes. **Leis:** menor distância, mínima manipulação, segurança, padronização, **gravidade**, aproveitamento do espaço.
- **PVPS/FEFO:** primeiro que **vence**, primeiro que sai. Essencial para itens com validade.

### 5.4 Recebimento e localização

**Quatro etapas:** entrada → **conferência quantitativa** → **conferência qualitativa** → **regularização**.

**Contagem cega:** o conferente **não** é informado da quantidade esperada.

**Lei nº 14.133/2021, art. 140 (compras):**

| Recebimento | Quem | Como |
|---|---|---|
| **Provisório** | Fiscal/responsável pelo acompanhamento | Forma **sumária**, com verificação posterior |
| **Definitivo** | **Servidor ou comissão** designada | **Termo detalhado** |

**Localização:** **fixa** (cada item com seu lugar; fácil de achar, desperdiça espaço) × **livre/aleatória** (melhor uso do espaço; exige controle rigoroso) × mista.

### 5.5 Embalagens de proteção

Funções: **contenção, proteção, comunicação/identificação e utilidade**. Níveis: primária (contato com o produto), secundária, terciária, quaternária e **unitização** (palete, contêiner). **Paletização** acelera a carga e reduz avarias; seu custo é o do palete e do espaço perdido.

### 5.6 Inventário físico e acurácia 🎯

| **Geral/periódico** | **Rotativo/cíclico** |
|---|---|
| Fim do período, **todos** os itens | Contagens **contínuas**, por grupos, durante o ano |
| Pode exigir **paralisação** | **Sem** parar as atividades |
| Difícil apurar causas | Causas identificadas logo |

**Acurácia = itens corretos ÷ itens contados × 100** (também pode ser medida em **valor**).

*Exemplo:* 500 itens contados, 480 corretos → **96%**.

**Tipos de inventário patrimonial:** anual, inicial, de transferência de responsabilidade, de extinção/transformação e eventual.

### 5.7 Avaliação financeira dos estoques 🎯

| Método | Saída valorada por | Com preços em **alta** |
|---|---|---|
| **PEPS/FIFO** | Primeiros preços | Estoque final **maior**, custo **menor** |
| **UEPS/LIFO** | Últimos preços | Estoque final **menor**, custo **maior**. Não aceito pelas normas contábeis nem pelo fisco |
| **Custo médio ponderado** | Média móvel | Intermediário |

⚠️ **ALERTA:** para o setor público, a **Lei nº 4.320/1964, art. 106, III**, manda avaliar os bens de almoxarifado pelo **preço médio ponderado das compras**.

*Exemplo:* 100 un. a R$ 10 + 300 un. a R$ 14 = R$ 5.200 ÷ 400 = **R$ 13,00**. Saída de 150 → R$ 1.950; saldo de 250 → R$ 3.250.

### 5.8 Custos na armazenagem

- **De pedido (obtenção):** pessoal de compras, transporte. **Caem** com lotes maiores.
- **De manutenção (carregamento):** capital, espaço, seguro, perdas, obsolescência. **Sobem** com o estoque.
- **De falta (ruptura):** paralisação, compra emergencial, imagem. Difícil de medir.
- **Independentes** da quantidade: aluguel do galpão.

## 6. Administração patrimonial

### 6.1 Ativo imobilizado

**Item tangível** mantido para uso na produção de bens ou serviços, ou para fins administrativos, **por mais de um exercício**. Reconhece-se quando for **provável** o benefício econômico ou potencial de serviços e o **custo for mensurável com base confiável** (MCASP).

- **Custo inicial:** preço de compra + impostos não recuperáveis + frete, instalação e outros custos **diretamente atribuíveis**. Treinamento e despesas administrativas **não** integram.
- **Recebido em doação:** pelo **valor justo** na data da aquisição.
- **Gastos posteriores:** aumentam a vida útil, a capacidade ou o desempenho → **capitalizam**. Manutenção rotineira → **despesa** (VPD).

### 6.2 Depreciação, amortização e exaustão 🎯

| | Incide sobre |
|---|---|
| **Depreciação** | Bens **tangíveis** (uso, desgaste, obsolescência) |
| **Amortização** | **Intangíveis** com vida útil definida (*software*) |
| **Exaustão** | Recursos naturais **esgotáveis** |

- **Valor depreciável** = custo − **valor residual**. **Valor contábil líquido** = custo − depreciação acumulada − perdas por redução ao valor recuperável.
- **Cotas constantes** (linear): (custo − residual) ÷ vida útil. **Soma dos dígitos**: decrescente. **Unidades produzidas**: conforme o uso.
- **Não se depreciam:** **terrenos**, bens culturais (obras de arte, antiguidades) com vida útil indeterminada e animais para exposição e preservação.
- **Início:** quando o bem está **disponível para uso**. **Não cessa** porque o bem ficou ocioso ou foi retirado temporariamente de uso, salvo quando totalmente depreciado (ou no método por unidades, sem produção).

*Exemplo:* equipamento de R$ 8.000, residual de 10%, vida útil de 5 anos. Depreciável = 7.200; anual = **R$ 1.440**; mensal = R$ 120. Após 3 anos: 8.000 − 4.320 = **R$ 3.680**.

⚠️ **ALERTA:** a depreciação é **VPD** e **não** é despesa orçamentária: não exige empenho nem saída de caixa.

- **Reavaliação** (ajuste ao valor justo) e ***impairment*** (redução ao valor **recuperável**, isto é, o maior entre valor justo líquido de despesas de venda e valor em uso).

### 6.3 Tombamento e controle

**Tombamento:** identificação e registro do bem no patrimônio, com número **único** (plaqueta, etiqueta, RFID, gravação). Segue-se a **carga patrimonial** com **termo de responsabilidade**.

- **Formas de ingresso (incorporação):** compra, doação, cessão, permuta, produção interna, apropriação, dação em pagamento.
- **Lei nº 4.320/1964, arts. 94 a 96:** registros **analíticos** dos bens permanentes, com indicação dos **responsáveis**; registros **sintéticos** na contabilidade; inventário **analítico** por unidade.
- Bens podem ser dispensados de plaqueta quando impraticável (ex.: livros, com carimbo), **sem** dispensar o controle.
- **SIADS:** sistema federal de gestão de almoxarifado, patrimônio e frota.

⚠️ **ALERTA:** **tombamento patrimonial** (registro) ≠ **tombamento histórico** (proteção cultural).

### 6.4 Desfazimento e baixa: Decreto nº 12.785/2025 🎯🎯

⚠️ **NOVIDADE FORTE:** o **Decreto nº 12.785, de 19/12/2025**, **revogou o Decreto nº 9.373/2018** e trata da **circularidade** dos bens móveis na administração direta, autárquica e fundacional. Apostilas antigas estão desatualizadas.

| Classe | Condições de uso? | Critério |
|---|---|---|
| **Em uso regular** | Sim | Vantajoso e **aproveitado** ou com uso previsto |
| **Ocioso** | **Sim** | Vantajoso, mas **não aproveitado** |
| **Recuperável** | **Não** | Recuperação custa **até 50%** do valor de mercado **ou** custo-benefício justifica |
| **Antieconômico** | **Sim** | Uso ou manutenção **onerosos** ou de baixo rendimento (inclui **ineficiência energética** e obsolescência) |
| **Irrecuperável** | **Não** | Perdeu as características, ou recuperação custa **mais de 50%**, ou custo-benefício não justifica |

**Inservível** = **ocioso, recuperável, antieconômico ou irrecuperável**. Só o de **uso regular** fica fora.

💡 **BIZU:** perguntas em sequência: (1) **funciona?** Se sim: está sendo usado? é caro manter? (2) **Não funciona?** Vale consertar (até 50%)?

| Destino | Quais bens | Característica |
|---|---|---|
| **Cessão** | Ociosos e recuperáveis | **Precária**, prazo **determinado**; transfere só a **posse** |
| **Transferência** | Ociosos e recuperáveis | **Permanente**; **interna** (mesmo órgão, com **preferência**) ou externa (entre órgãos da União) |
| **Leilão** | Inservíveis sem interessados em cessão ou transferência | Maior lance |
| **Doação** | Inservíveis | Fins de **interesse social**, licitação dispensada. Antieconômicos e irrecuperáveis: preferência a **catadores** |
| **Permuta** | Ociosos e recuperáveis (uso regular, se vantajosa) | Licitação dispensada |
| **Descarte** | Antieconômicos e irrecuperáveis sem alienação viável | Equiparados a **resíduos ou rejeitos**, com destinação ambiental adequada |

- **Uso regular:** cessão e transferência só **excepcionalmente**, com justificativa.
- **Eletroeletrônicos:** doados a entidades indicadas pelo programa **Computadores para Inclusão**; sem manifestação em **30 dias**, seguem outra destinação.
- **Comissão** de avaliação: no mínimo **três** membros.

**Baixa patrimonial:** retirada do bem do acervo (alienação, perda, furto, sinistro, inutilização). Exige **processo formal** e registro contábil. Em extravio ou dano, apura-se a responsabilidade.

**Bens imóveis (Lei nº 14.133/2021, art. 76):** interesse público justificado, **avaliação**, **autorização legislativa** e **leilão**, salvo licitação dispensada. **Móveis:** interesse público, avaliação e leilão, sem autorização legislativa.

### 6.5 Imóveis, serviços gerais e manutenção predial 🎯

**Serviços gerais (*facilities*):** limpeza, vigilância, recepção, copa, transporte, jardinagem, energia. **Terceirização** de atividades de apoio (Decreto nº 9.507/2018): sem subordinação direta nem ingerência na administração da contratada; fiscalização por **resultado** (IMR, Instrumento de Medição de Resultado).

| Manutenção | Quando | Exemplo |
|---|---|---|
| **Corretiva** | **Após** a falha | Consertar bomba queimada |
| **Preventiva** | **Intervalos** predefinidos, tempo ou uso | Trocar filtros a cada 3 meses |
| **Preditiva** | Conforme a **condição**, por monitoramento | Termografia, análise de vibração e de óleo |

💡 **BIZU:** corre**TIVA** = já es**TÁ** quebrado. Preven**TIVA** = **calendário**. Predi**TIVA** = **sensor**.

- Corretiva pode ser **planejada** ou **não planejada** (emergencial, a mais cara).
- Referência técnica: **ABNT NBR 5674** (gestão da manutenção de edificações). Sistemas prediais: elétrico, hidrossanitário, climatização (**PMOC**, Lei nº 13.589/2018), elevadores, combate a incêndio.

## 7. Função documentação 🎯

### 7.1 Base legal e ciclo vital

**Lei nº 8.159/1991:** arquivos são **conjuntos** de documentos produzidos e recebidos em decorrência de atividades específicas, **qualquer que seja o suporte**.

| Idade | Uso | Valor | Local |
|---|---|---|---|
| **Corrente** | Frequente | **Primário** (administrativo, fiscal, legal) | **Junto** ao produtor |
| **Intermediária** | Eventual, aguarda destinação | Primário | Local de menor custo, acesso ao produtor |
| **Permanente** | Histórico, probatório, informativo | **Secundário** | Guarda **definitiva** |

⚠️ **ALERTA:** documentos de **valor permanente** são **inalienáveis e imprescritíveis**. A eliminação de documentos públicos depende de **autorização** da instituição arquivística, na sua esfera de competência.

**Princípios:** **proveniência** (não misturar fundos), **ordem original**, **organicidade**, **unicidade**, **integridade** (indivisibilidade), **cumulatividade**.

### 7.2 Protocolo

Atividades: **recebimento, registro (autuação), classificação, distribuição, tramitação (controle e movimentação) e expedição**. O **NUP** (Número Único de Protocolo) identifica o processo. No Poder Executivo federal, o processo **eletrônico** é a regra (Decreto nº 8.539/2015).

⚠️ **ALERTA:** correspondência **oficial ostensiva** é aberta pelo protocolo. A **particular** e a **sigilosa** são encaminhadas **fechadas** ao destinatário.

- **Classificar documento** (gestão) = atribuir código do **plano de classificação**, por função e atividade.
- **Juntada:** **anexação** (definitiva) × **apensação** (temporária).

### 7.3 Arquivamento

- **Métodos básicos:** **alfabético**, **geográfico**, **numérico** (simples, cronológico, dígito-terminal) e **ideográfico** (por assunto).
- **Sistema direto** (busca no próprio arquivo: alfabético, geográfico) × **indireto** (exige índice: numérico). O alfanumérico é **semi-indireto**.
- **Regras de alfabetação:** último sobrenome primeiro ("Souza, Ana"); **não** se separam sobrenomes compostos por adjetivo ou hífen ("Castelo Branco, Camilo"), nem os com "São/Santo/Santa"; **parentesco** (Filho, Júnior, Neto) acompanha o sobrenome ("Almeida Filho, João"); partículas (de, da) não contam.
- **Arranjo** = organização na fase **permanente**. **Arquivamento** = correntes.

💡 **BIZU:** no **dígito-terminal**, lê-se da **direita para a esquerda**: 52-63-**19** começa pela gaveta 19.

### 7.4 Sigilo e proteção (LAI, Lei nº 12.527/2011) 🎯

| Grau | Prazo **máximo** | Prorrogação |
|---|---|---|
| **Ultrassecreta** | **25 anos** | Uma vez, por até 25 anos |
| **Secreta** | **15 anos** | Não há |
| **Reservada** | **5 anos** | Não há |

- O prazo conta da **produção** do documento. Informação **pessoal** (intimidade, vida privada, honra, imagem): acesso restrito por até **100 anos**.
- **Classificação de sigilo** (grau) ≠ **classificação arquivística** (assunto).
- "**Confidencial**" **não existe mais** como grau de sigilo.
- **Preservação:** controle de temperatura, umidade e luz, higienização, cópia de segurança, migração de formato. **Digitalização** para substituir o papel deve seguir a Lei nº 12.682/2012 e o Decreto nº 10.278/2020; documentos de valor **histórico** não podem ser descartados após digitalizados.

### 7.5 Tabela de temporalidade (TTD) 🎯

Instrumento que define **prazos de guarda** nas fases corrente e intermediária e a **destinação final** (**eliminação ou guarda permanente**). Resulta da **avaliação**, feita por comissão permanente, e é **aprovada** por autoridade competente.

- **Plano de classificação** diz **onde** o documento se encaixa; a **TTD** diz **por quanto tempo** e **que fim** terá.
- **Eliminação:** listagem de eliminação + edital de ciência + termo de eliminação.

💡 **BIZU:** da fase corrente para a intermediária = **transferência**. Para a permanente = **recolhimento**. ("**R**ecolhido = **R**epouso eterno".)

⚠️ **ALERTA:** um documento pode ir da fase corrente **direto** para a permanente ou para a eliminação. A passagem pela intermediária **não é obrigatória**.

## Revisão-relâmpago

1. PP = D × TR + ES. Iguale as unidades de tempo.
2. Estoque médio = ES + lote ÷ 2. Giro = consumo ÷ estoque médio.
3. ABC = **valor consumido**. XYZ = criticidade.
4. Almoxarifado público: **preço médio ponderado**.
5. Modalidade é pelo **objeto**. Cinco: pregão, concorrência, concurso, leilão, diálogo competitivo.
6. SRP é **procedimento auxiliar**: ata de 1 ano + 1.
7. Carona: 50% por órgão; dobro no total.
8. Depreciação não exige empenho. Terreno não deprecia.
9. Decreto nº 12.785/2025: inservível tem **quatro** classes; 50% é a linha entre recuperável e irrecuperável.
10. Cessão é **precária**; transferência, **permanente**.
11. Preventiva = calendário; preditiva = condição.
12. Transferência → intermediário; recolhimento → permanente.
13. Sigilo: 25, 15 e 5 anos. Pessoal: até 100.
