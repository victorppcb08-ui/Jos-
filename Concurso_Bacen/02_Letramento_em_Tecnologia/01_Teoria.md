# Letramento em Tecnologia — Teoria

> **Peso na prova:** **10 questões** × 1,0. Empata com Português como maior bloco de Conhecimentos Gerais. São três temas: banco de dados, segurança da informação e inteligência artificial. Espere cerca de 3 questões de cada.
>
> **Referências-base:** Elmasri e Navathe (*Sistemas de Banco de Dados*), Silberschatz, Korth e Sudarshan, C. J. Date, William Stallings (*Criptografia e Segurança de Redes*), Russell e Norvig (*Inteligência Artificial*), Goodfellow, Bengio e Courville (*Deep Learning*), ABNT NBR ISO/IEC 27001 e 27002 (2022) e Lei nº 13.709/2018 (LGPD), com a Lei nº 15.352/2026.
>
> **Legenda:** 💡 BIZU · ⚠️ ALERTA · 🎯 APOSTA.

# Parte 1 — Banco de dados

## 1.1 Conceitos e SGBD

- **Dado:** registro bruto ("2,5"). **Informação:** dado com contexto ("a taxa foi de 2,5%"). **Conhecimento:** informação interpretada e aplicada.
- **Banco de dados (BD):** coleção organizada de dados relacionados.
- **SGBD:** *software* que cria, mantém e controla o acesso ao BD (PostgreSQL, MySQL, Oracle, SQL Server).
- **Sistema de BD** = BD + SGBD + aplicações + usuários.
- **Metadados:** "dados sobre dados", guardados no **dicionário/catálogo**.

**Funções do SGBD:** controle de redundância, controle de acesso, integridade, concorrência (vários usuários ao mesmo tempo), recuperação após falhas, visões e **independência de dados**.

**Independência física:** mudar o armazenamento sem afetar o esquema lógico. **Independência lógica:** mudar o esquema lógico sem afetar as aplicações.

### Transações: propriedades ACID 🎯

| Letra | Propriedade | Ideia |
|---|---|---|
| **A** | Atomicidade | Tudo ou nada |
| **C** | Consistência | Sai de um estado válido para outro válido |
| **I** | Isolamento | Uma transação não enxerga a outra pela metade |
| **D** | Durabilidade | Confirmou (*commit*), permanece mesmo com queda |

💡 **BIZU:** na transferência bancária, debitar sem creditar viola a **atomicidade**.

## 1.2 Estrutura relacional

| Termo formal | Termo usual | Também chamado de |
|---|---|---|
| Relação | Tabela | Entidade implementada |
| Tupla | Linha | Registro |
| Atributo | Coluna | Campo |
| Domínio | Conjunto de valores válidos | Tipo + restrições |

**Grau** = número de atributos. **Cardinalidade da relação** = número de tuplas.

⚠️ **ALERTA:** "cardinalidade" também designa, no modelo ER, a quantidade de participações em um relacionamento (1:1, 1:N, N:N).

## 1.3 Modelagem de dados

**Níveis:** **conceitual** (modelo ER, independe de tecnologia) → **lógico** (tabelas e chaves, depende do tipo de SGBD) → **físico** (índices, armazenamento, SGBD específico).

- **Entidade:** objeto do mundo real (SERVIDOR). **Fraca:** depende de outra para existir (DEPENDENTE).
- **Atributos:** simples ou **composto** (endereço); monovalorado ou **multivalorado** (telefones); **derivado** (idade, calculada pela data de nascimento).
- **Relacionamento:** associação entre entidades (SERVIDOR *lotado em* UNIDADE).

| Cardinalidade | Exemplo | Implementação relacional |
|---|---|---|
| 1:1 | Unidade – chefe titular | FK em um dos lados, com restrição de unicidade |
| 1:N | Unidade – servidores | FK no lado **N** |
| N:N | Servidores – cursos | **Tabela associativa** com duas FKs |

💡 **BIZU:** "a chave estrangeira mora no lado do **muitos**".

