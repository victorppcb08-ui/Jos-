# Segurança Institucional — Teoria

> **Peso na prova:** 8 questões × 1,2 = 9,6 pontos. Disciplina **rara** em concursos, com pouco material no mercado: quem estuda aqui ganha vantagem. A cobrança provável é **conceitual e por casos** (o que é ameaça? qual resposta ao risco? que golpe foi aplicado?).
>
> **Referências-base:** Antonio Celso Ribeiro Brasiliano (*Gestão e Análise de Riscos Corporativos*; método Brasiliano); Marcos Sêmola (*Gestão da Segurança da Informação*); Adriana Beal; ABNT NBR ISO 31000 (riscos), ISO/IEC 27001, 27002 e 27005 (segurança da informação), ISO 22301 (continuidade) e ISO 22361 (crises); COSO; Donald Cressey e ACFE (fraudes); Leonard Fuld, Larry Kahaner e Elisabeth Gomes/Fabiane Braga (inteligência competitiva); Decreto nº 12.572/2025 (PNSI); Decreto nº 12.573/2025 (E-Ciber); cartilhas do CERT.br.
>
> **Legenda:** 💡 BIZU · ⚠️ ALERTA · 🎯 APOSTA.

## 0. Contexto no Banco Central

A **Lei nº 9.650/1998, art. 5º, IX**, atribui ao Técnico a "**execução e supervisão das atividades de segurança institucional do Banco Central do Brasil, especialmente no que se refere aos serviços do meio circulante e à proteção de autoridades internas**". No exercício dessa atribuição, a lei autoriza a condução de veículos e o **porte de arma**, observadas a habilitação técnica e a Lei nº 10.826/2003 (§§ 1º e 2º). Isso explica a disciplina e fornece o contexto dos casos: numerário, autoridades, instalações e informação.

**Segurança institucional (orgânica):** medidas para **prevenir, detectar, obstruir e neutralizar** ameaças a **pessoas, áreas e instalações, material/numerário, informação e imagem**.

| Segmento | Exemplos |
|---|---|
| Pessoal | Seleção, credenciamento, desligamento seguro |
| Áreas e instalações | Barreiras, controle de acesso, CFTV, vigilância |
| Material e valores | Transporte e guarda de numerário, inventário |
| Informação, documentos e TI | Classificação, senhas, criptografia |

⚠️ **NOVIDADE:** a **Lei nº 14.967/2024 (Estatuto da Segurança Privada)** revogou a antiga Lei nº 7.102/1983. Serviços de segurança privada dependem de **autorização prévia da Polícia Federal**.

## 1. Gerenciamento de riscos aplicado à segurança 🎯🎯

### 1.1 Vocabulário (decore e saiba reconhecer no caso)

| Termo | Conceito | No cofre de uma gerência regional |
|---|---|---|
| **Ativo** | Tudo que tem **valor** para a organização | Numerário, servidores, sistema, imagem |
| **Ameaça** | Causa **potencial** de incidente | Quadrilha, incêndio, *hacker* |
| **Vulnerabilidade** | **Fraqueza** de ativo ou controle que pode ser explorada | Câmera quebrada, porta sem trava |
| **Probabilidade** | Chance de ocorrer | Alta, média, baixa |
| **Impacto** (consequência) | Efeito sobre os objetivos | Perda financeira, vidas, reputação |
| **Risco** | **Efeito da incerteza nos objetivos** (ISO 31000) | Possibilidade de roubo |
| **Incidente** | Evento que **ocorreu** e compromete ou pode comprometer | Tentativa de invasão |
| **Controle/salvaguarda** | Medida que modifica o risco | Vigilância, trava, *backup* |

💡 **BIZU:** ameaça vem **de fora do ativo** e não se elimina com facilidade; vulnerabilidade está **no ativo ou no controle** e **se corrige**. "Fraqueza" = **vulnerabilidade**.

