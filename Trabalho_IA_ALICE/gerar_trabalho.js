// Gera o trabalho final: Matriz de Adequação Tecnológica aplicada à ALICE (CGU)
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, Footer, PageNumber, LevelFormat, PageBreak, VerticalAlign,
} = require("docx");

const OUT = process.argv[2] || "Trabalho_Final_ALICE_Matriz_Adequacao.docx";
const FONT = "Arial";
const W = 9071; // largura útil A4 com margens 3/2 cm (DXA)

// Mini-markup: **negrito**, *itálico*, [[texto a verificar]] (realce amarelo)
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[\[[^\]]+\]\])/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const s = m[0];
    if (s.startsWith("**")) out.push(new TextRun({ text: s.slice(2, -2), bold: true, ...base }));
    else if (s.startsWith("[[")) out.push(new TextRun({ text: "[" + s.slice(2, -2) + "]", shading: { type: ShadingType.CLEAR, fill: "FFF176", color: "auto" }, bold: true, ...base }));
    else out.push(new TextRun({ text: s.slice(1, -1), italics: true, ...base }));
    last = m.index + s.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}

const P = (text, opts = {}) => new Paragraph({
  children: runs(text, opts.run || {}),
  alignment: opts.align || AlignmentType.JUSTIFIED,
  spacing: { line: opts.line || 360, before: opts.before ?? 0, after: opts.after ?? 120 },
  indent: opts.noIndent ? undefined : { firstLine: 709 },
  keepNext: opts.keepNext,
});
const C = (text, opts = {}) => P(text, { align: AlignmentType.CENTER, noIndent: true, ...opts });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const B = (text) => new Paragraph({
  numbering: { reference: "bullets", level: 0 }, children: runs(text),
  alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, after: 60 },
});
const Q = (text) => new Paragraph({ // caixa com a pergunta da matriz
  children: runs(text, { size: 22 }), alignment: AlignmentType.JUSTIFIED,
  spacing: { line: 300, before: 60, after: 160 }, indent: { left: 284, right: 284 },
  shading: { type: ShadingType.CLEAR, fill: "EAF1F6", color: "auto" },
  border: { left: { style: BorderStyle.SINGLE, size: 18, color: "2E6E8E", space: 6 } },
});
const VERDICT = (label, text) => new Paragraph({
  children: [new TextRun({ text: "Enquadramento: ", bold: true }), new TextRun({ text: label, bold: true, color: "1F5C3A" }), ...runs(" — " + text)],
  alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, before: 60, after: 200 },
  border: { top: { style: BorderStyle.SINGLE, size: 4, color: "999999", space: 4 } },
});
const REF = (text) => new Paragraph({ children: runs(text), alignment: AlignmentType.LEFT, spacing: { line: 240, after: 200 } });

const border = { style: BorderStyle.SINGLE, size: 4, color: "8C8C8C" };
const borders = { top: border, bottom: border, left: border, right: border };
function table(widths, rows, headerFill = "2E6E8E") {
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((r, i) => new TableRow({
      tableHeader: i === 0,
      cantSplit: true,
      children: r.map((cell, j) => new TableCell({
        borders, width: { size: widths[j], type: WidthType.DXA },
        verticalAlign: VerticalAlign.CENTER,
        shading: i === 0 ? { fill: headerFill, type: ShadingType.CLEAR, color: "auto" } : (i % 2 === 0 ? { fill: "F4F7F9", type: ShadingType.CLEAR, color: "auto" } : undefined),
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: String(cell).split("\n").map((line) => new Paragraph({
          children: runs(line, i === 0 ? { bold: true, color: "FFFFFF", size: 20 } : { size: 20 }),
          spacing: { line: 260, after: 40 },
        })),
      })),
    })),
  });
}
const spacer = () => new Paragraph({ children: [], spacing: { after: 120 } });
const caption = (t) => new Paragraph({ children: runs(t, { size: 20, bold: true }), alignment: AlignmentType.LEFT, spacing: { before: 120, after: 80 }, keepNext: true });
const fonte = (t) => new Paragraph({ children: runs(t, { size: 18 }), spacing: { before: 60, after: 240 } });