## 1.4 Chaves e integridade 🎯

- **Superchave:** qualquer conjunto de atributos que identifica a linha.
- **Chave candidata:** superchave mínima.
- **Chave primária (PK):** candidata escolhida. **Única e não nula.** Só existe **uma** por tabela, mas pode ser **composta**.
- **Chave alternativa:** candidata não escolhida (CPF, quando a PK é a matrícula).
- **Chave estrangeira (FK):** referencia a PK (ou chave única) de outra tabela **ou da mesma**. **Pode** repetir e **pode** ser nula, salvo restrição.

**Integridades:** de **domínio** (valor válido), de **entidade** (PK não nula), de **chave** (PK única), **referencial** (FK aponta para registro existente ou é nula).

**Exclusão do registro "pai":** `RESTRICT/NO ACTION` (bloqueia), `CASCADE` (apaga os filhos), `SET NULL` (anula a FK).

## 1.5 e 1.6 SQL

| Grupo | Comandos | Função |
|---|---|---|
| **DDL** (definição) | CREATE, ALTER, DROP, TRUNCATE | Estrutura |
| **DML** (manipulação) | INSERT, UPDATE, DELETE (e SELECT) | Dados |
| **DQL** (consulta) | SELECT | Classificação de parte da doutrina |
| **DCL** (controle) | GRANT, REVOKE | Permissões |
| **TCL** (transação) | COMMIT, ROLLBACK, SAVEPOINT | Transações |

💡 **CRUD:** *Create* = INSERT; *Read* = SELECT; *Update* = UPDATE; *Delete* = DELETE.

```sql
INSERT INTO servidor (matricula, nome, unidade) VALUES (101, 'Ana', 'BSB');
UPDATE servidor SET unidade = 'SP' WHERE matricula = 101;
DELETE FROM servidor WHERE matricula = 101;

SELECT unidade, COUNT(*) AS qtd
FROM servidor
WHERE ativo = 'S'
GROUP BY unidade
HAVING COUNT(*) > 10
ORDER BY qtd DESC;
```

⚠️ **ALERTAS de SQL:**

- `UPDATE` ou `DELETE` **sem WHERE** atinge **todas** as linhas.
- `DELETE` remove linhas; `DROP` remove a **tabela inteira**, com a estrutura; `TRUNCATE` esvazia e mantém a estrutura.
- `WHERE` filtra **linhas** antes do agrupamento; `HAVING` filtra **grupos** depois.
- Nulo se testa com `IS NULL`, nunca com `= NULL`.
- `LIKE 'A%'` = começa com A; `LIKE '%A'` = termina com A; `_` = exatamente um caractere.
- `COUNT(*)` conta todas as linhas; `COUNT(coluna)` ignora nulos.
- `ORDER BY` é crescente (ASC) por padrão. `DISTINCT` elimina repetições.

**Junções:** `INNER JOIN` traz só os correspondentes; `LEFT JOIN` traz **todos da esquerda**, com nulos onde não há par; `RIGHT` é o espelho; `FULL` traz tudo.

## 1.7 Redundância e normalização

**Redundância** não controlada gera inconsistência e **anomalias** de inclusão, atualização e exclusão. **Normalizar** é decompor tabelas para reduzi-las.

| Forma | Exige |
|---|---|
| **1FN** | Valores atômicos; sem grupos repetitivos |
| **2FN** | 1FN + sem dependência **parcial** da chave (relevante em chave composta) |
| **3FN** | 2FN + sem dependência **transitiva** (não chave dependendo de não chave) |

💡 **BIZU:** "a **chave**, **toda** a chave e **nada além** da chave" = 1FN, 2FN, 3FN.

⚠️ **ALERTA:** normalizar **não** garante mais velocidade. Consultas podem exigir mais junções; por isso, às vezes, **desnormaliza-se** de propósito (relatórios, *data warehouse*).

## 1.8 Relacional × NoSQL

