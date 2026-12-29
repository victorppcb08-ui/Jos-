# Raciocínio Lógico-Matemático — Teoria

> **Peso na prova:** 6 questões × 1,0 ponto. O programa tem 7 blocos e metade do texto do edital é **matemática financeira**: espere de 2 a 3 questões dela, 1 a 2 de lógica e o restante dividido entre contagem, probabilidade e estatística.
>
> **Referências-base:** Gelson Iezzi (*Fundamentos de Matemática Elementar*, v. 5 e 11), Alexandre Assaf Neto (*Matemática Financeira e suas Aplicações*), Abelardo Puccini (*Matemática Financeira Objetiva e Aplicada*), Edgard de Alencar Filho (*Iniciação à Lógica Matemática*), Bussab e Morettin (*Estatística Básica*).
>
> **Legenda:** 💡 BIZU = atalho · ⚠️ ALERTA = pegadinha · 🎯 APOSTA = ponto com alta chance de cobrança.

## 1. Lógica proposicional

**Proposição** é toda sentença declarativa que pode ser classificada como V ou F, nunca as duas coisas. Não são proposições: perguntas, ordens, exclamações, sentenças abertas ("x + 2 = 7") e paradoxos.

**Princípios:** identidade, não contradição (não pode ser V e F ao mesmo tempo) e terceiro excluído (não há terceira opção).

### Conectivos e tabela-verdade

| p | q | p ∧ q (e) | p ∨ q (ou) | p ⊻ q (ou... ou) | p → q (se... então) | p ↔ q (se e somente se) |
|---|---|---|---|---|---|---|
| V | V | V | V | F | V | V |
| V | F | F | V | V | **F** | F |
| F | V | F | V | V | V | F |
| F | F | F | F | F | V | V |

💡 **BIZU — quando cada um é falso ou verdadeiro:**

- **E:** só é V quando tudo é V.
- **OU:** só é F quando tudo é F.
- **SE... ENTÃO:** só é F no caso "**V**era **F**ischer" (V → F).
- **SE E SOMENTE SE:** é V quando os valores são iguais.
- **OU... OU:** é V quando os valores são diferentes.

**Número de linhas** da tabela-verdade: 2ⁿ, em que n é a quantidade de proposições simples distintas.

- **Tautologia:** sempre V. Ex.: p ∨ ¬p; (p ∧ q) → p.
- **Contradição:** sempre F. Ex.: p ∧ ¬p.
- **Contingência:** às vezes V, às vezes F.

### Condicional: suficiente e necessário

Em **p → q**: p é condição **suficiente** para q; q é condição **necessária** para p.

💡 **BIZU:** "**S**e" → **S**uficiente. O que vem depois do "então" é o **N**ecessário.

⚠️ **ALERTA — formas disfarçadas de p → q:** "q, se p"; "p **somente se** q"; "quando p, q"; "todo p é q"; "p é suficiente para q"; "q é necessário para p". Em "p somente se q", a seta sai de p.

## 2. Equivalências e negações

### Negações (decore a tabela)

| Proposição | Negação |
|---|---|
| p ∧ q | ¬p ∨ ¬q (De Morgan) |
| p ∨ q | ¬p ∧ ¬q (De Morgan) |
| p → q | **p ∧ ¬q** ("mantém a primeira **E** nega a segunda") |
| p ↔ q | p ⊻ q, ou (p ∧ ¬q) ∨ (q ∧ ¬p) |
| p ⊻ q | p ↔ q |
| Todo A é B | **Algum** (pelo menos um) A **não** é B |
| Nenhum A é B | **Algum** A é B |
| Algum A é B | **Nenhum** A é B |
| Algum A não é B | **Todo** A é B |

### Equivalências da condicional 🎯

1. **Contrapositiva:** p → q ≡ ¬q → ¬p ("inverte e nega tudo").
2. **Regra do NE-Y-MA:** p → q ≡ ¬p ∨ q ("**NE**ga a primeira **OU** **MA**ntém a segunda").

⚠️ **ALERTA:** a recíproca (q → p) e a inversa (¬p → ¬q) **não** são equivalentes a p → q. São os distratores preferidos da FGV.

⚠️ **ALERTA:** a negação de um "se... então" **nunca** é outro "se... então". A negação de "todo" **nunca** é "nenhum".

**Exemplo.** "Se o malote chegou, então o caixa abriu."
- Negação: "O malote chegou **e** o caixa não abriu."
- Contrapositiva: "Se o caixa não abriu, então o malote não chegou."
- Disjunção: "O malote não chegou **ou** o caixa abriu."

