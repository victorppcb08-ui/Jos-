import sys, math, openpyxl
from openpyxl.worksheet.datavalidation import DataValidation
src, out = sys.argv[1], sys.argv[2]
wb = openpyxl.load_workbook(src)
ws = wb['P1 Registros']

OPT = ["Inteligência artificial (Alice)",
       "Banco de dados e cruzamentos estruturados",
       "Ampliação da equipe e análise manual por risco"]
PROB = "Detecção tardia de irregularidades em contratações públicas (caso Alice/CGU)"

# Identificação
ws['A1'] = "Problema 1 (adaptado para IA). " + PROB
ws['C4'] = "[preencher: identificação do grupo]"
ws['C5'] = "José de Castro Barreto Junior"

# 1. Definição do problema
ws['C8'] = PROB
ws['C9'] = ("O volume de contratações publicadas diariamente em vários portais (mais de 190 mil processos analisados pela Alice em 2023) "
            "excede a capacidade de leitura das equipes de auditoria. O controle atua por amostragem e a posteriori: cláusulas restritivas, "
            "direcionamento, sobrepreço no valor de referência e falhas de planejamento são detectados depois do contrato e dos pagamentos.")
ws['C10'] = ("O cidadão, que recebe obras e serviços mais caros ou piores; o erário, pelo dano financeiro; os licitantes honestos, excluídos "
             "por exigências restritivas; e os gestores de boa-fé, responsabilizados depois por falhas que poderiam ter sido corrigidas a tempo.")
ws['C11'] = ("Perpetua-se um controle reativo, com prejuízos já consumados, ressarcimentos longos e incertos, mais judicialização e perda de "
             "confiança nas compras públicas, contrariando o controle preventivo exigido pelo art. 169 da Lei nº 14.133/2021.")
ws['C12'] = ("Duas alternativas convencionais foram avaliadas como opções da matriz: (a) banco de dados e cruzamentos estruturados "
             "(consultas e painéis de BI sobre sanções, vínculos societários e preços); (b) ampliação da equipe com análise manual baseada em risco. "
             "A mudança de processo (modelos-padrão de edital, listas de verificação, PNCP) foi considerada complementar, não substituta. "
             "Adaptação: como o trabalho trata de IA, as colunas Blockchain, IoT e Alternativa convencional do modelo foram substituídas por estas três opções.")

# Cabeçalhos das opções
ws['E15'] = OPT[0]; ws['G15'] = OPT[1]; ws['I15'] = OPT[2]
ws['B27'] = OPT[0]; ws['B28'] = OPT[1]; ws['B29'] = OPT[2]