| | Relacional | NoSQL |
|---|---|---|
| Esquema | Rígido, definido antes | Flexível |
| Escala típica | Vertical (máquina maior) | Horizontal (mais máquinas) |
| Consistência | ACID | Muitas vezes BASE (consistência eventual) |
| Uso | Sistemas transacionais | Grande volume e variedade |

**Tipos de NoSQL:** chave-valor (Redis), documento (MongoDB), colunar (Cassandra), grafo (Neo4j).

⚠️ **ALERTA:** NoSQL = "*Not Only SQL*". Não significa ausência de consultas nem de estrutura. O teorema **CAP** diz que, havendo partição de rede (P), o sistema escolhe entre consistência (C) e disponibilidade (A).

# Parte 2 — Segurança da informação

## 2.1 e 2.2 Tríade CID e complementos 🎯

| Princípio | Garante | Violação típica | Controle típico |
|---|---|---|---|
| **Confidencialidade** | Só autorizados acessam | Vazamento | Criptografia, controle de acesso |
| **Integridade** | Informação exata, sem alteração indevida | Adulteração | *Hash*, assinatura digital |
| **Disponibilidade** | Acesso quando necessário | DDoS, *ransomware* | Redundância, *backup* |

Complementos: **autenticidade** (origem comprovada), **não repúdio/irretratabilidade** (autor não pode negar), **legalidade**.

⚠️ **ALERTA legislativo:** a Política Nacional de Segurança da Informação em vigor é a do **Decreto nº 12.572/2025**, que revogou o Decreto nº 9.637/2018. Ela busca assegurar **disponibilidade, integridade, confidencialidade e autenticidade**.

## 2.3 e 2.4 Controle de acesso e autenticação

**Sequência:** **Identificação** (quem diz ser) → **Autenticação** (prova) → **Autorização** (o que pode fazer) → **Auditoria** (*accounting*: o que fez).

**Fatores de autenticação:**

1. Algo que você **sabe**: senha, PIN.
2. Algo que você **tem**: *token*, celular, cartão.
3. Algo que você **é**: biometria (digital, face, íris, voz).

⚠️ **ALERTA:** **MFA exige fatores de categorias diferentes.** Senha + PIN = dois itens do **mesmo** fator, portanto não é MFA.

- **Privilégio mínimo:** só o acesso necessário. **Necessidade de conhecer:** só a informação necessária.
- **Segregação de funções:** quem solicita não aprova.
- **Modelos:** **DAC** (o dono decide), **MAC** (rótulos/níveis do sistema), **RBAC** (papéis/cargos), **ABAC** (atributos e contexto).
- **SSO:** um único *login* para vários sistemas. **Zero Trust:** "nunca confie, sempre verifique".
- **Biometria:** falsa aceitação (FAR) deixa entrar o impostor; falsa rejeição (FRR) barra o legítimo.

**Senha forte:** longa, única e guardada em gerenciador. As práticas atuais (NIST SP 800-63B) valorizam **comprimento** e bloqueio de senhas vazadas, e não a troca periódica sem motivo.

## 2.5 Ameaças

**Ativo** (tem valor) · **Vulnerabilidade** (fraqueza) · **Ameaça** (agente ou evento potencial) · **Risco** (probabilidade × impacto) · **Incidente** (já aconteceu).

| *Malware* | Marca registrada |
|---|---|
| **Vírus** | Precisa de **hospedeiro** e de **execução** |
| ***Worm*** | Propaga-se **sozinho** pela rede |
| ***Trojan*** | Parece legítimo e esconde função maliciosa |
| ***Ransomware*** | Cifra ou bloqueia dados e **exige resgate** |
| ***Spyware*** | Espiona. *Keylogger*: teclado. *Screenlogger*: tela |
| ***Rootkit*** | **Oculta** a presença do invasor |
| ***Backdoor*** | Porta para **retorno** do invasor |
| ***Bot/botnet*** | Máquina "zumbi" controlada remotamente |

**Engenharia social** explora pessoas: ***phishing*** (isca em massa), ***spear phishing*** (alvo específico), ***whaling*** (alta direção), ***vishing*** (voz), ***smishing*** (SMS), ***quishing*** (QR Code), **pretexto**, ***baiting*** (pen drive "esquecido"), ***tailgating*** (entrar de carona).