⚠️ **ALERTA:** para a ISO 31000, risco pode ter efeito **positivo ou negativo**. Ameaça **sem** vulnerabilidade, ou vulnerabilidade **sem** ameaça, tende a gerar risco baixo.

**Risco operacional** (definição usada no sistema financeiro): possibilidade de **perdas** por falha, deficiência ou inadequação de **processos internos, pessoas ou sistemas**, ou por **eventos externos**. Inclui o risco **legal**. Exemplos: **fraude interna**, fraude externa, demandas trabalhistas, danos a ativos físicos, falhas de TI, interrupção de atividades.

### 1.2 Ativos: identificação e classificação

- **Tangíveis** (prédios, equipamentos, numerário) × **intangíveis** (informação, reputação, conhecimento).
- **Primários** (processos e informação) × **de suporte** (hardware, software, rede, pessoas, local).
- Classifique por **valor, criticidade, sensibilidade e dependência**. Todo ativo tem **responsável (proprietário)**.

### 1.3 Processo (ISO 31000)

**Escopo, contexto e critérios** → **identificação** → **análise** → **avaliação** → **tratamento**, com **comunicação e consulta**, **monitoramento e análise crítica** e **registro e relato** em todo o processo.

| Etapa | Pergunta |
|---|---|
| **Identificação** | O que pode acontecer, como e por quê? |
| **Análise** | Qual a **probabilidade** e o **impacto**? (nível de risco) |
| **Avaliação** | Comparado ao **critério**, é aceitável? Qual priorizar? |
| **Tratamento** | O que fazer? |

💡 **BIZU:** **I-A-A-T**: identifica, **a**nalisa, **a**valia, trata. **Análise** calcula; **avaliação** compara e decide.

**Processo de avaliação de riscos** (*risk assessment*) = identificação + análise + avaliação.

**ISO 31000, princípios:** integrada, estruturada e abrangente, personalizada, inclusiva, dinâmica, melhor informação disponível, fatores humanos e culturais, melhoria contínua. Propósito: **criação e proteção de valor**.

### 1.4 Matriz de probabilidade × impacto 🎯

| P \ I | Baixo (1) | Médio (2) | Alto (3) |
|---|---|---|---|
| **Alta (3)** | 3 moderado | 6 alto | **9 crítico** |
| **Média (2)** | 2 baixo | 4 moderado | 6 alto |
| **Baixa (1)** | 1 baixo | 2 baixo | 3 moderado |

*Exemplo:* A (P3, I1) = 3; B (P2, I3) = 6; C (P1, I3) = 3. Prioridade: **B**.

- **Perda anual esperada (ALE) = perda por evento (SLE) × ocorrências por ano (ARO).** R$ 200 mil × 0,25 (uma vez a cada 4 anos) = **R$ 50 mil/ano**. Controle que custe mais do que reduz não se justifica **financeiramente**, ressalvadas vidas e exigência legal.
- **Qualitativa** (escalas), **quantitativa** (valores), **semiquantitativa**.
- **Risco inerente** (antes dos controles) × **residual** (depois).

⚠️ **ALERTA:** risco de **baixa probabilidade e impacto extremo** não deve ser ignorado: exige **contingência**.

### 1.5 Alternativas de tratamento 🎯

| Resposta | O que faz | Exemplo |
|---|---|---|
| **Evitar** | **Não iniciar ou descontinuar** a atividade | Encerrar guarda de valores em local inseguro |
| **Mitigar/reduzir** | Diminui **probabilidade e/ou impacto** | Instalar trava, treinar equipe |
| **Compartilhar/transferir** | Divide o efeito com **terceiros** | Seguro, contrato |
| **Aceitar/reter** | Decisão **consciente** e registrada | Risco baixo, dentro do apetite |

⚠️ **ALERTA:** seguro **transfere o impacto financeiro**, mas **não** a responsabilidade nem o dano à imagem. Extintor reduz **impacto**; proibir fumo reduz **probabilidade**.

### 1.6 Segurança física

