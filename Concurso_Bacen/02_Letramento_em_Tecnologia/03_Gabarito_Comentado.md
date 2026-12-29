# Letramento em Tecnologia — Gabarito comentado

## Grade de respostas

| Questão | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **Gabarito** | **A** | **B** | **D** | **C** | **E** | **C** | **A** | **B** | **E** | **D** |

| Questão | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|
| **Gabarito** | **C** | **B** | **D** | **E** | **A** | **A** | **E** | **D** | **B** | **C** |

| Questão | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 |
|---|---|---|---|---|---|---|---|---|---|
| **Gabarito** | **D** | **E** | **A** | **B** | **C** | **E** | **C** | **A** | **B** |


## Comentários

**1. Gabarito: A** — No relacionamento 1:N, a chave estrangeira fica no lado N (servidor). A tabela associativa é própria do N:N.

**2. Gabarito: B** — A PK pode ser composta, mas é única e não nula. A FK pode repetir e pode referenciar a própria tabela (autorrelacionamento, como servidor–chefe).

**3. Gabarito: D** — Sem WHERE, o DELETE atinge todas as linhas. Quem remove a estrutura é o DROP TABLE.

**4. Gabarito: C** — GROUP BY agrupa por unidade; HAVING filtra os grupos com contagem superior a 10 (exatamente 10 fica de fora).

**5. Gabarito: E** — Nulo é ausência de valor e só se testa com IS NULL. A comparação "= NULL" resulta em desconhecido e não retorna linhas.

**6. Gabarito: C** — Depender de parte da chave composta é dependência parcial, vedada na 2FN. A descrição deve ir para a tabela PRODUTO.

**7. Gabarito: A** — Atomicidade: a transação é executada por inteiro ou desfeita por inteiro.

**8. Gabarito: B** — NoSQL prioriza flexibilidade e escala horizontal, muitas vezes com consistência eventual.

**9. Gabarito: E** — Atributo derivado é calculado a partir de outro.

**10. Gabarito: D** — Senha e PIN são "algo que se sabe". MFA exige categorias distintas (saber, ter, ser).

**11. Gabarito: C** — *Phishing* personalizado e dirigido a um alvo é *spear phishing*. No *pharming*, a vítima é desviada mesmo digitando o endereço correto.

**12. Gabarito: B** — A autopropagação sem hospedeiro é a marca do *worm*.

**13. Gabarito: D** — O diferencial acumula tudo desde o último completo; basta o mais recente. Se fosse incremental, seriam necessários todos.

**14. Gabarito: E** — Sigilo: cifra-se com a pública do destinatário; só a privada dele decifra.

**15. Gabarito: A** — A assinatura não oculta o conteúdo. Para sigilo, é preciso cifrar o documento.

**16. Gabarito: A** — O *firewall* permite ou bloqueia tráfego. É uma camada da defesa em profundidade, não solução única.

**17. Gabarito: E** — O art. 5º, II, inclui a filiação a sindicato entre os sensíveis. Os demais são dados pessoais comuns.

**18. Gabarito: D** — Necessidade: limitação ao mínimo necessário para a finalidade. Portabilidade é direito do titular, e as demais opções não são princípios do art. 6º da LGPD.

**19. Gabarito: B** — A Lei nº 15.352/2026 deu nova redação ao art. 55-A da LGPD: Agência Nacional de Proteção de Dados, autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública.

**20. Gabarito: C** — Contenção e comunicação imediatas. O isolamento evita a propagação, e a preservação de evidências permite a análise.

**21. Gabarito: D** — Art. 1º: disponibilidade, integridade, confidencialidade e autenticidade da informação.

**22. Gabarito: E** — IA ⊃ ML ⊃ DL.

**23. Gabarito: A** — Há rótulos (supervisionado) e a saída é categórica (classificação).

**24. Gabarito: B** — O modelo "decorou" os dados de treino e perdeu a capacidade de generalizar.

**25. Gabarito: C** — Treino ajusta parâmetros; validação ajusta hiperparâmetros; teste mede o desempenho final.

**26. Gabarito: E** — Alucinação é conteúdo falso com aparência plausível. A supervisão humana e a checagem em fonte oficial são indispensáveis.

**27. Gabarito: C** — O LLM estima probabilidades de continuação do texto; não possui verificação intrínseca de veracidade.

**28. Gabarito: A** — *Few-shot* usa alguns exemplos no próprio *prompt*. *Fine-tuning* é novo treinamento, que altera os parâmetros do modelo.

**29. Gabarito: B** — O modelo aprendeu e reproduziu a discriminação presente nos dados históricos.