// ------------------------------------------------------------------ CAPA
const capa = [
  C("[[NOME DA INSTITUIÇÃO]]", { run: { bold: true } }),
  C("[[NOME DO CURSO / PROGRAMA]]", { run: { bold: true } }),
  C("Disciplina: Transformação Digital — Prof. Fernando Filgueiras", { after: 1800 }),
  C("[[NOME DO(A) ALUNO(A)]]", { after: 2200 }),
  C("**APLICAÇÃO DA MATRIZ DE ADEQUAÇÃO TECNOLÓGICA À FERRAMENTA ALICE — ANALISADOR DE LICITAÇÕES, CONTRATOS E EDITAIS — DA CONTROLADORIA-GERAL DA UNIÃO**", { line: 360 }),
  C("Trabalho apresentado à disciplina de Transformação Digital (Encontro 4 — Matriz de adequação tecnológica)", { before: 600, after: 3400, run: { size: 22 } }),
  C("[[CIDADE]]"),
  C("2026", { after: 0 }),
  new Paragraph({ children: [new PageBreak()] }),
];

// ------------------------------------------------------------------ IDENTIFICAÇÃO
const ident = [
  H1("IDENTIFICAÇÃO DO CASO"),
  table([2600, W - 2600], [
    ["Item", "Descrição"],
    ["Tecnologia escolhida", "**Alice — Analisador de Licitações, Contratos e Editais**"],
    ["Órgão responsável", "Controladoria-Geral da União (CGU)"],
    ["Usuários atuais", "Auditores da CGU; gestores de órgãos e entes cadastrados (126 entes: 32 federais, 33 estaduais/distritais e 61 municipais); desde dezembro de 2025, agentes de contratação no Compras.gov.br. O TCU utiliza e desenvolve versão própria da ferramenta."],
    ["Natureza da tecnologia", "Auditoria contínua de contratações públicas por mineração de textos, trilhas de auditoria automatizadas e técnicas de inteligência artificial"],
    ["Problema-alvo", "Detecção tardia de irregularidades em um volume de contratações que excede a capacidade de análise humana"],
    ["Resultado do enquadramento", "**ADEQUADA, COM CONDICIONANTES** (ver seção 4)"],
  ]),
  fonte("Fonte: elaboração própria a partir de CGU ([s.d.]; 2024) e MGI ([s.d.]b)."),

  H1("1 INTRODUÇÃO"),
  P("Este trabalho aplica a Matriz de Adequação Tecnológica apresentada na disciplina a uma tecnologia já em operação na Administração Pública brasileira: a **Alice**, ferramenta da Controladoria-Geral da União (CGU) que analisa, de forma automatizada, editais e demais documentos de contratações públicas e emite alertas de risco antes que a compra seja concluída."),
  P("A matriz é composta por seis critérios: (1) problema público; (2) alternativa convencional; (3) ganho específico da tecnologia; (4) custos e capacidades; (5) riscos e governança; e (6) implicações para o controle. Como a matriz foi apresentada com exemplos de *blockchain* e Internet das Coisas (IoT), as perguntas de cada critério foram adaptadas para inteligência artificial (IA) (FILGUEIRAS, 2026), mantendo-se sua lógica: verificar se a tecnologia responde a um problema real e se oferece um ganho que soluções mais simples não ofereceriam, a um custo e a um risco aceitáveis e de forma auditável."),
  P("Adotou-se como regra de método utilizar apenas informações com fonte pública identificável (sítios oficiais da CGU e do Ministério da Gestão e da Inovação em Serviços Públicos — MGI, legislação, jurisprudência do TCU e publicações técnicas da CGU). Quando a informação não é pública (por exemplo, o custo de desenvolvimento da ferramenta), isso é dito expressamente, em vez de ser suprido por suposição."),

  H1("2 A TECNOLOGIA: O QUE É E COMO FUNCIONA A ALICE"),
  P("Alice é o acrônimo de **Analisador de Licitações, Contratos e Editais**, ferramenta desenvolvida pela CGU que analisa diariamente, de forma automatizada, processos de compras e contratações publicados no Compras.gov.br, no Licitações-e (Banco do Brasil), no Licitações Caixa e, no caso de dispensas e inexigibilidades, no Diário Oficial da União (CGU, [s.d.])."),
  P("A ferramenta utiliza técnicas de mineração de textos e de inteligência artificial para aplicar **trilhas de auditoria**, que traduzem em testes automatizados o conhecimento acumulado pelos auditores da CGU. Cada trilha pode gerar alertas sobre um risco específico, e a análise alcança tanto os documentos de planejamento da contratação quanto os editais (CGU, 2024). Em termos práticos, a Alice não “decide” se há fraude: ela **seleciona e prioriza** os processos e os trechos que merecem exame humano."),
  P("Os alertas eram tradicionalmente encaminhados por e-mail a auditores cadastrados. A partir de dezembro de 2025, em cooperação entre CGU e MGI, os alertas passaram a aparecer também na Área de Trabalho do Governo (ATG) do Compras.gov.br, permitindo que o próprio agente de contratação revise e corrija o edital ou o termo de referência antes da disputa, com registro do histórico de alterações (MGI, [s.d.]a; [s.d.]b)."),
  P("Quanto à origem, a literatura técnica registra que a ferramenta foi concebida na CGU em 2014, entrou em uso em 2015 e foi compartilhada com o Tribunal de Contas da União (TCU) em 2016, que passou a utilizá-la e a desenvolvê-la em versão própria (ALICE..., 2022; BORGES et al., [s.d.]) [[VERIFICAR: confirmar as datas 2014/2015/2016 nessas duas fontes primárias]]."),
  P("Sobre escala e resultados, a CGU informa que, em 2023, a Alice analisou mais de 190 mil processos de compras e que os alertas levaram ao cancelamento ou à suspensão de compras que totalizaram mais de R$ 2,08 bilhões (CGU, [s.d.]). Para 2024, as próprias fontes oficiais da CGU apresentam números diferentes, como se vê na Tabela 1 — ponto que será retomado na análise do critério 6."),
  caption("Tabela 1 — Resultados da Alice em 2024 segundo duas fontes oficiais da CGU"),
  table([3171, 2950, 2950], [
    ["Indicador (2024)", "Página institucional da Alice (CGU, [s.d.])", "Notícia de 30/12/2024 (CGU, 2024)"],
    ["Processos analisados", "Mais de 161 mil", "118.069"],
    ["Auditorias iniciadas", "212", "206"],
    ["Valor das compras auditadas", "R$ 30,57 bilhões", "R$ 25,57 bilhões"],
    ["Benefício / economia", "R$ 1,25 bilhão em benefícios financeiros", "R$ 257,25 milhões economizados (auditorias concluídas)"],
  ]),
  fonte("Fonte: CGU ([s.d.]); CGU (2024). As diferenças podem decorrer de datas de corte ou de conceitos distintos (benefício total x economia em auditorias concluídas), o que as fontes não esclarecem."),
];