## 3. Lógica de argumentação

Um argumento é **válido** quando a conclusão é consequência obrigatória das premissas: não existe situação com todas as premissas V e a conclusão F. Validade é propriedade da **forma**; não depende de as premissas serem verdadeiras no mundo real.

| Forma | Estrutura | Situação |
|---|---|---|
| *Modus ponens* | p → q; p ⊢ q | Válido |
| *Modus tollens* | p → q; ¬q ⊢ ¬p | Válido |
| Silogismo hipotético | p → q; q → r ⊢ p → r | Válido |
| Silogismo disjuntivo | p ∨ q; ¬p ⊢ q | Válido |
| Afirmação do consequente | p → q; q ⊢ p | **Inválido (falácia)** |
| Negação do antecedente | p → q; ¬p ⊢ ¬q | **Inválido (falácia)** |

**Método das premissas verdadeiras:** considere todas as premissas V; comece pela proposição simples ou pela conjunção; propague os valores; veja o que é obrigatório.

### Diagramas lógicos

- **Todo A é B:** círculo A dentro de B.
- **Nenhum A é B:** círculos separados.
- **Algum A é B:** círculos com interseção não vazia.

💡 **BIZU:** com "Todo A é B" e "Algum C é A", conclui-se "Algum C é B". Com "Todo A é B" e "Algum C é B", **nada** se conclui sobre A e C.

## 4. Raciocínio lógico-quantitativo

### Sequências — roteiro de ataque

1. Calcule as **diferenças** entre termos; se não forem constantes, calcule as diferenças das diferenças.
2. Teste **razões** (multiplicação).
3. Teste **duas sequências intercaladas** (posições ímpares e pares).
4. Teste soma dos anteriores (Fibonacci), quadrados, cubos e primos.
5. Em letras, converta para a posição no alfabeto (**26 letras**, com K, W e Y, salvo aviso).

- **PA:** aₙ = a₁ + (n − 1)·r; Sₙ = (a₁ + aₙ)·n/2.
- **PG:** aₙ = a₁·qⁿ⁻¹; Sₙ = a₁·(qⁿ − 1)/(q − 1).

### Ciclos e calendário 🎯

Em sequências que se repetem, divida a posição pelo tamanho do ciclo e use o **resto** (resto 0 = último elemento do ciclo).

💡 **BIZU do calendário:** 365 = 52 × 7 + **1**. Após um ano comum, a mesma data avança **1** dia da semana; se o intervalo incluir um 29 de fevereiro, avança **2**.

### Palitos e figuras

Procure o padrão "fixo + repetição". Fila de n quadrados colados: **3n + 1** palitos. Fila de n triângulos: **2n + 1**.

### Orientação espacial

Desenhe sempre. De frente para o Norte: direita = Leste, esquerda = Oeste. Deslocamentos perpendiculares se resolvem com Pitágoras (3-4-5; 6-8-10; 5-12-13).

### Princípio da casa dos pombos

Para **garantir** um resultado, imagine o **pior caso** e some 1. Ex.: em uma gaveta com meias de 3 cores, é preciso retirar 4 para garantir um par da mesma cor.

## 5. Análise combinatória e probabilidade

| Ferramenta | Quando usar | Fórmula |
|---|---|---|
| Princípio multiplicativo | Etapas sucessivas ("e") | multiplica |
| Princípio aditivo | Casos excludentes ("ou") | soma |
| Permutação simples | Ordenar todos | n! |
| Permutação com repetição | Há elementos iguais | n!/(a!·b!...) |
| Permutação circular | Mesa redonda | (n − 1)! |
| Arranjo | Escolhe **e** ordena | n!/(n − p)! |
| Combinação | Escolhe **sem** ordem | n!/[p!(n − p)!] |

💡 **BIZU:** troque dois escolhidos de lugar. **Mudou** o resultado? Arranjo (senha, pódio, cargos). **Não mudou**? Combinação (comissão, equipe, cartela).

💡 **"Pelo menos um":** faça **total − nenhum**.

### Probabilidade

- P(A) = casos favoráveis / casos possíveis (espaço equiprovável), com 0 ≤ P ≤ 1.
- P(não A) = 1 − P(A).
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- Independentes: P(A ∩ B) = P(A)·P(B).
- Condicional: P(A|B) = P(A ∩ B)/P(B). O espaço amostral **encolhe** para B.

⚠️ **ALERTA:** "sem reposição" altera o denominador na segunda retirada. "Sabendo que" indica probabilidade **condicional**.

