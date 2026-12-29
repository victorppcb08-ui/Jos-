# Letramento em Tecnologia — Bateria de exercícios

> 29 questões inéditas, estilo FGV, 5 alternativas (A–E). Resolva sem consulta e só depois abra o [gabarito comentado](03_Gabarito_Comentado.md).

### Banco de dados

**Questão 1.** Em um sistema de gestão de pessoas, cada servidor está lotado em uma única unidade, e cada unidade pode ter vários servidores. Na implementação relacional desse relacionamento, a prática adequada é:

(A) incluir, na tabela de servidores, chave estrangeira que referencie a unidade.  
(B) unir as duas entidades em uma só tabela sem chave primária.  
(C) incluir, na tabela de unidades, uma chave estrangeira para cada servidor.  
(D) criar uma tabela associativa com as chaves das duas entidades.  
(E) repetir os dados completos da unidade em cada registro de servidor.  


**Questão 2.** Sobre chaves em bancos de dados relacionais, é correto afirmar que a chave:

(A) estrangeira não pode repetir valores na tabela em que está.  
(B) primária pode ser composta por mais de um atributo.  
(C) primária pode conter valores nulos, desde que não repetidos.  
(D) candidata é aquela que admite valores repetidos.  
(E) estrangeira deve referenciar sempre uma tabela diferente da sua.  


**Questão 3.** Um técnico executou o comando `DELETE FROM patrimonio;`. O resultado será:

(A) a exclusão apenas dos registros com campos nulos.  
(B) a exclusão da tabela, inclusive de sua estrutura.  
(C) a exclusão apenas do primeiro registro.  
(D) a exclusão de todos os registros, com a manutenção da estrutura da tabela.  
(E) um erro de sintaxe, pois a cláusula WHERE é obrigatória.  


**Questão 4.** Observe a consulta: `SELECT unidade, COUNT(*) FROM servidor GROUP BY unidade HAVING COUNT(*) > 10;`. Ela retorna:

(A) as 10 primeiras unidades em ordem alfabética.  
(B) as unidades com pelo menos 10 servidores e o nome de cada um.  
(C) as unidades com mais de 10 servidores e a respectiva quantidade.  
(D) o total geral de servidores, se for maior que 10.  
(E) todos os servidores das 10 maiores unidades.  


**Questão 5.** Para listar os servidores que não possuem telefone cadastrado (campo nulo), a condição correta em SQL é:

(A) WHERE telefone LIKE NULL  
(B) WHERE telefone = ''  
(C) WHERE telefone = NULL  
(D) WHERE NOT telefone  
(E) WHERE telefone IS NULL  


**Questão 6.** A tabela ITEM_PEDIDO tem chave primária composta por (num_pedido, cod_produto) e contém o atributo descricao_produto, que depende somente de cod_produto. Essa tabela viola a:

(A) terceira forma normal, por não ter chave estrangeira.  
(B) primeira forma normal, por ter chave composta.  
(C) segunda forma normal, por haver dependência parcial da chave.  
(D) integridade de domínio.  
(E) integridade referencial.  


**Questão 7.** Em uma transferência entre contas, o sistema debitou a conta de origem e sofreu uma queda antes de creditar a conta de destino. Ao reiniciar, o SGBD desfez o débito. A propriedade assegurada foi a:

(A) atomicidade.  
(B) escalabilidade.  
(C) independência lógica.  
(D) durabilidade.  
(E) redundância.  


**Questão 8.** Em comparação com os bancos relacionais, os bancos NoSQL, em geral, caracterizam-se por:

(A) uso exclusivo de tabelas com linhas e colunas fixas.  
(B) esquema flexível e facilidade de distribuição horizontal dos dados.  
(C) obrigatoriedade de normalização até a terceira forma normal.  
(D) garantia de consistência imediata em qualquer cenário de falha de rede.  
(E) impossibilidade de realizar consultas aos dados armazenados.  


**Questão 9.** No modelo entidade-relacionamento, o atributo "idade", obtido a partir da data de nascimento, é classificado como:

(A) composto.  
(B) estrangeiro.  
(C) identificador.  
(D) multivalorado.  
(E) derivado.  



### Segurança da informação

**Questão 10.** Um órgão exige, para acesso ao sistema, senha e, em seguida, um PIN memorizado pelo usuário. Sobre esse mecanismo, é correto afirmar que:

(A) dispensa a etapa de autorização.  
(B) é mais seguro que senha combinada com *token* físico.  
(C) é autenticação biométrica, pois identifica o usuário.  
(D) não é autenticação multifator, pois ambos os itens são do mesmo fator.  
(E) é autenticação multifator, pois há duas etapas.  


**Questão 11.** Um servidor recebeu mensagem que o tratava pelo nome, citava o projeto em que trabalhava e pedia a atualização da senha em um *link* falso. O ataque é mais bem caracterizado como:

(A) *rootkit*.  
(B) força bruta.  
(C) *spear phishing*.  
(D) negação de serviço.  
(E) *pharming*.  


**Questão 12.** O *malware* que se propaga automaticamente pela rede, explorando vulnerabilidades e sem necessidade de se anexar a um arquivo hospedeiro, é o:

(A) *adware*.  
(B) *worm*.  
(C) vírus de macro.  
(D) cavalo de Troia.  
(E) *keylogger*.  


**Questão 13.** Uma unidade faz *backup* completo aos domingos e diferencial de segunda a sábado. Ocorrida falha na sexta-feira, antes do *backup* do dia, a restauração exigirá:

(A) apenas o diferencial de quinta-feira.  
(B) apenas o completo de domingo.  
(C) o completo e todos os diferenciais de segunda a quinta-feira.  
(D) o completo de domingo e o diferencial de quinta-feira.  
(E) os diferenciais de segunda a quinta-feira, sem o completo.  


**Questão 14.** Para enviar um documento de modo que somente a destinatária, Carla, consiga lê-lo, usando criptografia assimétrica, o remetente deve cifrá-lo com a chave:

(A) simétrica publicada no portal do órgão.  
(B) privada do remetente.  
(C) privada de Carla.  
(D) pública do remetente.  
(E) pública de Carla.  


**Questão 15.** A assinatura digital de um documento eletrônico NÃO assegura, por si só, a:

(A) confidencialidade do conteúdo.  
(B) autenticidade da autoria.  
(C) detecção de alteração posterior.  
(D) integridade do conteúdo.  
(E) irretratabilidade.  


**Questão 16.** Em relação ao *firewall*, é correto afirmar que ele:

(A) controla o tráfego de rede de acordo com regras definidas.  
(B) elimina a necessidade de antivírus nas estações.  
(C) impede que usuários informem senhas em sites falsos.  
(D) realiza cópias de segurança automáticas.  
(E) cifra todos os arquivos armazenados no computador.  


**Questão 17.** Uma equipe divulgou planilha com nome, CPF, filiação sindical e endereço de servidores. À luz da LGPD, é dado pessoal sensível:

(A) o conjunto formado por nome e CPF.  
(B) o CPF.  
(C) o nome.  
(D) o endereço.  
(E) a filiação sindical.  


**Questão 18.** Um órgão coletava, para mero cadastro de visitantes, dados sobre renda, religião e estado civil. À luz dos princípios da LGPD, a coleta viola mais diretamente o princípio da:

(A) portabilidade.  
(B) publicidade.  
(C) irretratabilidade.  
(D) necessidade.  
(E) disponibilidade.  


**Questão 19.** De acordo com a legislação vigente, a ANPD é:

(A) conselho consultivo ligado ao Congresso Nacional.  
(B) agência constituída como autarquia de natureza especial.  
(C) departamento do Banco Central do Brasil.  
(D) órgão da Presidência da República sem autonomia decisória.  
(E) empresa pública vinculada ao Ministério da Fazenda.  


**Questão 20.** Ao notar que os arquivos de seu computador foram cifrados e que há mensagem exigindo pagamento, a conduta mais adequada do servidor é:

(A) formatar o equipamento para eliminar as evidências.  
(B) copiar os arquivos para outros computadores da rede.  
(C) isolar o equipamento da rede e acionar a equipe de tratamento de incidentes.  
(D) pagar o resgate para reduzir o tempo de interrupção.  
(E) continuar trabalhando e registrar o fato no fim do mês.  


**Questão 21.** Segundo o Decreto nº 12.572/2025, a Política Nacional de Segurança da Informação tem a finalidade de assegurar, além da disponibilidade, da integridade e da confidencialidade, a:

(A) interoperabilidade.  
(B) economicidade.  
(C) legitimidade.  
(D) autenticidade.  
(E) portabilidade.  



### Inteligência artificial

**Questão 22.** Sobre a relação entre inteligência artificial (IA), aprendizado de máquina (ML) e aprendizado profundo (DL), é correto afirmar que:

(A) os três são campos independentes, sem interseção.  
(B) ML e DL são sinônimos, e IA é um tipo de ML.  
(C) DL é o campo mais amplo, do qual a IA faz parte.  
(D) ML abrange a IA e exclui o DL.  
(E) DL é subcampo do ML, que, por sua vez, é subcampo da IA.  


**Questão 23.** Uma equipe treinou um modelo com milhares de transações já identificadas como "fraude" ou "legítima" para classificar novas transações. Trata-se de aprendizado:

(A) supervisionado, em tarefa de classificação.  
(B) por reforço, em tarefa de regressão.  
(C) não supervisionado, em tarefa de agrupamento.  
(D) supervisionado, em tarefa de regressão.  
(E) não supervisionado, em tarefa de classificação.  


**Questão 24.** Um modelo acertou 99% dos casos nos dados de treinamento e apenas 61% em dados novos. O fenômeno é conhecido como:

(A) alucinação.  
(B) *overfitting*.  
(C) anonimização.  
(D) normalização.  
(E) *underfitting*.  


**Questão 25.** O conjunto de dados de teste, no desenvolvimento de um modelo, destina-se a:

(A) escolher os hiperparâmetros repetidas vezes.  
(B) ajustar os parâmetros internos do modelo.  
(C) avaliar o desempenho final em dados não utilizados no treinamento.  
(D) rotular automaticamente os dados não rotulados.  
(E) aumentar o volume do conjunto de treinamento.  


**Questão 26.** Um servidor pediu a um assistente baseado em LLM os fundamentos legais de um parecer. A resposta, bem redigida, citou uma portaria que não existe. O fenômeno e a providência adequada são, respectivamente:

(A) *overfitting*; aumentar a temperatura do modelo.  
(B) anonimização; citar a ferramenta como fonte normativa.  
(C) *phishing*; bloquear o acesso à internet.  
(D) viés algorítmico; repetir o mesmo pedido até a resposta mudar.  
(E) alucinação; conferir as referências em fontes oficiais antes de usar.  


**Questão 27.** Em relação aos modelos de linguagem de grande escala (LLMs), é correto afirmar que eles:

(A) armazenam todas as normas vigentes e as consultam como um banco de dados relacional.  
(B) garantem respostas idênticas para qualquer pedido semelhante.  
(C) geram texto a partir da previsão de *tokens* prováveis segundo o contexto.  
(D) funcionam apenas com dados rotulados por órgãos públicos.  
(E) compreendem a verdade dos fatos e, por isso, dispensam revisão.  


**Questão 28.** A técnica em que o usuário inclui, no *prompt*, alguns exemplos do resultado esperado antes de formular o pedido é chamada de:

(A) *few-shot*.  
(B) *fine-tuning*.  
(C) *data leakage*.  
(D) *clustering*.  
(E) *zero-shot*.  


**Questão 29.** Um sistema de triagem de currículos, treinado com decisões históricas, passou a preterir sistematicamente candidatas mulheres. O problema é mais bem descrito como:

(A) ataque de negação de serviço.  
(B) viés algorítmico decorrente dos dados de treinamento.  
(C) falta de normalização do banco de dados.  
(D) falha de disponibilidade do sistema.  
(E) alucinação do modelo generativo.  