**Outros ataques:** **DoS/DDoS** (indisponibilidade), **força bruta**, ***man-in-the-middle*** (interceptação), **SQL Injection** (comando injetado em campo), **XSS** (*script* no navegador da vítima), ***pharming*** (DNS adulterado leva a site falso), ***zero-day*** (falha ainda sem correção), ***deepfake***.

💡 **BIZU:** ***ph***ishing = você é **ph**isgado e clica; ***pharm***ing = você digita certo e, mesmo assim, é desviado.

## 2.6 e 2.7 Medidas de proteção

- **Antivírus/EDR:** detecta por assinatura, heurística e comportamento.
- ***Firewall*:** filtra tráfego conforme regras. **Não** substitui o antivírus nem impede o usuário de entregar a senha.
- **IDS** detecta e alerta; **IPS** detecta e **bloqueia**. **WAF** protege aplicação web. **DMZ** isola servidores expostos.
- **VPN:** túnel cifrado sobre rede pública. **HTTPS** = HTTP + **TLS**.

⚠️ **ALERTA:** o cadeado do HTTPS indica **conexão cifrada** com o domínio exibido; **não** garante que o site seja honesto.

### Criptografia

| | Simétrica | Assimétrica |
|---|---|---|
| Chaves | **Uma**, compartilhada | **Par**: pública e privada |
| Velocidade | Rápida | Lenta |
| Exemplos | AES | RSA, ECC |
| Dificuldade | Distribuir a chave | Custo computacional |

- **Para sigilo:** cifra-se com a chave **pública do destinatário**; ele abre com a sua privada.
- **Para assinatura digital:** assina-se com a chave **privada do remetente**; todos verificam com a pública. Garante autenticidade, integridade e não repúdio, **não** sigilo.
- ***Hash*** (SHA-256): resumo de tamanho fixo e **irreversível**; verifica **integridade**.
- **Certificado digital:** liga a chave pública ao titular, com garantia de uma Autoridade Certificadora (ICP-Brasil).

### *Backup* 🎯

| Tipo | Copia | Restauração |
|---|---|---|
| **Completo** (*full*) | Tudo | Só ele |
| **Incremental** | O que mudou desde o **último *backup* de qualquer tipo** | Completo + **todos** os incrementais |
| **Diferencial** | O que mudou desde o **último completo** | Completo + **último** diferencial |

💡 **Regra 3-2-1:** 3 cópias, 2 mídias, 1 fora do local. Contra *ransomware*, mantenha cópia *offline* ou imutável e **teste a restauração**.

💡 **RPO** = quanto dado aceito **perder**. **RTO** = quanto **tempo** aceito parado.

## 2.8 LGPD — Lei nº 13.709/2018

**Novidade 🎯:** a **Lei nº 15.352/2026** (conversão da MP nº 1.317/2025) transformou a ANPD em **Agência Nacional de Proteção de Dados**, autarquia de **natureza especial** vinculada ao Ministério da Justiça e Segurança Pública, com autonomia funcional, técnica, decisória, administrativa e financeira. Se a alternativa falar em "Autoridade" como nome atual ou em "órgão da Presidência", desconfie.

**Conceitos (art. 5º):**

- **Dado pessoal:** relativo a pessoa natural identificada ou **identificável**.
- **Dado sensível:** origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização religiosa, filosófica ou política, saúde, vida sexual, genético ou biométrico.
- **Anonimizado:** não permite identificar o titular com meios razoáveis; em regra, **deixa** de ser dado pessoal.
- **Controlador:** **decide**. **Operador:** **executa** em nome do controlador. **Encarregado (DPO):** canal entre controlador, titulares e ANPD.

⚠️ **ALERTA:** CPF, renda e endereço são dados pessoais, mas **não** são sensíveis. Pessoa **jurídica** não é titular na LGPD.