- **Defesa em profundidade** (círculos concêntricos): perímetro → área externa → edifício → área restrita → cofre.
- **Princípios:** **dissuadir, detectar, retardar e responder**. O tempo de **retardo** deve ser **maior** que o de resposta.
- **CPTED** (prevenção pelo desenho ambiental): vigilância natural, controle natural de acesso, reforço territorial, manutenção.
- **Controle de acesso:** identificar, **autenticar**, autorizar, registrar. **Carona (*tailgating*)** = entrar atrás de pessoa autorizada; combate-se com catraca, eclusa e conscientização.
- **CFTV** dissuade, detecta e produz prova. Uso conforme a **LGPD**: finalidade, aviso, acesso restrito e prazo de guarda.
- **Medidas:** **ativas** (pessoas, ronda) × **passivas** (muros); **preventivas, detectivas, corretivas**.

## 2. Continuidade de negócios e crises 🎯🎯

### 2.1 Continuidade (ISO 22301)

**Capacidade de continuar a entrega de produtos e serviços em nível aceitável predefinido após uma disrupção.** O sistema segue o **PDCA**.

| Etapa | Produto |
|---|---|
| **BIA** (análise de impacto nos negócios) | Processos **críticos**, impactos **ao longo do tempo**, prazos, recursos |
| **Avaliação de riscos** | O que pode interromper |
| **Estratégias** | Sítio alternativo, trabalho remoto, redundância, estoque |
| **Planos** | PCN e planos associados |
| **Exercícios e testes** | Simulados, correções |

| Sigla | Significado | Exemplo |
|---|---|---|
| **RTO** | **Tempo** objetivado para **retomar** o processo | "Voltar em até 4 horas" |
| **RPO** | **Ponto** de recuperação: perda **máxima de dados** tolerável, medida em tempo | "Perder no máximo 30 minutos de dados" |
| **MTPD/MAO** | Período **máximo tolerável** de interrupção | "Após 12 horas, dano inaceitável" |
| **MBCO** | Nível **mínimo** de operação | "50% dos atendimentos" |

💡 **BIZU:** R**T**O = **T**empo parado (olha para **frente**). R**P**O = **P**erda de dados (olha para **trás**, até o último *backup*). Regra: **RTO < MTPD**.

*Exemplo:* backup às 2h e falha às 10h → até **8 horas** de dados perdidos. Se o RPO é de 4 horas, a rotina **não** atende.

| Plano | Foco |
|---|---|
| **Emergência/resposta** | **Vidas** e controle imediato (evacuação, primeiros socorros) |
| **Contingência operacional** | Alternativas para **manter** o processo |
| **Recuperação de desastres (DRP)** | Restaurar **TI** e infraestrutura |
| **Gerenciamento de crise** | Decisão, coordenação e **comunicação** |
| **PCN** | Conjunto que assegura a continuidade |

**Sítios:** ***hot*** (pronto, caro, imediato), ***warm*** (parcial), ***cold*** (espaço e infraestrutura básica, lento e barato).

**Testes:** revisão de mesa (*tabletop*), simulação, teste funcional, teste completo. **Plano não testado não é confiável.**

### 2.2 Incidente, emergência, crise

- **Incidente:** evento que pode ser ou levar a disrupção. **Desastre:** causa danos graves. **Crise:** situação **instável**, anormal, que ameaça objetivos estratégicos, reputação ou viabilidade, com **pressão de tempo e incerteza**. Exige decisão **estratégica**.

⚠️ **ALERTA:** nem todo incidente vira crise. Uma crise pode surgir **sem** incidente físico (ex.: boato que abala a credibilidade).

**Fases:** **prevenção/mitigação** → **preparação** → **resposta** → **recuperação** → **aprendizado**.

- **Comitê de crise:** previamente definido, **multidisciplinar**, com autoridade para decidir e **suplentes**.
- **Comunicação:** **porta-voz único**, rápida, **verdadeira**, coordenada; primeiro as pessoas afetadas e o público interno; monitorar boatos. Evite especular e "nada a declarar".
- **Prioridade absoluta: vidas humanas.** Depois, meio ambiente, patrimônio e operação.