## 6. Conjuntos e estatística básica

### Conjuntos

- n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
- n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).
- Preencha o diagrama de Venn **de dentro para fora**: primeiro a interseção tripla.

### Medidas de posição

- **Média:** soma ÷ quantidade. Média ponderada: Σ(valor × peso) ÷ Σ pesos.
- **Mediana:** termo central do rol **ordenado** (n par: média dos dois centrais).
- **Moda:** valor mais frequente (pode não haver, ou haver várias).

### Medidas de dispersão

- **Amplitude:** máximo − mínimo.
- **Variância populacional:** média dos quadrados dos desvios. **Amostral:** divide por n − 1.
- **Desvio-padrão:** raiz da variância. **Coeficiente de variação:** desvio-padrão ÷ média.

💡 **BIZU — efeito das operações em todos os dados:**

| Operação | Média, mediana e moda | Desvio-padrão | Variância |
|---|---|---|---|
| Somar k | soma k | **não muda** | **não muda** |
| Multiplicar por k | multiplica por k | multiplica por \|k\| | multiplica por **k²** |

⚠️ **ALERTA:** valor extremo (*outlier*) afeta muito a **média** e pouco a **mediana**.

**Gráficos e tabelas:** leia título, unidade, fonte e **escala do eixo** antes dos números. Variação percentual = (final − inicial)/inicial. "Ponto percentual" é diferença entre taxas: de 10% para 12% há alta de 2 p.p., ou de 20%.

## 7. Matemática financeira 🎯

### 7.1 Capitalização e equivalência

| Regime | Juros | Montante | Crescimento |
|---|---|---|---|
| Simples | J = C·i·n | M = C(1 + i·n) | Linear |
| Compostos | J = M − C | M = C(1 + i)ⁿ | Exponencial |

💡 **BIZU:** para **n = 1**, os dois regimes empatam. Para **n < 1**, o **simples** rende mais. Para **n > 1**, o **composto** rende mais.

**Taxas:**

- **Nominal:** o período da taxa difere do período de capitalização (24% a.a. capitalizados mensalmente). Converte-se **proporcionalmente**: 24%/12 = 2% a.m.
- **Efetiva:** a que realmente incide: (1,02)¹² − 1 ≈ 26,82% a.a.
- **Proporcionais:** relação linear (juros simples).
- **Equivalentes:** produzem o mesmo montante no mesmo prazo: (1 + i_a) = (1 + i_m)¹².
- **Aparente e real:** **(1 + aparente) = (1 + real)(1 + inflação)** (fórmula de Fisher).

⚠️ **ALERTA:** taxa real **não** é aparente menos inflação. Com aparente de 15,5% e inflação de 5%: 1,155/1,05 = 1,10, logo a real é **10%**, e não 10,5%.

**Convenções para prazo fracionário** (juros compostos com parte inteira e fração):

- **Linear:** composto na parte inteira e **simples** na fração. Montante **maior**.
- **Exponencial:** composto em tudo.

Ex.: R$ 10.000 a 10% a.a. por 2,5 anos. Linear: 10.000 × 1,1² × 1,05 = **12.705,00**. Exponencial: 10.000 × 1,1²·⁵ ≈ **12.690,59**.

**Data focal:** só se comparam ou somam capitais na **mesma data**. Para avançar, multiplique por (1 + i)ⁿ; para recuar, divida. Em juros compostos, a escolha da data focal **não altera** a equivalência; em juros simples, **altera**.

### 7.2 Descontos

| Tipo | Incide sobre | Simples | Composto |
|---|---|---|---|
| **Racional** (por dentro) | Valor **atual** A | A = N/(1 + i·n) | A = N/(1 + i)ⁿ |
| **Comercial** (por fora) | Valor **nominal** N | A = N(1 − i·n) | A = N(1 − i)ⁿ |
| **Bancário** | Nominal + tarifa h | A = N(1 − i·n − h) | — |

💡 **BIZU:** "por **F**ora" = sobre o valor de **F**ace (nominal). "Racional" = "razão", divide.

💡 Para mesma taxa e prazo: **Dc > Dr**. No regime simples: **Dc = Dr(1 + i·n)**.

**Taxa efetiva do desconto comercial simples:** i_ef = (d·n)/(1 − d·n) no período total. A 3% a.m. por 4 meses: 0,12/0,88 ≈ **13,64%** no período, bem mais que 12%.

### 7.3 Séries de pagamentos