**Princípios (art. 6º):** **finalidade** (propósito legítimo e informado), **adequação** (compatível com a finalidade), **necessidade** (mínimo de dados), **livre acesso**, **qualidade dos dados**, **transparência**, **segurança**, **prevenção**, **não discriminação**, **responsabilização e prestação de contas**. A boa-fé está no *caput*.

**Bases legais (art. 7º):** consentimento, obrigação legal, execução de políticas públicas pela Administração, pesquisa, contrato, exercício de direitos em processo, proteção da vida, tutela da saúde, legítimo interesse e proteção do crédito.

⚠️ **ALERTA:** o consentimento **não** é a única base legal nem superior às demais. Legítimo interesse e proteção do crédito **não** autorizam o tratamento de dado **sensível** (art. 11).

**Não se aplica (art. 4º):** uso por pessoa natural para fins particulares e não econômicos; fins jornalísticos, artísticos e acadêmicos (com ressalvas); segurança pública, defesa nacional, segurança do Estado e investigação penal.

**Direitos do titular (art. 18):** confirmação, acesso, correção, anonimização/bloqueio/eliminação, portabilidade, informação sobre compartilhamento, revogação do consentimento. Art. 20: **revisão de decisões** tomadas unicamente com base em tratamento automatizado.

**Sanções (art. 52):** advertência; multa de até **2% do faturamento**, limitada a **R$ 50 milhões por infração**; publicização; bloqueio e eliminação de dados; suspensão ou proibição de atividades. Órgãos públicos **não** recebem multa pecuniária, mas podem sofrer as demais.

## 2.9 Gestão de incidentes

**Ciclo (NIST/ISO 27035):** preparação → detecção e análise → contenção → erradicação → recuperação → **lições aprendidas**.

- **Medidas preventivas:** evitam (treinamento, atualização). **Detectivas:** descobrem (*logs*, IDS). **Corretivas:** restauram (*backup*).
- **ETIR/CSIRT:** equipe de tratamento de incidentes.
- Incidente com dados pessoais e risco ou dano relevante: o controlador **comunica à ANPD e ao titular** (art. 48). O regulamento da ANPD (Resolução CD/ANPD nº 15/2024) fixou **3 dias úteis**.

💡 **BIZU do usuário:** suspeitou de *malware*? **Isole** a máquina da rede, **avise** a equipe e **preserve** evidências. Não formate por conta própria nem pague resgate.

# Parte 3 — Inteligência artificial

## 3.1 e 3.2 Conceitos em camadas 🎯

**IA ⊃ Aprendizado de Máquina (ML) ⊃ Aprendizado Profundo (DL).** A IA generativa é, hoje, em grande parte, aplicação de aprendizado profundo.

- **IA:** sistemas que executam tarefas associadas à inteligência (raciocinar, perceber, decidir). Inclui sistemas de **regras** sem aprendizado.
- **ML:** aprende **padrões a partir de dados**, sem regra explícita para cada caso.
- **DL:** usa **redes neurais com muitas camadas**; extrai características automaticamente; exige muitos dados e processamento.

## 3.3 Tipos de aprendizado

| Tipo | Dados | Tarefas | Exemplo no Bacen |
|---|---|---|---|
| **Supervisionado** | **Rotulados** | Classificação (categoria), regressão (número) | Marcar transação como fraude ou não |
| **Não supervisionado** | **Sem rótulo** | Agrupamento, redução de dimensão, associação | Segmentar perfis de usuários |
| **Por reforço** | Interação, **recompensa/punição** | Decisões sequenciais | Otimizar rota de distribuição de numerário |

💡 **BIZU:** saída é **categoria** = **classificação**; saída é **número** = **regressão**. "Agrupar **sem** saber os grupos" = *clustering*.

## 3.4 Treino, validação e teste

- **Treinamento:** ajusta os parâmetros. **Validação:** ajusta hiperparâmetros e escolhe o modelo. **Teste:** avaliação **final** com dados nunca vistos.
- ***Overfitting*:** decora o treino e erra no novo (treino ótimo, teste ruim). ***Underfitting*:** simples demais; erra em tudo.
- **Vazamento de dados (*data leakage*):** informação do teste "contamina" o treino e infla o resultado.