**Situações típicas:** ameaça de bomba (não tocar no objeto, isolar, acionar especialistas, registrar as palavras da ligação), incêndio (alarme, abandono por **escada**, ponto de encontro), assalto (**não reagir**, observar, preservar o local, acionar a polícia).

## 3. Prevenção de fraudes e delitos internos 🎯🎯

### 3.1 Conceitos

**Fraude ocupacional** (ACFE): uso do **cargo** para enriquecimento pessoal, por meio do **mau uso deliberado** dos recursos da organização. Três grupos: **apropriação indevida de ativos** (a **mais frequente**), **corrupção** e **fraude em demonstrações** (a menos frequente e, em geral, a de **maior perda** por caso).

⚠️ **ALERTA:** **fraude exige intenção**; **erro** não.

### 3.2 Triângulo da fraude (Cressey)

| Vértice | Exemplo | Combate |
|---|---|---|
| **Pressão/motivação** | Dívidas, metas irreais, vício | Apoio, metas realistas |
| **Oportunidade** | Controle fraco, acesso excessivo | **Controles**, segregação |
| **Racionalização** | "Depois eu devolvo", "todo mundo faz" | Cultura ética, exemplo |

**Diamante** (Wolfe e Hermanson): acrescenta a **capacidade**.

💡 **BIZU:** a organização controla mais diretamente a **OPORTUNIDADE**. É a resposta quando perguntarem o vértice que o controle interno ataca.

### 3.3 Prevenir, detectar, responder

- **Prevenção:** tom da alta administração, código de conduta, **segregação de funções**, alçadas, **rodízio**, **férias obrigatórias**, menor privilégio, verificação na contratação, diligência sobre terceiros, treinamento.
- **Detecção:** **canal de denúncias** (historicamente, a forma mais comum de descobrir fraudes), auditoria, conciliações, análise de dados, inventário surpresa.
- **Resposta:** preservar **evidências**, apurar com **sigilo e contraditório**, responsabilizar, recuperar valores, corrigir a causa.

**Sinais de alerta (*red flags*):** padrão de vida **incompatível**, recusa a tirar **férias**, resistência a auditoria, relação muito próxima com fornecedor, documentos **sempre** em cópia, fracionamento, estornos frequentes, acessos fora do horário.

⚠️ **ALERTA:** *red flag* é **indício**, e **não prova**. Não autoriza acusação pública nem investigação clandestina.

- **Proteção ao denunciante:** Lei nº 13.608/2018 (com a Lei nº 13.964/2019): **preservação da identidade** e proteção contra **retaliação**. No Executivo federal, canal **Fala.BR**.
- **Cadeia de custódia:** registro de quem coletou, manteve e transferiu a evidência, para garantir **integridade e autenticidade**.
- **Ameaça interna (*insider*):** **maliciosa**, **negligente** ou **comprometida** (credencial roubada). Desligamento: **revogar acessos imediatamente**, recolher crachá e equipamentos.

### 3.4 Delitos mais ligados ao cargo (Código Penal)

| Crime | Conduta | Palavra-chave |
|---|---|---|
| **Peculato** (312) | Apropriar-se, desviar ou subtrair bem valendo-se do cargo | **Desvia** |
| Peculato **culposo** (312, § 2º) | Concorrer por culpa para o crime de outrem | **Descuido** (reparar o dano antes da sentença irrecorrível extingue a punibilidade) |
| **Inserção de dados falsos** (313-A) | Funcionário **autorizado** altera dados para obter vantagem ou causar dano | **Autorizado** |
| **Modificação não autorizada de sistema** (313-B) | Funcionário altera sistema **sem** autorização | **Sem autorização** |
| **Concussão** (316) | **Exigir** vantagem | **Exige** |
| **Corrupção passiva** (317) | **Solicitar, receber ou aceitar** promessa | **Pede/aceita** |
| **Corrupção ativa** (333) | **Particular** oferece ou promete | **Oferece** |
| **Prevaricação** (319) | Retardar ou deixar de praticar ato por **interesse ou sentimento pessoal** | **Sentimento** |
| **Condescendência criminosa** (320) | Não responsabilizar subordinado por **indulgência** | **Pena do colega** |
| **Violação de sigilo funcional** (325) | Revelar fato sigiloso conhecido no cargo | **Vaza** |
| **Advocacia administrativa** (321) | Patrocinar interesse privado perante a Administração | **Defende terceiro** |