// ------------------------------------------------------------------ MATRIZ
const matriz = [
  H1("3 APLICAÇÃO DA MATRIZ DE ADEQUAÇÃO TECNOLÓGICA"),

  // 3.1
  H2("3.1 Critério 1 — Problema público"),
  Q("**Pergunta da matriz:** Qual é o problema, quem o sofre e o que acontece se ele não for resolvido? Um problema mal definido é o primeiro sinal de solução em busca de problema."),
  P("**Qual é o problema.** As contratações públicas brasileiras são numerosas, descentralizadas e publicadas diariamente em diferentes portais. A Alice analisou mais de 190 mil processos apenas em 2023 (CGU, [s.d.]), volume que torna inviável a leitura integral por equipes de auditoria. Por isso, o controle tradicional atua por amostragem e, em regra, *a posteriori*. Irregularidades como cláusulas restritivas à competição, direcionamento, sobrepreço no valor de referência e falhas de planejamento tendem a ser detectadas apenas depois de assinado o contrato e realizados os pagamentos, quando a correção é mais cara e a recuperação de recursos é lenta e incerta."),
  P("Em síntese, o problema **não é ausência de norma, mas falta de capacidade de controle tempestivo e em escala**. A própria Lei nº 14.133/2021 determina, em seu art. 169, que as contratações se submetam a “práticas contínuas e permanentes de gestão de riscos e de controle preventivo, inclusive mediante adoção de recursos de tecnologia da informação” (BRASIL, 2021)."),
  P("**Quem sofre.** (i) O cidadão, que recebe serviços e obras mais caros ou de pior qualidade; (ii) o erário, pelo dano financeiro; (iii) os licitantes honestos, excluídos por exigências restritivas; e (iv) os próprios gestores de boa-fé, que podem ser responsabilizados depois por falhas que teriam sido corrigidas se apontadas a tempo."),
  P("**O que acontece se não for resolvido.** Perpetua-se um controle reativo, com prejuízos já consumados, processos de ressarcimento longos, maior judicialização e perda de confiança nas compras públicas."),
  P("**Teste da “solução em busca de problema”.** O problema é anterior à tecnologia, é mensurável (número de processos, valores envolvidos) e a ferramenta nasceu do conhecimento acumulado pelos auditores, convertido em trilhas. Trata-se, portanto, de tecnologia orientada à demanda, e não de adoção motivada por modismo."),
  VERDICT("ATENDE", "problema público bem definido, relevante, mensurável e com amparo legal expresso para o uso de tecnologia no controle preventivo."),

  // 3.2
  H2("3.2 Critério 2 — Alternativa convencional"),
  Q("**Pergunta da matriz:** O problema pode ser resolvido com banco de dados, assinatura digital, integração de sistemas ou mudança de processo? Qual é o custo dessa alternativa?"),
  P("Este é o critério que exige mais honestidade analítica, porque parte relevante do problema **pode** ser enfrentada com soluções convencionais. Foram consideradas três alternativas:"),
  B("**Ampliar a equipe e manter a análise manual baseada em risco.** É a alternativa mais intuitiva, mas não escala: o custo cresce de forma proporcional ao volume de processos, e a análise continuaria majoritariamente amostral e tardia."),
  B("**Banco de dados e cruzamentos estruturados (consultas e painéis de BI).** Verificações como empresa sancionada, vínculos societários ou preço de referência fora de faixa podem ser feitas com consultas a bases estruturadas, sem IA. Ou seja, **parte das trilhas da Alice é, em essência, automação de regras sobre dados estruturados**, que um sistema convencional também realizaria."),
  B("**Mudança de processo.** Padronização de editais por modelos-padrão, listas de verificação obrigatórias e centralização da publicação no Portal Nacional de Contratações Públicas (PNCP) reduzem riscos na origem. São medidas complementares, não substitutas: a própria integração da Alice ao Compras.gov.br, em 2025, é uma mudança de processo que se apoia na tecnologia."),
  P("**O que a alternativa convencional não faz bem** é ler, todos os dias, milhares de documentos não estruturados (editais, termos de referência, estudos técnicos preliminares em PDF) e localizar neles cláusulas e padrões de risco. É nesse ponto que a mineração de textos e a IA justificam sua adoção."),
  P("**Custo.** A CGU não divulga o custo consolidado de desenvolvimento e manutenção da Alice, e também não há estimativa pública do custo da alternativa de ampliação de pessoal. Assim, **não é possível afirmar com base em dados públicos que o custo da ferramenta é “baixo” ou que “uma única fraude evitada paga o sistema”**. Qualitativamente, observa-se que o desenvolvimento interno aproveita equipe e dados já existentes e que o custo marginal de estender os alertas a novos órgãos e entes é reduzido, o que favorece a solução tecnológica."),
  VERDICT("ATENDE, COM RESSALVA", "a IA se justifica para a análise de textos não estruturados em larga escala; para os cruzamentos de dados estruturados, a alternativa convencional bastaria — e a Alice, na prática, combina ambas. A comparação de custos não pode ser quantificada com dados públicos."),

  // 3.3
  H2("3.3 Critério 3 — Ganho específico da tecnologia"),
  Q("**Pergunta da matriz (adaptada para IA):** O que a IA acrescenta que a alternativa não oferece? Integridade compartilhada, dados em tempo real, automação de regras."),
  B("**Cobertura do universo, e não de amostra:** todos os processos publicados nas fontes monitoradas são analisados (mais de 190 mil em 2023)."),
  B("**Tempestividade (dados quase em tempo real):** a análise é diária e ocorre antes da conclusão da compra, deslocando o controle do modelo *a posteriori* para o preventivo. Exemplo divulgado pela CGU: alerta sobre orçamento de obra rodoviária que resultou em redução de cerca de R$ 100 milhões no valor de referência de um edital de serviços de engenharia (CGU, 2024)."),
  B("**Leitura de dados não estruturados:** a mineração de textos permite examinar o conteúdo dos documentos, o que consultas a bancos de dados convencionais não fazem."),
  B("**Automação de regras e institucionalização do conhecimento:** as trilhas transformam a experiência individual dos auditores em critérios padronizados e replicáveis, reduzindo a dependência de quem analisa e a heterogeneidade entre análises."),
  B("**Priorização da capacidade escassa de auditoria:** o auditor passa a dedicar seu tempo aos casos de maior risco."),
  B("**Integridade compartilhada (parcial):** com a integração ao Compras.gov.br, gestor e controle passam a compartilhar o mesmo alerta e o histórico de alterações do edital, criando uma trilha comum de evidências."),
  B("**Escalabilidade federativa:** 126 entes cadastrados para receber alertas, incluindo estados e municípios (CGU, [s.d.])."),
  P("**Limites do ganho.** A ferramenta só enxerga o que está publicado e legível: documentos digitalizados como imagem, publicações incompletas e irregularidades que não deixam rastro documental (conluio entre licitantes ou pagamento de propina, por exemplo) escapam às trilhas. Além disso, os benefícios divulgados resultam da combinação do alerta com a atuação humana posterior, de modo que não medem isoladamente o efeito da tecnologia."),
  VERDICT("ATENDE", "há ganho específico claro em escala, tempestividade e leitura de textos, que justifica a tecnologia frente às alternativas convencionais."),

  // 3.4
  H2("3.4 Critério 4 — Custos e capacidades"),
  Q("**Pergunta da matriz:** Infraestrutura, competências, manutenção, energia e dependência de fornecedores. Quem opera a solução daqui a cinco anos?"),
  P("**Infraestrutura.** A operação exige coleta diária de documentos em diversos portais, armazenamento e processamento de textos. Não há informação pública detalhada sobre a infraestrutura utilizada nem sobre seu custo."),
  P("**Competências.** A ferramenta depende de uma combinação rara de perfis: auditores especialistas em contratações, que formulam as trilhas, e profissionais de ciência e engenharia de dados, que as implementam. Essa combinação é o principal ativo e, ao mesmo tempo, um ponto de fragilidade (concentração de conhecimento em poucas pessoas)."),
  P("**Manutenção.** As trilhas precisam ser atualizadas continuamente: a substituição integral do regime da Lei nº 8.666/1993 pela Lei nº 14.133/2021, a criação do PNCP e mudanças no formato dos portais alteram documentos e campos analisados. Sem recalibração, aumentam os falsos positivos e os falsos negativos."),
  P("**Energia.** Não há dado público sobre consumo. Por sua natureza (mineração de textos e regras), a solução tende a demandar menos recursos computacionais que modelos generativos de grande porte, mas essa avaliação é qualitativa."),
  P("**Dependência de fornecedores.** Por se tratar de desenvolvimento interno da CGU, o risco de aprisionamento a fornecedor privado (*vendor lock-in*) é baixo. A dependência relevante é de **provedores de dados**: MGI (Compras.gov.br e PNCP), Banco do Brasil, Caixa e Imprensa Nacional. Mudanças de formato ou de acesso nessas fontes afetam diretamente a ferramenta."),
  P("**Quem opera em cinco anos?** A CGU, como proprietária e mantenedora; o MGI, como parceiro da integração ao Compras.gov.br; o TCU, com sua versão própria; e estados e municípios, como usuários. A sustentabilidade depende de institucionalizar a ferramenta — ato normativo, documentação técnica, plano de sucessão da equipe e dotação orçamentária específica —, e não apenas da permanência das pessoas que a criaram."),
  VERDICT("ATENDE, COM CONDICIONANTES", "a CGU demonstrou capacidade de desenvolver e operar a ferramenta por cerca de uma década, mas a continuidade depende de pessoas-chave, de manutenção permanente das trilhas e da estabilidade das fontes de dados."),

  // 3.5
  H2("3.5 Critério 5 — Riscos e governança"),
  Q("**Pergunta da matriz:** Dados pessoais, segurança, reversibilidade de erros, responsabilidade por falhas, interoperabilidade e saída."),
  P("A Tabela 2 consolida os principais riscos identificados, com os controles existentes (quando há informação pública) e os controles recomendados."),
  caption("Tabela 2 — Matriz de riscos da Alice"),
  table([1900, 3471, 3700], [
    ["Risco", "Descrição", "Controle existente / recomendado"],
    ["Falso positivo", "Alerta indevido gera retrabalho, atraso na contratação e pode induzir comportamento defensivo do gestor.", "Existente: o alerta não suspende a licitação; há validação humana. Recomendado: medir a taxa de confirmação por trilha e recalibrar as de baixa precisão."],
    ["Falso negativo", "Irregularidades fora das trilhas não são detectadas, gerando falsa sensação de segurança.", "Recomendado: auditar periodicamente amostras de processos não alertados; atualizar tipologias com base em achados de auditoria e denúncias."],
    ["Dependência excessiva (viés de automação)", "Auditores e gestores passam a seguir o alerta sem análise crítica, ou a considerar “limpo” o que não foi alertado.", "Recomendado: capacitação contínua; exigir motivação tanto para acatar quanto para afastar o alerta."],
    ["Dados pessoais (LGPD)", "Tratamento de CPF de sócios, de servidores e cruzamentos entre bases.", "Recomendado: base legal no art. 7º, III, e no art. 23 da LGPD; minimização; controle de acesso por perfil; registro das operações; relatório de impacto à proteção de dados (art. 38)."],
    ["Segurança e sigilo", "Vazamento de alertas sinaliza alvos de auditoria; divulgação detalhada das trilhas permite que fraudadores as contornem.", "Recomendado: perfis de acesso e registros (logs); transparência pública no nível das categorias de risco, com a lógica detalhada acessível aos órgãos de controle."],
    ["Reversibilidade de erros", "Alerta equivocado pode levar a alteração indevida do edital.", "Existente: o Compras.gov.br mantém histórico de alterações dos documentos (MGI, [s.d.]b). Recomendado: canal para o gestor contestar o alerta."],
    ["Responsabilidade por falhas", "Dúvida sobre quem responde por erro decorrente de alerta acatado ou ignorado.", "A decisão permanece humana e imputável ao agente competente; o alerta é subsídio, não ato administrativo. Recomendado: orientação normativa sobre o tratamento dos alertas."],
    ["Desatualização (deriva)", "Mudanças normativas e de formato tornam trilhas obsoletas.", "Recomendado: ciclo formal de revisão das trilhas, com versionamento."],
    ["Interoperabilidade e saída", "Dependência dos formatos dos portais de compras.", "Desenvolvimento próprio facilita a saída. Recomendado: consumir dados por interfaces estáveis (API do PNCP) e manter documentação técnica atualizada."],
  ]),
  fonte("Fonte: elaboração própria. Controles “existentes” somente quando há fonte pública; os demais são recomendações deste trabalho."),
  P("Um aspecto de governança favorável é que a Alice **não toma decisões automatizadas** que afetem direitos de terceiros: ela produz alertas que dependem de avaliação humana. Isso reduz, mas não elimina, as preocupações do art. 20 da LGPD (revisão de decisões automatizadas). Em contrapartida, não foram encontradas publicações oficiais sobre métricas de precisão dos alertas, relatório de impacto à proteção de dados ou política formal de governança de IA específica da ferramenta."),
  VERDICT("ATENDE PARCIALMENTE", "o desenho com decisão humana final é adequado, mas a governança publicamente verificável (métricas de erro, proteção de dados, revisão das trilhas) precisa ser fortalecida."),

  // 3.6
  H2("3.6 Critério 6 — Implicações para o controle"),
  Q("**Pergunta da matriz (adaptada para IA):** Como o controle externo audita um sistema de IA? Quais evidências ele consegue obter?"),
  P("A Alice tem uma particularidade: ela é, ao mesmo tempo, **instrumento de controle** e **objeto de controle**. Isso traz três implicações."),
  P("**(a) Mudança na natureza do controle.** O controle passa de corretivo e *a posteriori* para preventivo e concomitante. Na lógica das linhas de defesa do art. 169 da Lei nº 14.133/2021, a CGU (terceira linha) passa a alimentar diretamente o agente de contratação (primeira linha) por meio dos alertas no Compras.gov.br. Além disso, o registro do alerta e de seu tratamento se torna evidência relevante em futuros processos de responsabilização."),
  P("**(b) Como auditar a ferramenta.** O auditor (interno ou externo) não precisa ler o código-fonte para avaliar a Alice; pode auditar o **processo e os resultados**, a partir das seguintes evidências:"),
  B("**Documentação das trilhas:** critério de auditoria, regra implementada, fonte de dados, versão e período de vigência."),
  B("**Registros de execução:** processos coletados e analisados por dia; alertas emitidos por trilha."),
  B("**Teste de completude:** comparar os editais publicados nos portais com os efetivamente coletados pela ferramenta."),
  B("**Tratamento dos alertas:** confirmação ou descarte, justificativa e responsável, inclusive nos relatórios de auditoria publicados pela CGU."),
  B("**Histórico de alterações dos editais** no Compras.gov.br, antes e depois do alerta."),
  B("**Reexecução** (*reperformance*) de trilhas sobre amostra de processos e exame de **amostra de processos não alertados**, para estimar falsos negativos."),
  B("**Metodologia de cálculo dos benefícios.** A divergência entre fontes oficiais para 2024 (Tabela 1) mostra que essa é uma evidência que o controle deve exigir, sob pena de os resultados divulgados não serem comparáveis nem verificáveis."),
  P("**(c) Independência do controle externo.** O TCU utiliza e desenvolve versão própria da Alice. Ao auditar a ferramenta da CGU, deve atentar para o risco de autorrevisão, já que compartilha a mesma lógica de origem. O próprio TCU, no levantamento sobre o uso de IA na Administração Pública Federal (Acórdão nº 1.139/2022-Plenário), reconheceu a necessidade de desenvolver referencial próprio para auditar aplicações e algoritmos de IA (BRASIL, 2022)."),
  VERDICT("ATENDE, DESDE QUE DOCUMENTADA", "a ferramenta é auditável porque gera rastros (alertas, tratamentos, versões de editais); a auditabilidade, porém, depende de documentação das trilhas e de metodologia transparente de mensuração de resultados."),
];