**Métricas (matriz de confusão):** acurácia = acertos/total; **precisão** = dos que apontei como positivos, quantos eram; ***recall*/sensibilidade** = dos que eram positivos, quantos encontrei.

⚠️ **ALERTA:** em dados **desbalanceados**, a acurácia engana. Se só 1% das transações são fraude, dizer "nunca é fraude" acerta 99% e não serve para nada.

## 3.5 Aplicações em organizações

Automação (triagem de protocolo), classificação (assunto de documentos), reconhecimento de padrões (cédulas, imagens), previsão (demanda), apoio à decisão (alertas), atendimento (*chatbots*). **RPA** automatiza tarefas repetitivas por regras; por si só, **não** é aprendizado de máquina.

## 3.6 e 3.7 IA generativa, LLMs e *prompts* 🎯

- **IA generativa:** **cria** conteúdo novo (texto, imagem, áudio, código). A IA **discriminativa** classifica ou prevê.
- **LLM:** modelo de linguagem de grande escala, em geral com arquitetura ***transformer*** (mecanismo de **atenção**), que **prevê o próximo *token*** com base em probabilidades.
- ***Token*:** pedaço de texto (palavra ou parte dela). **Janela de contexto:** quanto o modelo considera por vez.
- **Temperatura:** baixa = respostas mais previsíveis; alta = mais variadas.
- **RAG:** busca documentos confiáveis e os fornece ao modelo antes de responder; **reduz**, mas não elimina, alucinações.
- ***Fine-tuning*:** treinamento adicional para tarefa específica.

***Prompt*:** instrução dada ao modelo. Um bom *prompt* tem **papel, contexto, tarefa, restrições e formato de saída**. ***Zero-shot*:** sem exemplos. ***Few-shot*:** com alguns exemplos. ***Prompt injection*:** instrução maliciosa que tenta desviar o modelo.

## 3.8 Limitações

- **Alucinação:** conteúdo **falso com aparência plausível** (inclusive leis e julgados inexistentes).
- **Viés algorítmico:** reproduz distorções dos dados ou do projeto.
- **Erros de classificação:** falso positivo e falso negativo.
- **Dependência da qualidade dos dados:** "*garbage in, garbage out*".
- **Opacidade ("caixa-preta")** e **desatualização** (data de corte; *model drift*).

⚠️ **ALERTA:** o LLM **não consulta a verdade**: gera a sequência mais provável. Fluência não é prova de correção.

## 3.9 e 3.10 Ética e supervisão humana

- **Princípios:** transparência, explicabilidade, equidade, privacidade, segurança, **responsabilização** e centralidade humana.
- ***Human-in-the-loop*:** uma pessoa revisa **antes** de a decisão produzir efeito, sobretudo nas de alto impacto.
- A responsabilidade é de **pessoas e instituições**; "foi a IA" não exime o servidor.
- **Não insira** dados pessoais, sigilosos ou estratégicos em ferramentas públicas não autorizadas.

⚠️ **ALERTA legislativo:** até o fechamento deste material (29/12/2026), o marco legal da IA (**PL nº 2.338/2023**) foi aprovado pelo Senado e **tramitava na Câmara**, com urgência aprovada em 16/12/2026. **Não localizamos lei sancionada.** Confira antes da prova: o edital admite alteração posterior.

## Revisão-relâmpago

1. FK mora no lado N; N:N pede tabela associativa.
2. WHERE filtra linhas; HAVING filtra grupos.
3. Diferencial = desde o último completo; incremental = desde o último qualquer.
4. MFA exige categorias diferentes.
5. Assinatura digital não dá sigilo.
6. *Worm* anda sozinho; vírus precisa de hospedeiro.
7. Controlador decide; operador executa.
8. ANPD = Agência (Lei nº 15.352/2026).
9. IA ⊃ ML ⊃ DL.
10. Alucinação = falso plausível; a saída exige revisão humana.