## 4. Inteligência competitiva e corporativa 🎯

### 4.1 Conceitos

**Inteligência competitiva (IC):** processo **sistemático, ético e legal** de coletar, analisar e disseminar informações sobre o ambiente, para **apoiar decisões** e antecipar ameaças e oportunidades.

**Dado → informação → inteligência** (informação **analisada**, útil para a decisão).

⚠️ **ALERTA:** IC **não é espionagem**. Usa meios **lícitos**. Suborno, invasão, falsa identidade e furto de documento são ilegais.

| | **Inteligência** | **Contrainteligência** |
|---|---|---|
| Finalidade | Produzir conhecimento para **decidir** | **Prevenir, detectar, obstruir e neutralizar** a inteligência adversa e ações contra a organização |
| Postura | Busca | **Proteção** |

No Estado, a base é a **Lei nº 9.883/1999** (Sisbin, com a **ABIN** como órgão central).

### 4.2 Ciclo de inteligência 🎯

**Planejamento e direção** (definir a necessidade) → **coleta** → **processamento/organização** → **análise e produção** → **disseminação** → **feedback/avaliação**.

💡 **BIZU:** começa pela **pergunta do decisor**, e não pela coleta. **KIT** (*Key Intelligence Topics*) = temas críticos; **KIQ** = perguntas.

- **Oportunidade:** inteligência entregue tarde não serve.
- **Necessidade de conhecer:** difundir apenas a quem precisa.

### 4.3 Fontes e técnicas

| Fontes | Exemplo |
|---|---|
| **Primárias** | Pessoas, entrevistas, observação direta |
| **Secundárias** | Publicações, relatórios, bases |
| **Abertas (OSINT)** | Sites, redes sociais, dados públicos |
| **Humanas (HUMINT)** | Rede de contatos |
| **Internas** | Relatórios, servidores |

**Coleta** (dado disponível) × **busca** (dado protegido ou negado, típica de órgãos de Estado legalmente autorizados).

**Avaliação da fonte e do conteúdo:** **idoneidade da fonte** (autenticidade, confiança, competência) e **credibilidade do dado** (coerência, compatibilidade, semelhança com outras fontes).

| Técnica de análise | Uso |
|---|---|
| **SWOT, PESTEL, Cinco Forças** | Ambiente |
| ***Benchmarking*** | Comparar práticas |
| **Cenários prospectivos** | Futuros possíveis |
| **Análise de vínculos** | Relações entre pessoas, contas e fatos |
| **Hipóteses concorrentes (ACH)** | Reduzir viés, buscar o que **refuta** |
| **Linha do tempo, mapas de calor** | Padrões de incidentes |
| **Sinais fracos (*early warning*)** | Antecipar mudanças |

**Vieses:** confirmação, ancoragem, disponibilidade, espelhamento, pensamento grupal.

**Aplicação à segurança corporativa:** mapear ocorrências por horário e local, monitorar golpes com o nome da instituição, avaliar riscos de eventos, proteger conhecimento sensível, subsidiar rotas e reforços. Trate dados pessoais com **finalidade, necessidade e registro**.

⚠️ **ALERTA:** monitoramento **discriminatório** ou por opinião política, e uso de **dados pessoais** sem base legal, são ilícitos, ainda que sob o rótulo de "inteligência".

## 5. Segurança da informação e comunicações 🎯🎯