- **Postecipada:** 1ª parcela **um período após** a contratação ("sem entrada").
- **Antecipada:** 1ª parcela **no ato** ("com entrada"). VP antecipada = VP postecipada × (1 + i).
- **Diferida:** há carência antes da 1ª parcela.

VP (postecipada) = P·[1 − (1 + i)⁻ⁿ]/i  VF = P·[(1 + i)ⁿ − 1]/i

💡 **BIZU:** em prova sem calculadora são 2 ou 3 parcelas. Traga **uma a uma** ao valor presente; é mais rápido que a fórmula.

**Perpetuidade:** VP = P/i.

- **Série variável** (parcelas diferentes): não há fórmula única; traga **cada parcela** à data focal e some. *Exemplo:* R$ 110 em 1 mês e R$ 242 em 2 meses, a 10% a.m.: 110 ÷ 1,1 + 242 ÷ 1,21 = 100 + 200 = **R$ 300**.

### 7.4 Sistemas de amortização 🎯

**Parcela = Amortização + Juros**; os **juros** incidem sempre sobre o **saldo devedor anterior**.

| Sistema | Amortização | Juros | Parcela |
|---|---|---|---|
| **SAC** | **Constante** (VP/n) | Decrescentes (PA) | Decrescente (PA) |
| **Price** (Francês) | **Crescente** (PG de razão 1 + i) | Decrescentes | **Constante** |
| **SAM** | Média de SAC e Price | Decrescentes | Média das parcelas: decrescente |

Price: P = VP·i/[1 − (1 + i)⁻ⁿ].

**Exemplo Price** — R$ 10.000, 2% a.m., 4 parcelas de R$ 2.626,24:

| Mês | Juros | Amortização | Saldo |
|---|---|---|---|
| 1 | 200,00 | 2.426,24 | 7.573,76 |
| 2 | 151,48 | 2.474,76 | 5.099,00 |
| 3 | 101,98 | 2.524,26 | 2.574,74 |
| 4 | 51,49 | 2.574,74 | 0,00 |

💡 **BIZU SAC:** juros da parcela k = i × [VP − (k − 1)·A]. Cada parcela cai exatamente **i × A**.

⚠️ **ALERTA:** a 1ª parcela do SAC é **maior** que a da Price; a última é **menor**. O **total de juros** é menor no SAC (mesmos VP, taxa e prazo).

### 7.5 Avaliação de investimentos

- **VPL** = Σ FCₜ/(1 + k)ᵗ − investimento. **VPL > 0:** aceita. VPL = 0: indiferente. VPL < 0: rejeita.
- **TIR:** taxa que **zera** o VPL. Aceita se **TIR > TMA** (taxa mínima de atratividade).
- ***Payback* simples:** tempo para recuperar o investimento **sem** considerar o valor do dinheiro no tempo.
- ***Payback* descontado:** idem, com fluxos trazidos a valor presente. É **maior** que o simples (com taxa positiva).

⚠️ **ALERTA:** em projetos **mutuamente excludentes**, se VPL e TIR divergirem, prevalece o **VPL**. Fluxo não convencional (mais de uma troca de sinal) pode ter **múltiplas TIRs**. O *payback* ignora o que ocorre depois da recuperação.

**Cenários condicionais:** calcule o valor esperado = Σ(probabilidade × resultado) e então o VPL.

### 7.6 Aplicações econômicas

- **Inflação acumulada:** multiplique os fatores. 10% e depois 5%: 1,10 × 1,05 = 1,155, ou **15,5%** (e não 15%).
- **Perda de poder de compra:** com inflação π, o dinheiro parado perde π/(1 + π). Com inflação de 25%, a perda é de 0,25/1,25 = **20%**.
- **Indexação:** corrige valores por um índice de preços; preserva o valor **real**.
- **Custo efetivo (CET):** compare o que se paga com o que se **recebeu de fato**, já sem tarifas. Recebe 9.700 e paga 10.670 após um mês: 10.670/9.700 − 1 = **10%**.

## Revisão-relâmpago (véspera)

1. ¬(p → q) = p ∧ ¬q.
2. p → q ≡ ¬q → ¬p ≡ ¬p ∨ q.
3. Negação de "todo" é "algum não".
4. "Pelo menos um" = 1 − nenhum.
5. Somar constante não altera o desvio-padrão.
6. Real = (1 + aparente)/(1 + inflação) − 1.
7. Comercial incide sobre o nominal; racional, sobre o atual.
8. SAC: amortização constante. Price: parcela constante.
9. VPL > 0 aceita; TIR > TMA aceita.
10. Inflação acumulada multiplica fatores.