# 2. Matriz: (nota, evidência) por critério, por opção
M = {
 'E': [  # IA (Alice)
  (5, "Atua sobre a causa: a falta de capacidade de controle tempestivo e em escala. Analisa todo dia todos os processos publicados nas fontes monitoradas, antes da conclusão da compra. Amparo no art. 169 da Lei nº 14.133/2021."),
  (4, "Parte das trilhas (empresa sancionada, vínculos, preço fora de faixa) é automação de regras que um banco de dados faria sem IA. A leitura diária de milhares de editais e TRs não estruturados, não. Custo da Alice não é público."),
  (5, "Ganho decisivo: cobertura do universo, análise diária e preventiva, leitura de textos não estruturados e padronização do conhecimento dos auditores em trilhas. Ex.: redução de cerca de R$ 100 mi no valor de referência de obra rodoviária (CGU, 2024)."),
  (4, "Desenvolvimento interno da CGU há cerca de uma década (baixo aprisionamento a fornecedor). Fragilidades: dependência de pessoas-chave, manutenção contínua das trilhas e estabilidade das fontes (MGI, BB, Caixa, Imprensa Nacional). Custo e infraestrutura não públicos."),
  (3, "Decisão humana final e alerta que não suspende a licitação; histórico de alterações no Compras.gov.br. Faltam métricas públicas de erro, relatório de impacto à proteção de dados (LGPD, art. 38) e governança formal de IA. Riscos: falso negativo e viés de automação."),
  (4, "Auditável por rastros sem ler o código: documentação e versões das trilhas, registros de execução, teste de completude, tratamento dos alertas e histórico dos editais. Depende de documentação das trilhas e de metodologia pública de benefícios (dados de 2024 divergem entre fontes da CGU)."),
 ],
 'G': [  # BD e cruzamentos
  (3, "Atua sobre parte do problema: verificações em dados estruturados (sanções, vínculos societários, preços de referência). Não lê o conteúdo de editais e termos de referência, onde estão cláusulas restritivas e falhas de planejamento."),
  (3, "Leitura invertida. Resolve parcialmente: cobre os cruzamentos estruturados, mas deixa sem tratamento os documentos não estruturados, que concentram parte relevante dos riscos."),
  (3, "Entrega automação de regras e tempestividade sobre dados estruturados (consultas diárias). Não entrega leitura de textos em larga escala."),
  (4, "Tecnologia madura e de custo baixo, com competências de análise de dados já existentes nos órgãos de controle. Mantém a dependência das fontes de dados. Não há estimativa pública de custo."),
  (4, "Regras determinísticas são mais fáceis de explicar e revisar. Persistem o tratamento de dados pessoais (CPF de sócios e servidores) e a necessidade de controle de acesso e de registro das operações."),
  (4, "Consultas reproduzíveis e regras explícitas facilitam a reexecução pelo auditor. Exige documentação das regras e acesso às bases."),
 ],
 'I': [  # Ampliação da equipe
  (2, "Atua sobre o sintoma: aumenta a amostra, mas a análise continua amostral e majoritariamente a posteriori."),
  (2, "Leitura invertida. Não resolve: o custo cresce na proporção do volume de processos e a cobertura integral e diária é inviável."),
  (2, "Entrega juízo profissional aprofundado em casos selecionados, mas não entrega cobertura do universo, tempestividade nem automação."),
  (2, "Custo recorrente elevado (concurso, remuneração, capacitação) e proporcional ao volume. Capacidade existe, mas a expansão em escala é custosa e lenta."),
  (4, "Sem riscos de automação ou de viés de automação. Riscos de heterogeneidade e subjetividade entre analistas e de omissão por amostragem."),
  (3, "Auditável por papéis de trabalho e amostragem documental, como no controle tradicional. A confiabilidade depende do registro manual."),
 ],
}
for col, rows in M.items():
    ev = chr(ord(col) + 1)
    for i, (nota, txt) in enumerate(rows):
        r = 17 + i
        ws[f'{col}{r}'] = nota
        ws[f'{ev}{r}'] = txt
# altura das linhas da matriz conforme o maior texto (≈ 42 caracteres por linha na coluna de 38)
for i in range(6):
    r = 17 + i
    longest = max(len(ws[f'{c}{r}'].value) for c in 'FHJ')
    ws.row_dimensions[r].height = max(78, math.ceil(longest / 40) * 13 + 8)

# 4. Decisão
ws['C33'] = OPT[0]
JUST = ("O grupo recomenda a inteligência artificial (Alice), com condicionantes. O problema público é real, anterior à ferramenta e mensurável: "
 "o volume de contratações excede a capacidade de análise humana, e o controle tardio só encontra o dano depois de consumado. A Alice atua sobre essa causa, "
 "porque analisa diariamente todos os processos publicados nas fontes monitoradas, antes da conclusão da compra, como exige o art. 169 da Lei nº 14.133/2021. "
 "O ganho específico está na leitura, em larga escala, de documentos não estruturados, função que nenhuma das alternativas convencionais cumpre. "
 "Os cruzamentos estruturados obtiveram adequação moderada: resolvem a parte do problema que está em dados estruturados, a custo menor e com regras mais "
 "explicáveis, e de fato correspondem a parte das trilhas da própria Alice. A ampliação da equipe obteve adequação baixa, pois não escala e mantém o controle "
 "amostral e tardio. A nota mais baixa da Alice está em riscos e governança: a decisão humana final é adequada, mas faltam métricas públicas de erro, "
 "relatório de impacto à proteção de dados e governança formal de IA. Por isso a adequação é condicionada a quatro medidas: publicar indicadores de "
 "desempenho por trilha, avaliar periodicamente processos não alertados para estimar falsos negativos, documentar e versionar as trilhas, e adotar "
 "metodologia pública de mensuração de benefícios, já que as fontes oficiais divergem sobre os resultados de 2024. A mudança de processo, como modelos-padrão "
 "de edital e listas de verificação, deve acompanhar a ferramenta, e não substituí-la.")