### 5.1 Propriedades

| **Propriedade** | Significa | Exemplo de violação |
|---|---|---|
| **Disponibilidade** | Acessível **quando necessário** | DDoS derruba o site |
| **Integridade** | Exata, completa, **sem alteração** indevida | Valor modificado |
| **Confidencialidade** | Só para **autorizados** | Vazamento |
| **Autenticidade** | **Origem** comprovada | E-mail falsificado |
| **Não repúdio** | O autor não pode **negar** | Assinatura digital |

💡 **BIZU:** **DICA** = **D**isponibilidade, **I**ntegridade, **C**onfidencialidade, **A**utenticidade: exatamente as quatro do **Decreto nº 12.572/2025**.

### 5.2 PNSI — Decreto nº 12.572/2025 🎯

⚠️ **NOVIDADE:** revogou o **Decreto nº 9.637/2018**. Ignore apostilas antigas.

- **Alcance:** administração pública **federal**. A segurança da informação abrange dados, ativos e processos; ambiente **físico e eletrônico**; e o **pessoal**.
- **Princípios:** soberania; responsabilidade do poder público; direitos fundamentais; **educação**; atuação **colaborativa**; foco em **gestão de riscos**.
- **Instrumentos:** **Estratégia Nacional**, **Plano Nacional** e **normativos do GSI**.
- **Coordenação:** **GSI/PR**. Comitê Gestor acompanha a implementação.
- **Cada órgão deve:** ter **comitê interno**, **gestor** de segurança da informação, **política própria** revisada, conscientização, avaliação de conformidade e **recursos** no orçamento.
- **Auditoria:** Sistema de **Controle Interno**.

**E-Ciber:** Estratégia Nacional de **Cibersegurança** (Decreto nº 12.573/2025). **PNCiber:** Decreto nº 11.856/2023.

### 5.3 Gestão de riscos de SIC (ISO/IEC 27005)

Ativos → ameaças → vulnerabilidades → análise → avaliação → tratamento → aceitação do residual → monitoramento.

- **ISO/IEC 27001:** **requisitos** do SGSI (certificável). **27002:** **controles** (guia; na versão 2022, **93 controles** em **4 temas**: organizacionais, de pessoas, físicos, tecnológicos). **27005:** **riscos**. **27701:** privacidade.
- **Controles:** **administrativos** (política, treinamento), **técnicos/lógicos** (firewall, criptografia), **físicos** (cofre, catraca).
- **Princípios de acesso:** **menor privilégio**, **necessidade de conhecer**, **segregação**, **confiança zero** ("nunca confie, sempre verifique").
- **AAA:** autenticação (quem é), autorização (o que pode), auditoria (o que fez).

**Resposta a incidente:** preparar → **detectar/analisar** → **conter** → **erradicar** → **recuperar** → **lições aprendidas**. Órgãos têm **ETIR** (equipe de tratamento e resposta). Se houver **dados pessoais** com risco ou dano relevante, comunica-se à **ANPD** e aos **titulares** (LGPD, art. 48), em **3 dias úteis** (Resolução CD/ANPD nº 15/2024).

### 5.4 Comportamento seguro do usuário 🎯

- **Senhas:** longas, **únicas** por serviço, em **gerenciador**; **nunca** compartilhadas. Troque ao **menor sinal** de comprometimento.
- **MFA:** combina fatores **diferentes**: o que **sei** (senha), **tenho** (token, celular), **sou** (biometria). ⚠️ Senha + pergunta secreta **não** é MFA: ambos são "o que sei".
- **Mesa e tela limpas:** bloqueie ao sair (**Win + L**), recolha impressões.
- **E-mail:** confira remetente e domínio, desconfie de **urgência**, não abra anexo inesperado, **confirme por outro canal**.
- **Dispositivos:** atualize, não use USB desconhecido, criptografe, comunique perda.
- **Redes públicas:** evite operações sensíveis; use **VPN** institucional.
- **IA generativa:** não insira dados sigilosos ou pessoais em ferramenta não autorizada.
- **Ao perceber incidente:** **comunicar imediatamente** à equipe responsável, **não apagar** evidências e **não investigar sozinho**.