// ------------------------------------------------------------------ SÍNTESE / CONCLUSÃO
const fim = [
  H1("4 QUADRO-SÍNTESE DO ENQUADRAMENTO"),
  caption("Quadro 1 — Síntese da aplicação da matriz à Alice"),
  table([1900, 4871, 2300], [
    ["Critério", "Principal achado", "Enquadramento"],
    ["1. Problema público", "Volume de contratações excede a capacidade de análise humana; controle tardio; amparo no art. 169 da Lei nº 14.133/2021.", "Atende"],
    ["2. Alternativa convencional", "Cruzamentos estruturados seriam viáveis sem IA; a leitura de textos em larga escala, não. Custos não são públicos.", "Atende, com ressalva"],
    ["3. Ganho específico", "Cobertura do universo, análise diária e preventiva, leitura de textos, padronização do conhecimento.", "Atende"],
    ["4. Custos e capacidades", "Desenvolvimento interno (baixo lock-in), mas dependência de pessoas-chave e de fontes de dados.", "Atende, com condicionantes"],
    ["5. Riscos e governança", "Decisão humana final; faltam métricas públicas de erro, relatório de impacto (LGPD) e governança formal de IA.", "Atende parcialmente"],
    ["6. Implicações para o controle", "Controle preventivo; auditável por rastros; metodologia de benefícios precisa de transparência.", "Atende, desde que documentada"],
  ]),
  fonte("Fonte: elaboração própria."),

  H1("5 CONCLUSÃO"),
  P("A aplicação da matriz indica que a Alice é uma tecnologia **adequada** ao problema público que pretende enfrentar. O problema é real, anterior à ferramenta e mensurável; o ganho específico em relação às alternativas convencionais é claro na leitura diária e em larga escala de documentos não estruturados; e o desenho com decisão humana final é compatível com uma boa governança do uso de IA no setor público."),
  P("O enquadramento, porém, é de **adequação com condicionantes**, e não de adequação plena. A análise com olhar de auditor evidenciou pontos que as narrativas de sucesso costumam omitir: parte das trilhas é automação de regras que dispensaria IA; o custo da ferramenta não é público; os resultados divulgados pelas próprias fontes oficiais não são consistentes entre si; e não há evidência pública de métricas de erro, de relatório de impacto à proteção de dados ou de política formal de governança da ferramenta."),
  P("Recomenda-se, portanto, como condição para a manutenção do enquadramento:"),
  B("publicar indicadores de desempenho dos alertas (taxa de confirmação por trilha e estimativa de falsos negativos);"),
  B("padronizar e divulgar a metodologia de cálculo dos benefícios financeiros;"),
  B("elaborar relatório de impacto à proteção de dados pessoais e formalizar a governança de IA da ferramenta;"),
  B("institucionalizar a ferramenta (normativo, documentação, sucessão da equipe e orçamento próprio); e"),
  B("estabelecer ciclo periódico de revisão e versionamento das trilhas."),
  P("Conclui-se que o sucesso da Alice não decorre apenas da tecnologia, mas de ter sido construída a partir do conhecimento dos auditores, para um problema bem definido, e de manter o ser humano como responsável pela decisão. **Resultado da matriz: tecnologia ADEQUADA e RECOMENDADA, com condicionantes de governança e monitoramento contínuo dos riscos.**"),

  new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, alignment: AlignmentType.CENTER, children: [new TextRun("REFERÊNCIAS")] }),
  REF("ALICE: desafios, resultados e perspectivas da ferramenta de auditoria contínua de compras públicas governamentais com uso de inteligência artificial. **Revista da CGU**, Brasília, v. 14, n. 26, jul./dez. 2022. Disponível em: https://revista.cgu.gov.br/Revista_da_CGU/article/view/530. Acesso em: 30 nov. 2026. [[VERIFICAR: incluir autores e páginas]]"),
  REF("BORGES, Alessandro de Oliveira; BELGA, Joyce Lustosa; GAZZOLA, Pedro Otávio Lima; MORAIS, Alysson Barros de. ALICE: análise automatizada de contratações públicas para prevenção de irregularidades e combate à corrupção. **Cadernos Técnicos da CGU**, Brasília. Disponível em: https://revista.cgu.gov.br/Cadernos_CGU/article/view/867. Acesso em: 30 nov. 2026. [[VERIFICAR: volume e ano]]"),
  REF("BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). **Diário Oficial da União**, Brasília, 15 ago. 2018."),
  REF("BRASIL. Lei nº 14.133, de 1º de abril de 2021. Lei de Licitações e Contratos Administrativos. **Diário Oficial da União**, Brasília, 1º abr. 2021."),
  REF("BRASIL. Tribunal de Contas da União. **Acórdão nº 1.139/2022 – Plenário**. Levantamento sobre a utilização de inteligência artificial na Administração Pública Federal. TC 006.662/2021-8. Relator: Min. Aroldo Cedraz. Brasília, 2022. [[VERIFICAR: data da sessão — 25/05/2022]]"),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). **Alice**. Brasília: CGU, [s.d.]. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/alice. Acesso em: 30 nov. 2026."),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). **Órgãos federais economizaram, em 2024, 257 milhões de reais com apoio do Robô ALICE, da Controladoria-Geral da União**. Brasília: CGU, 30 dez. 2024. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/noticias/2024/12/orgaos-federais-economizaram-em-2024-257-milhoes-de-reais-com-apoio-do-robo-alice-da-controladoria-geral-da-uniao. Acesso em: 30 nov. 2026."),
  REF("FILGUEIRAS, Fernando. **Matriz de adequação tecnológica: critérios**. Slides da disciplina Transformação Digital, Encontro 4. [S.l.], 2026. Material de aula."),
  REF("MINISTÉRIO DA GESTÃO E DA INOVAÇÃO EM SERVIÇOS PÚBLICOS (MGI). **Alice**. Portal de Compras do Governo Federal. Brasília: MGI, [s.d.]a. Disponível em: https://www.gov.br/compras/pt-br/sistemas/conheca-o-compras/alice. Acesso em: 30 nov. 2026."),
  REF("MINISTÉRIO DA GESTÃO E DA INOVAÇÃO EM SERVIÇOS PÚBLICOS (MGI). **Perguntas frequentes: Alice**. Portal de Compras do Governo Federal. Brasília: MGI, [s.d.]b. Disponível em: https://www.gov.br/compras/pt-br/acesso-a-informacao/perguntas-frequentes/alice. Acesso em: 30 nov. 2026."),
];

const doc = new Document({
  creator: "Autor do trabalho",
  title: "Matriz de Adequação Tecnológica — ALICE (CGU)",
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 26, bold: true, color: "1F3B4D" },
        paragraph: { spacing: { before: 360, after: 180 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 24, bold: true, color: "2E6E8E" },
        paragraph: { spacing: { before: 300, after: 120 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 709, hanging: 284 } } } }] }] },
  sections: [{
    properties: {
      titlePage: true,
      page: { size: { width: 11906, height: 16838 }, margin: { top: 1701, left: 1701, bottom: 1134, right: 1134 } },
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ children: [PageNumber.CURRENT], size: 20 })] })] }),
      first: new Footer({ children: [new Paragraph({ children: [] })] }),
    },
    children: [...capa, ...ident, ...matriz, ...fim],
  }],
});

Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(OUT, buf); console.log("gerado:", OUT); });