ws['C34'] = JUST
ws['C36'] = ("Os cruzamentos estruturados seriam preferíveis se editais e termos de referência passassem a ser publicados em campos estruturados "
 "(por exemplo, modelos-padrão obrigatórios no PNCP), tornando desnecessária a leitura de texto livre, ou se a avaliação das trilhas mostrasse que as "
 "baseadas em texto têm baixa precisão. A ampliação da equipe seria preferível se o volume de contratações fosse pequeno o bastante para análise integral "
 "e tempestiva por auditores.")
ws['C37'] = ("BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Diário Oficial da União, Brasília, 15 ago. 2018.\n"
 "BRASIL. Lei nº 14.133, de 1º de abril de 2021. Lei de Licitações e Contratos Administrativos. Diário Oficial da União, Brasília, 1º abr. 2021.\n"
 "BRASIL. Tribunal de Contas da União. Acórdão nº 1.139/2022 – Plenário. TC 006.662/2021-8. Rel. Min. Aroldo Cedraz. Brasília, 2022.\n"
 "CONTROLADORIA-GERAL DA UNIÃO (CGU). Alice. Brasília: CGU. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/alice. Acesso em: 30 nov. 2026.\n"
 "CONTROLADORIA-GERAL DA UNIÃO (CGU). Órgãos federais economizaram, em 2024, 257 milhões de reais com apoio do Robô ALICE, da Controladoria-Geral da União. Brasília: CGU, 30 dez. 2024. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/noticias/2024/12/orgaos-federais-economizaram-em-2024-257-milhoes-de-reais-com-apoio-do-robo-alice-da-controladoria-geral-da-uniao. Acesso em: 30 nov. 2026.\n"
 "FILGUEIRAS, F. Matriz de adequação tecnológica: critérios. Slides da disciplina Transformação Digital, Encontro 4. 2026. Material de aula.\n"
 "MINISTÉRIO DA GESTÃO E DA INOVAÇÃO EM SERVIÇOS PÚBLICOS (MGI). Alice. Portal de Compras do Governo Federal. Disponível em: https://www.gov.br/compras/pt-br/sistemas/conheca-o-compras/alice. Acesso em: 30 nov. 2026.\n"
 "ALICE: desafios, resultados e perspectivas da ferramenta de auditoria contínua de compras públicas governamentais com uso de inteligência artificial. Revista da CGU, Brasília, v. 14, n. 26, jul./dez. 2022. Disponível em: https://revista.cgu.gov.br/Revista_da_CGU/article/view/530. Acesso em: 30 nov. 2026.")
ws["C37"] = "\n".join(sorted(ws["C37"].value.split("\n")))
ws.row_dimensions[9].height = 52; ws.row_dimensions[10].height = 40; ws.row_dimensions[11].height = 40
ws.row_dimensions[12].height = 66; ws.row_dimensions[34].height = 190; ws.row_dimensions[36].height = 66
ws.row_dimensions[37].height = 150

# Lista de validação da decisão com os novos nomes
for dv in list(ws.data_validations.dataValidation):
    if 'C33' in str(dv.sqref):
        dv.formula1 = '"' + ",".join(OPT + ["Nenhuma das opções"]) + '"'

# Síntese: rótulos coerentes com a adaptação
s = wb['Síntese']
s['A7'] = PROB
s['B6'] = "Blockchain (P1: IA – Alice)"
s['C6'] = "Internet das coisas (P1: BD e cruzamentos)"
s['D6'] = "Alternativa convencional (P1: ampliação da equipe)"

# P2 e P3: registro de que não se aplicam (a entrega é só a planilha)
NA = ("Não se aplica. Conforme a orientação da atividade, a matriz foi aplicada a uma única tecnologia já existente "
      "na Administração Pública, a Alice (CGU), baseada em inteligência artificial. A análise completa está na aba P1, "
      "cujas colunas de opções foram adaptadas para IA e para as alternativas convencionais pertinentes ao caso.")
for nome in ['P2 Transferências', 'P3 Monitoramento']:
    wb[nome]['C9'] = NA
    wb[nome].row_dimensions[9].height = 52

wb.save(out)
print("palavras da justificativa:", len(JUST.split()))