### 5.5 Ameaças comuns 🎯

| Ameaça | Reconheça |
|---|---|
| **Phishing** | Mensagem **em massa** com isca |
| ***Spear phishing*** | **Direcionado** a pessoa ou grupo |
| ***Whaling*** | Alvo é **alto executivo** |
| **Smishing / vishing** | Por **SMS** / por **voz** |
| ***Quishing*** | Por **QR Code** |
| **Pharming** | Redireciona para site falso (**DNS**), mesmo com endereço certo |
| **BEC** (comprometimento de e-mail corporativo) | Falso chefe ou fornecedor pede **pagamento** |
| **Engenharia social** | Manipula a **pessoa** |
| **Vírus** | Precisa de **hospedeiro** e execução |
| ***Worm*** | Propaga-se **sozinho** pela rede |
| **Trojan** | Parece legítimo e esconde função maliciosa |
| ***Ransomware*** | **Cifra** e exige resgate (extorsão dupla: também **vaza**) |
| ***Spyware / keylogger*** | Espiona / captura teclas |
| ***Rootkit*** | **Oculta** presença e mantém acesso |
| ***Botnet* / DDoS** | Máquinas-zumbi / **indisponibilidade** |
| **Força bruta / *credential stuffing*** | Tenta combinações / reutiliza senhas **vazadas** |
| ***Man-in-the-middle*** | **Intercepta** comunicação |
| ***Zero-day*** | Falha **sem correção** disponível |
| ***Deepfake*** | Áudio ou vídeo sintético para enganar |
| ***Dumpster diving / shoulder surfing*** | Vasculhar **lixo** / olhar por cima do **ombro** |

⚠️ **ALERTA:** ***backup*** é a principal defesa para **recuperar-se** de *ransomware*, mas não evita o vazamento. Regra **3-2-1**: 3 cópias, 2 mídias, 1 fora do local (de preferência *offline* ou imutável), com **teste de restauração**.

⚠️ **ALERTA:** cadeado **HTTPS** indica conexão **cifrada**, e **não** que o site seja honesto.

**Gatilhos da engenharia social:** autoridade, **urgência**, medo, escassez, curiosidade, reciprocidade, prova social.

**Crime:** **invasão de dispositivo informático** (CP, art. 154-A). Fraude eletrônica: CP, art. 171, § 2º-A.

### 5.6 Informação sigilosa

Graus e prazos na apostila 07 (LAI). **Credencial de segurança** + **necessidade de conhecer** são exigidas para acesso à informação **classificada** (Decreto nº 7.845/2012). Ter cargo alto **não** basta. Use marcação, envelope duplo, registro de acesso, transmissão cifrada e descarte seguro (fragmentação).

## Revisão-relâmpago

1. Ameaça = causa potencial. Vulnerabilidade = fraqueza.
2. Risco = probabilidade × impacto; residual = após controles.
3. Evitar, mitigar, compartilhar, aceitar. **Seguro = compartilhar.**
4. Análise mede; avaliação compara com o critério.
5. RTO = tempo parado; RPO = dados perdidos; RTO < MTPD.
6. BIA identifica processos críticos e impactos no tempo.
7. Crise: vidas primeiro, porta-voz único, verdade.
8. Triângulo: pressão, **oportunidade** (a que o controle ataca), racionalização.
9. Exigir = concussão. Solicitar = corrupção passiva.
10. IC é legal e ética; ciclo começa pela necessidade do decisor.
11. Contrainteligência = proteger.
12. DICA. PNSI = Decreto nº 12.572/2025, coordenação do **GSI**.
13. Worm se propaga sozinho; vírus precisa de hospedeiro.
14. MFA = fatores de naturezas **diferentes**.
15. Incidente: comunicar já e preservar evidências.
