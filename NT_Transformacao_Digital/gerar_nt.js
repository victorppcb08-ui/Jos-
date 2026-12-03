// Gera a Nota Técnica Avaliativa sobre a governança da Alice (CGU)
// Uso: node gerar_nt.js [saida.docx]
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, Footer, Header, PageNumber, LevelFormat, PageBreak, VerticalAlign,
} = require("docx");

const OUT = process.argv[2] || "NT_Avaliativa_Alice_Governanca.docx";
const FONT = "Arial";
const W = 9071; // largura útil A4, margens 3 cm (sup./esq.) e 2 cm (inf./dir.)
const LINE = 288; // 1,2 entrelinhas no corpo
const SZ = 23; // 11,5 pt

// Mini-markup: **negrito**, _itálico_, [[pendência]] (fundo amarelo)
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|_[^_]+_|\[\[[^\]]+\]\])/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const s = m[0];
    if (s.startsWith("**")) out.push(new TextRun({ text: s.slice(2, -2), bold: true, ...base }));
    else if (s.startsWith("[[")) out.push(new TextRun({ text: "[" + s.slice(2, -2) + "]", bold: true, shading: { type: ShadingType.CLEAR, fill: "FFF176", color: "auto" }, ...base }));
    else out.push(new TextRun({ text: s.slice(1, -1), italics: true, ...base }));
    last = m.index + s.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}

// Parágrafo numerado no padrão de nota técnica (ex.: "3.4.")
const NP = (num, text, opts = {}) => new Paragraph({
  children: [new TextRun({ text: num + "\t", bold: true }), ...runs(text)],
  alignment: AlignmentType.JUSTIFIED,
  spacing: { line: LINE, after: 110 },
  indent: { left: 709, hanging: 709 },
  tabStops: [{ type: "left", position: 709 }],
  keepNext: opts.keepNext,
});
const P = (text, opts = {}) => new Paragraph({
  children: runs(text, opts.run || {}), alignment: opts.align || AlignmentType.JUSTIFIED,
  spacing: { line: opts.line || LINE, before: opts.before ?? 0, after: opts.after ?? 110 },
  indent: opts.indent, keepNext: opts.keepNext,
});
const C = (text, opts = {}) => P(text, { align: AlignmentType.CENTER, ...opts });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const B = (text, lvl = 0) => new Paragraph({
  numbering: { reference: "bullets", level: lvl }, children: runs(text),
  alignment: AlignmentType.JUSTIFIED, spacing: { line: LINE, after: 60 },
});
const REF = (text) => new Paragraph({ children: runs(text, { size: 21 }), alignment: AlignmentType.LEFT, spacing: { line: 240, after: 140 } });
const caption = (t) => new Paragraph({ children: runs(t, { size: 20, bold: true }), spacing: { before: 100, after: 60 }, keepNext: true });
const fonte = (t) => new Paragraph({ children: runs(t, { size: 17 }), spacing: { before: 40, after: 180 } });

const bd = { style: BorderStyle.SINGLE, size: 4, color: "8C8C8C" };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
function table(widths, rows, opts = {}) {
  const fs_ = opts.size || 18;
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((r, i) => new TableRow({
      tableHeader: i === 0, cantSplit: true,
      children: r.map((cell, j) => new TableCell({
        borders, width: { size: widths[j], type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER,
        shading: i === 0 ? { fill: "1F4E6B", type: ShadingType.CLEAR, color: "auto" }
          : (opts.firstColFill && j === 0 ? { fill: "EAF1F6", type: ShadingType.CLEAR, color: "auto" }
            : (i % 2 === 0 ? { fill: "F5F8FA", type: ShadingType.CLEAR, color: "auto" } : undefined)),
        margins: { top: 40, bottom: 40, left: 80, right: 80 },
        children: String(cell).split("\n").map((line) => new Paragraph({
          children: runs(line, i === 0 ? { bold: true, color: "FFFFFF", size: fs_ } : { size: fs_ }),
          spacing: { line: 240, after: 20 },
        })),
      })),
    })),
  });
}
// Caixa de destaque (uma célula)
function box(children, fill = "EEF4F8", color = "1F4E6B") {
  const b = { style: BorderStyle.SINGLE, size: 6, color };
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths: [W],
    rows: [new TableRow({ children: [new TableCell({
      borders: { top: b, bottom: b, left: b, right: b }, width: { size: W, type: WidthType.DXA },
      shading: { fill, type: ShadingType.CLEAR, color: "auto" },
      margins: { top: 120, bottom: 120, left: 180, right: 180 }, children,
    })] })],
  });
}
const BX = (text) => new Paragraph({ children: runs(text, { size: 21 }), alignment: AlignmentType.JUSTIFIED, spacing: { line: 264, after: 80 } });
const BXB = (text) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: runs(text, { size: 21 }), alignment: AlignmentType.JUSTIFIED, spacing: { line: 264, after: 50 } });
const gap = (after = 160) => new Paragraph({ children: [], spacing: { after } });

// ==================================================================== CAPA
const capa = [
  C("[[NOME DA INSTITUIÇÃO]]", { run: { bold: true } }),
  C("[[NOME DO PROGRAMA / CURSO]]", { run: { bold: true } }),
  C("Disciplina: Transformação Digital — Prof. Fernando Filgueiras", { after: 1500 }),
  C("[[NOME DO(A) AUTOR(A) 1]]", { after: 60 }),
  C("[[NOME DO(A) AUTOR(A) 2]]", { after: 1700 }),
  C("**NOTA TÉCNICA AVALIATIVA Nº 1/2026**", { run: { size: 28 }, after: 200 }),
  C("**QUEM CONTROLA O ALGORITMO DO CONTROLE?**", { run: { size: 26 }, after: 120 }),
  C("Governança, riscos e implicações para o controle da ferramenta Alice (Analisador de Licitações, Contratos e Editais), da Controladoria-Geral da União, após sua integração ao Compras.gov.br", { run: { size: 24 }, line: 320, after: 2600 }),
  C("Produto técnico-tecnológico (PTT) apresentado como trabalho final da disciplina", { run: { size: 21 }, after: 1500 }),
  C("[[CIDADE]]", { after: 0 }),
  C("Dezembro de 2026", { after: 0 }),
  new Paragraph({ children: [new PageBreak()] }),
];

// ==================================================================== IDENTIFICAÇÃO + SUMÁRIO EXECUTIVO
const ident = [
  table([2300, W - 2300], [
    ["Identificação", "Nota Técnica Avaliativa nº 1/2026"],
    ["Assunto", "Avaliação da governança, dos riscos e das implicações para o controle da Alice após a disponibilização de alertas aos agentes de contratação no Compras.gov.br (dez./2025)"],
    ["Iniciativa avaliada", "Alice — Analisador de Licitações, Contratos e Editais (sistema de inteligência artificial e auditoria contínua)"],
    ["Organização", "Controladoria-Geral da União (CGU), Secretaria Federal de Controle Interno (SFC), em cooperação com o Ministério da Gestão e da Inovação em Serviços Públicos (MGI)"],
    ["Referências normativas", "Lei nº 14.133/2021 (art. 169); Lei nº 13.709/2018 (LGPD); Decreto-Lei nº 4.657/1942 (LINDB); PL nº 2.338/2023 (texto aprovado pelo Senado Federal); Regulamento (UE) 2024/1689; Acórdão TCU nº 1.139/2022-Plenário"],
    ["Palavras-chave", "Inteligência artificial; auditoria contínua; governança algorítmica; contratações públicas; controle interno"],
  ], { size: 18, firstColFill: true }),
  gap(200),
  box([
    new Paragraph({ children: [new TextRun({ text: "SUMÁRIO EXECUTIVO", bold: true, size: 22, color: "1F4E6B" })], spacing: { after: 100 } }),
    BX("**Objeto.** A Alice analisa diariamente editais e processos de compras publicados em quatro fontes, aplica mais de 30 trilhas de auditoria, cruza dados com mais de 40 bases e emite alertas de risco. Em dezembro de 2025, parte desses alertas passou a ser exibida, sem necessidade de adesão, aos agentes de contratação de todos os órgãos que usam o Compras.gov.br. Uma ferramenta concebida para a auditoria (terceira linha) passou a influenciar diretamente atos da gestão (primeira linha)."),
    BX("**Questão avaliativa.** Os arranjos de governança, gestão de riscos e controle da Alice são proporcionais a esse novo alcance?"),
    BX("**Principais achados.**"),
    BXB("A ferramenta é madura, tem base legal expressa (art. 169 da Lei nº 14.133/2021) e resultados relevantes, além de declarar de forma transparente suas limitações."),
    BXB("Pelo PL nº 2.338/2023, a Alice **não se enquadra hoje como de alto risco**, mas está **na fronteira**: a exceção de “tecnologia intermediária que não influencie” a decisão se enfraquece quando o alerta passa a orientar diretamente o agente de contratação e a gerar tarefas de auditoria."),
    BXB("A governança foi desenhada para uso interno da auditoria. Não há evidência pública de métricas de desempenho dos alertas, de avaliação de impacto, de registro estruturado e obrigatório do tratamento dos alertas nem de instância formal de governança conjunta CGU–MGI."),
    BXB("Os resultados oficiais divulgados são inconsistentes entre si em 2024 e 2025, o que fragiliza a prestação de contas da própria ferramenta."),
    BXB("Para o controle, há três efeitos: o algoritmo passa a pautar a agenda de auditoria; o registro do alerta e de seu tratamento se torna evidência para responsabilização; e surge risco de autorrevisão quando a CGU audita contratações orientadas por seus próprios alertas."),
    BX("**Conclusão.** Iniciativa meritória, com governança **parcialmente proporcional** ao novo alcance. São propostas **10 recomendações** (seção 5) dirigidas à CGU, ao MGI, ao TCU e à AGU."),
  ]),
  new Paragraph({ children: [new PageBreak()] }),
];

// ==================================================================== 1 CONTEXTO
const contexto = [
  H1("1 CONTEXTO"),
  H2("1.1 A iniciativa"),
  NP("1.1.1.", "A Alice (Analisador de Licitações, Contratos e Editais) foi desenvolvida pela CGU em 2014. Em maio de 2016, uma parceria com o Tribunal de Contas da União (TCU) levou a ferramenta àquele tribunal, que passou a usá-la e aperfeiçoá-la (SOUTO; GOMES; RIVEROS, 2025). Atualmente é mantida pela Secretaria Federal de Controle Interno (SFC/CGU)."),
  NP("1.1.2.", "Segundo o manual oficial, a ferramenta opera em um ciclo diário e automático de quatro etapas (CGU, 2025a):"),
  B("**coleta** de publicações no Compras.gov.br, no Diário Oficial da União (dispensas e inexigibilidades), no Licitações Caixa e no Licitações-e;"),
  B("**análise**, com aplicação de mais de 30 trilhas de auditoria, cruzamento com mais de 40 bases (sanções, vínculos empregatícios, Receita Federal, entre outras), leitura automática de editais e termos de referência e uso de modelos de IA para classificar tipos de contratação e em parte das trilhas;"),
  B("**comunicação** por informe diário enviado por e-mail aos auditores;"),
  B("**uso** dos alertas em ações de auditoria. Nos órgãos que usam o sistema e-CGU, alertas críticos podem gerar tarefas de avaliação preventiva **automaticamente**, com base em valor e tipologia."),
  NP("1.1.3.", "Os achados são classificados como **indícios de irregularidade** (situações que ferem a lei) ou **riscos** (situações que exigem verificação). Eles cobrem as fases de planejamento, seleção do fornecedor e gestão contratual. São exemplos a exigência de certidão não prevista em lei, empresa vencedora com baixo capital social, quadro de empregados incompatível com o contrato e aditivos acima dos limites legais (CGU, 2025a)."),
  H2("1.2 O que mudou em dezembro de 2025"),
  NP("1.2.1.", "Em cooperação com o MGI, parte dos alertas passou a aparecer na área de trabalho do agente de contratação no Compras.gov.br. O acesso é automático para todos os órgãos usuários, sem adesão. No primeiro uso, o agente aceita um “termo de ciência e responsabilidade”. Cada alerta é numerado e traz a descrição do ponto identificado e sua fundamentação. O agente pode corrigir o edital ou o termo de referência, o que dispara nova análise, ou entender que não há necessidade de alteração. Nesse caso, segundo a CGU, “a justificativa pode ser registrada no processo”. Nesta fase, a análise cobre editais de pregões eletrônicos após a publicação (CGU, 2025b). O manual registra que esta é a primeira de um conjunto de entregas previstas no acordo de cooperação, que deve levar a Alice ao fluxo de planejamento e execução das contratações (CGU, 2025a)."),
  NP("1.2.2.", "A mudança é qualitativa. O acesso direto à ferramenta continua “restrito às unidades de auditoria interna e controle interno” (CGU, 2025a). Mas os seus resultados passam a chegar a quem decide a contratação, antes da disputa. A Alice deixa de ser apenas instrumento de seleção de auditorias e passa a ser **instrumento de orientação da gestão**."),
  H2("1.3 Escala e resultados divulgados"),
  NP("1.3.1.", "A Tabela 1 reúne os resultados divulgados pela CGU. As inconsistências entre fontes e dentro de uma mesma fonte são, em si, um achado desta nota (seção 3.5)."),
  caption("Tabela 1 — Resultados divulgados da Alice (2023–2025)"),
  table([1250, 3600, 4221], [
    ["Ano", "Indicador divulgado", "Fonte e observação"],
    ["2023", "Mais de 190 mil processos analisados. Cancelamentos ou suspensões de compras de mais de R$ 2,08 bilhões", "Página institucional da Alice (CGU, [2025?])"],
    ["2024", "Mais de 161 mil processos; 212 auditorias (R$ 30,57 bi); R$ 1,25 bi em benefícios", "Página institucional (CGU, [2025?])"],
    ["2024", "118.069 processos; 206 auditorias (R$ 25,57 bi); R$ 257,25 mi economizados", "Notícia de 30/12/2024 (CGU, 2024). Diverge da linha anterior"],
    ["2025", "“193.435 processos”, sendo 88.101 (31%) de órgãos fiscalizados pela CGU e 196.178 (69%) de outras unidades; 317 auditorias preventivas (mais de R$ 35 bi); benefícios de “R$ 2,98 milhões”", "Relatório de Gestão 2025, p. 69 (CGU, 2026). As parcelas somam 284.279 processos, e 31% corresponde a esse total, não a 193.435"],
    ["2025", "Integração ao Compras.gov.br contribuiu para “70 benefícios financeiros no valor total de R$ 2,98 bilhões”", "Mensagem do Ministro, p. 5 (CGU, 2026). Diverge da p. 69 em três ordens de grandeza"],
  ]),
  fonte("Fonte: elaboração própria a partir das fontes indicadas. Valores transcritos como publicados."),
  H2("1.4 Situação nas ondas da transformação digital"),
  NP("1.4.1.", "Adota-se o modelo evolutivo de Janowski (2015). Ele descreve quatro estágios do governo digital: **digitização**, **transformação**, **engajamento** e **contextualização**. Neste último, a tecnologia passa a ser orientada por objetivos de política pública e por contextos específicos. A trajetória da Alice percorre os quatro estágios (Quadro 1) [[confirmar se a disciplina adota outro modelo de “ondas”]]."),
  caption("Quadro 1 — Trajetória da Alice nas ondas da transformação digital"),
  table([1500, 3900, 3671], [
    ["Estágio (Janowski, 2015)", "Manifestação na Alice", "Período"],
    ["Digitização", "Leitura automatizada de editais publicados eletronicamente, em substituição à leitura manual", "2014–2015"],
    ["Transformação", "Auditoria contínua: seleção de auditorias orientada por trilhas e alertas diários", "2015 em diante"],
    ["Engajamento", "Compartilhamento com o TCU (2016), adesão de 126 entes federais, estaduais e municipais e integração ao e-CGU", "2016–2024"],
    ["Contextualização", "Alertas ao agente de contratação no Compras.gov.br, a serviço da política de integridade e do controle preventivo do art. 169 da Lei nº 14.133/2021", "dez./2025 em diante"],
  ]),
  fonte("Fonte: elaboração própria com base em Janowski (2015), CGU (2025a; 2025b) e Souto, Gomes e Riveros (2025)."),
  NP("1.4.2.", "Na linguagem da _Digital Era Governance_ (DUNLEAVY et al., 2006), a integração também expressa **reintegração**: controle e gestão, antes separados por desenho institucional, passam a compartilhar a mesma infraestrutura digital. É esse movimento que justifica reavaliar a governança da ferramenta."),
];

// ==================================================================== 2 ESCOPO E MÉTODO
const escopo = [
  H1("2 ESCOPO E MÉTODO"),
  NP("2.1.", "**Questão avaliativa.** Os arranjos de governança, gestão de riscos e controle da Alice são proporcionais ao alcance que a ferramenta passou a ter após a disponibilização de alertas aos agentes de contratação? A questão se desdobra em quatro subquestões:"),
  B("Q1: como a literatura sobre IA no setor público explica os efeitos da mudança?"),
  B("Q2: qual é a classificação de risco da Alice?"),
  B("Q3: os requisitos de governança aplicáveis estão atendidos?"),
  B("Q4: quais as implicações para o controle interno e externo?"),
  NP("2.2.", "**Escopo.** O objeto é a governança da ferramenta, no período de dezembro de 2025 a novembro de 2026. Ficam fora do escopo a eficácia técnica de cada trilha, o código-fonte e a versão própria utilizada pelo TCU."),
  NP("2.3.", "**Método.** Análise documental de fontes públicas: manual oficial, notícias e relatórios de gestão da CGU, normas, jurisprudência e literatura acadêmica. A análise usa os critérios do Quadro 2. Toda afirmação factual remete a fonte identificável. Na ausência de evidência pública, o requisito é registrado como “não verificável” e não presumido atendido."),
  caption("Quadro 2 — Critérios de avaliação"),
  table([2600, 6471], [
    ["Dimensão", "Critérios e fontes"],
    ["Diagnóstico (Q1)", "Burocracia de sistema (BOVENS; ZOURIDIS, 2002); ambiguidade e escolha em sistemas de IA (FILGUEIRAS, 2021); viés de automação e adesão seletiva (PARASURAMAN; MANZEY, 2010; ALON-BARKAT; BUSUIOC, 2023); accountability algorítmica (BUSUIOC, 2021; WIERINGA, 2020); efeitos do controle sobre a gestão (LOTTA; MONTEIRO, 2024)"],
    ["Classificação de risco (Q2)", "PL nº 2.338/2023, arts. 12 a 16 (texto aprovado pelo Senado); Regulamento (UE) 2024/1689, art. 6º e Anexo III, como parâmetro comparado"],
    ["Governança (Q3)", "PL nº 2.338/2023, arts. 18 e 23 a 28; LGPD, arts. 20 e 38; LINDB, arts. 20 e 22"],
    ["Controle (Q4)", "Lei nº 14.133/2021, art. 169 (linhas de defesa); LINDB, art. 28; Acórdão TCU nº 1.139/2022-Plenário"],
  ]),
  NP("2.4.", "**Limitações e declaração de interesse.** Não houve acesso a dados internos, como métricas de acurácia, custos e registros de uso. Um dos autores é servidor da CGU. Para preservar a independência da avaliação, utilizaram-se exclusivamente fontes públicas. Esta nota aprofunda avaliação preliminar de adequação tecnológica feita na disciplina: o foco sai da decisão de adoção (_ex ante_) e passa à governança da ferramenta em operação (_ex post_)."),
];

// ==================================================================== 3 ANÁLISE
const analise = [
  H1("3 ANÁLISE"),
  H2("3.1 Diagnóstico à luz da literatura (Q1)"),
  NP("3.1.1.", "**Da discricionariedade de balcão à discricionariedade de sistema.** Bovens e Zouridis (2002) mostram que, quando a decisão administrativa passa a ser mediada por sistemas, a discricionariedade migra do servidor da ponta para quem desenha o sistema. Na Alice, decidir quais situações merecem alerta, com qual redação e com qual limiar é escolha feita por quem formula as trilhas. Essa escolha agora alcança, simultaneamente, todos os agentes de contratação usuários do Compras.gov.br."),
  NP("3.1.2.", "**A ambiguidade não desaparece, desloca-se.** Filgueiras (2021) sustenta que sistemas de IA na administração pública não eliminam ambiguidades e incertezas. Eles as reproduzem tanto nos resultados dos algoritmos quanto nas decisões dos gestores sobre seu desenho, o que exige governança específica. O manual da Alice reconhece isso ao afirmar que os alertas são “sinais, não provas” e que “a ausência de alertas não garante ausência de problemas” (CGU, 2025a). O ponto crítico é que essa ressalva estava dirigida a auditores, mas o destinatário agora inclui gestores, com outra formação, outros incentivos e outra exposição a responsabilização."),
  NP("3.1.3.", "**Viés de automação e adesão seletiva.** A literatura identifica duas falhas na interação humano–algoritmo:"),
  B("aceitar a recomendação sem escrutínio, o chamado viés de automação (PARASURAMAN; MANZEY, 2010);"),
  B("aderir seletivamente aos conselhos algorítmicos que confirmam crenças prévias (ALON-BARKAT; BUSUIOC, 2023)."),
  P("Na primeira linha, isso pode gerar dois comportamentos opostos e igualmente indesejáveis: alterar editais para “zerar alertas” sem juízo técnico (padronização defensiva) ou descartar alertas por rotina. Há ainda um terceiro efeito: tomar a ausência de alertas como atestado de regularidade.", { indent: { left: 709 } }),
  NP("3.1.4.", "**Accountability algorítmica.** Busuioc (2021) e Wieringa (2020) destacam que a responsabilização por algoritmos exige identificar quem responde, perante quem e por qual dimensão do sistema (dados, modelo, uso). Na Alice, a cadeia envolve pelo menos três atores: a CGU (desenvolvedora e formuladora das trilhas), o MGI (operador da plataforma onde o alerta é exibido) e o agente de contratação (decisor). Não foi localizado instrumento público que distribua essas responsabilidades."),
  NP("3.1.5.", "**Controle e efeito inibidor.** A pesquisa sobre o “apagão das canetas” mostra que a percepção de risco de responsabilização leva servidores a evitar decisões e a adotar comportamento defensivo (LOTTA; MONTEIRO, 2024). Um alerta emitido pelo órgão de controle dentro do sistema de trabalho do gestor é especialmente sujeito a esse efeito. Por isso, o tratamento do alerta precisa de regras claras e de segurança jurídica."),
  NP("3.1.6.", "**Lacuna na literatura sobre a Alice.** Os estudos existentes avaliam a ferramenta como apoio à auditoria:"),
  B("Menezes e Resende (2022) estimaram que, entre 2017 e 2020, a solução contribuiu para evitar gastos indevidos de R$ 291,4 milhões no TCU, com “baixa incidência de responsabilizações” de agentes públicos;"),
  B("Souto, Gomes e Riveros (2025) e Oliveira, Rocha e Rezende (2022) relatam ganhos de eficiência e o surgimento de uma auditoria preventiva e contínua;"),
  B("Garbaccio e Costa (2025) discutem o uso de IA no controle prévio das contratações."),
  P("Não se localizou estudo sobre o uso da Alice **pela primeira linha**, que é a contribuição desta nota.", { indent: { left: 709 } }),

  H2("3.2 Benefícios"),
  NP("3.2.1.", "A mudança de dezembro de 2025 amplia benefícios já documentados:"),
  B("**Tempestividade:** o ajuste ocorre antes da disputa, quando corrigir é mais barato, sem depender de um auditor para cada contratação."),
  B("**Escala:** acesso automático para todos os órgãos usuários do Compras.gov.br e integração da base da Caixa, com ampliação prevista para estados e municípios (CGU, 2026)."),
  B("**Capacitação implícita:** cada alerta traz fundamentação normativa e funciona como orientação técnica no momento da decisão."),
  B("**Priorização:** os “cifrões” e a integração com o e-CGU concentram o esforço de auditoria nas contratações mais relevantes (CGU, 2025a)."),
  B("**Rastreabilidade:** o Compras.gov.br mantém o histórico de alterações dos documentos, o que cria uma trilha de evidências antes inexistente (CGU, 2025b)."),

  H2("3.3 Riscos e classificação de risco (Q2)"),
  NP("3.3.1.", "**Classificação segundo o PL nº 2.338/2023.** O projeto foi aprovado pelo Senado em dezembro de 2024 e aguarda deliberação na Câmara dos Deputados. Não é lei, mas é o parâmetro normativo nacional em tramitação. A análise seguiu quatro passos:"),
  B("**Aplicabilidade.** A Alice não se enquadra nas exclusões do art. 1º, § 1º (uso particular, defesa nacional, pesquisa, infraestrutura). O projeto se aplica."),
  B("**Risco excessivo (art. 13).** A vedação mais próxima é a do inciso I, alínea c: sistemas para “avaliar os traços de personalidade, as características ou o comportamento passado [...] de pessoas singulares ou grupos, para avaliação de risco de cometimento de crimes, de infrações ou de reincidência”. Ela não se aplica, porque a Alice avalia contratações e pessoas jurídicas. Mas fixa um limite: uma trilha que pontuasse pessoas naturais (sócios ou servidores) pelo comportamento passado para estimar o risco de infração se aproximaria de uso vedado."),
  B("**Rol de alto risco (art. 14).** A hipótese mais próxima é o inciso X: “investigação por autoridades administrativas [...] para prever a ocorrência ou a recorrência de uma infração real ou potencial com base na definição de perfis de pessoas singulares”. A Alice prevê irregularidades potenciais em contexto de controle, mas seus perfis recaem sobre editais e pessoas jurídicas, não sobre pessoas naturais. Parte dos cruzamentos usa dados de pessoas naturais (sócios, vínculos empregatícios, servidores), o que a aproxima da hipótese (CGU, 2025a; MENEZES; RESENDE, 2022)."),
  B("**Exceção (art. 14, parágrafo único).** Não é alto risco o sistema usado “como tecnologia intermediária que não influencie ou determine resultado ou decisão”. Até 2025 a exceção era defensável, porque o alerta apenas informava o auditor. Após a integração, o alerta é **projetado para influenciar** a decisão do agente sobre o conteúdo do edital, e no e-CGU **determina** a criação de tarefas de auditoria. A exceção se enfraquece."),
  NP("3.3.2.", "Pelos critérios do art. 15, que orientam a inclusão de novas hipóteses, pesam a favor de maior rigor a escala nacional (inciso VIII) e o grau de transparência e auditabilidade (inciso VI). Pesa em sentido contrário a alta reversibilidade dos efeitos (inciso IV): o edital pode ser corrigido, e o alerta não suspende o certame."),
  NP("3.3.3.", "**Parâmetro comparado.** No AI Act europeu, a Alice também não figura no Anexo III. As derrogações do art. 6º, n. 3, para sistemas que realizam “tarefa preparatória” ou detectam padrões sem substituir a avaliação humana lhe seriam aplicáveis. A ressalva é a mesma: o perfilamento de pessoas naturais afasta a derrogação."),
  NP("3.3.4.", "**Enquadramento proposto: risco limítrofe.** A Alice não é de alto risco no estado atual, desde que (i) não produza perfis de pessoas naturais para fins sancionadores, limite reforçado pelo art. 13, I, c, e (ii) a decisão humana permaneça efetiva e motivada. Recomenda-se a adoção **voluntária e proporcional** de salvaguardas de alto risco:"),
  B("avaliação preliminar publicada, que o art. 12 trata como boa prática;"),
  B("registro de uso (art. 23, I);"),
  B("explicação (art. 23, II), já parcialmente atendida pela fundamentação de cada alerta."),
  P("A classificação deve ser revista a cada nova fase da integração.", { indent: { left: 709 } }),
  NP("3.3.5.", "**Matriz de riscos.** A Tabela 2 consolida os riscos. A probabilidade (P) e o impacto (I) são avaliações qualitativas dos autores: A (alto), M (médio) e B (baixo)."),
  caption("Tabela 2 — Matriz de riscos da Alice após a integração"),
  table([2050, 3500, 540, 540, 2441], [
    ["Risco", "Causa e efeito", "P", "I", "Controle existente (evidência)"],
    ["Viés de automação na 1ª linha", "Agente altera o edital só para eliminar o alerta. Gera padronização defensiva e perda de juízo técnico", "M", "M", "Termo de ciência; manual declara que alertas são sinais, não provas"],
    ["Falsa segurança", "Ausência de alerta tomada como atestado de regularidade", "A", "A", "Ressalva no manual, dirigida a auditores"],
    ["Falso positivo", "Alerta indevido gera retrabalho, atraso e efeito inibidor", "M", "M", "Alerta não suspende o certame; edição imediata"],
    ["Falso negativo", "Riscos fora das trilhas, anexos digitalizados e documentos sem padrão não são captados", "A", "A", "Limitação declarada; não há evidência de amostragem de não alertados"],
    ["Dados pessoais", "Cruzamentos com sócios, vínculos e servidores sem avaliação de impacto pública", "M", "A", "Não verificável"],
    ["Agenda algorítmica do controle", "Tarefas criadas automaticamente no e-CGU fazem o critério da trilha definir o que é auditado", "M", "M", "Critérios objetivos (valor e tipologia), não publicados"],
    ["Opacidade das trilhas", "Gestor e TCU sem acesso à lógica e às versões das trilhas", "M", "M", "Exemplos de tipologias no manual; não há catálogo público"],
    ["Informação de resultados", "Números oficiais inconsistentes (Tabela 1)", "A", "M", "Não há metodologia publicada"],
  ], { size: 17 }),
  fonte("Fonte: elaboração própria. P = probabilidade; I = impacto; A = alto, M = médio, B = baixo."),

  H2("3.4 Requisitos de governança (Q3)"),
  NP("3.4.1.", "O Quadro 3 confronta os requisitos de governança aplicáveis, adotados aqui como referência mesmo sem caráter obrigatório, com a evidência pública disponível."),
  caption("Quadro 3 — Requisitos de governança e situação observada"),
  table([2500, 2000, 1250, 3321], [
    ["Requisito", "Fundamento", "Situação", "Evidência / lacuna"],
    ["Papéis e responsabilidades entre CGU, MGI e usuários", "PL 2.338, art. 17; DEG", "Parcial", "Acordo de cooperação citado no manual; não há instância de governança pública"],
    ["Documentação e ciclo de vida das trilhas", "PL 2.338, art. 18, I, a", "Parcial", "Mais de 30 trilhas e exemplos no manual; não há catálogo nem versionamento público"],
    ["Avaliação de acurácia e robustez", "PL 2.338, art. 18, I, b", "Lacuna", "Não há indicadores públicos de confirmação ou descarte por trilha"],
    ["Explicação ao afetado", "PL 2.338, art. 23, II; LGPD, art. 20", "Atende", "Cada alerta traz descrição e fundamentação (CGU, 2025b)"],
    ["Registro de uso e de tratamento", "PL 2.338, art. 23, I; LINDB, art. 20", "Parcial", "Histórico de alterações dos documentos; justificativa facultativa (“pode ser registrada”)"],
    ["Avaliação de impacto e proteção de dados", "PL 2.338, arts. 25 a 28; LGPD, art. 38", "Não verificável", "Não localizada publicação"],
    ["Transparência ativa", "PL 2.338, art. 24", "Parcial", "Manual, página institucional e perguntas frequentes publicados"],
    ["Mensuração de resultados", "Accountability (BUSUIOC, 2021)", "Lacuna", "Inconsistências em 2024 e 2025 (Tabela 1)"],
  ], { size: 17 }),
  fonte("Fonte: elaboração própria."),

  H2("3.5 Implicações para o controle interno e externo (Q4)"),
  NP("3.5.1.", "**Reconfiguração das linhas de defesa.** O art. 169 da Lei nº 14.133/2021 situa os agentes de contratação na primeira linha. Situa o órgão central de controle interno e o tribunal de contas na terceira. Com a integração, a terceira linha passa a fornecer à primeira um insumo cotidiano de decisão. É coerente com o mandato de controle preventivo “inclusive mediante adoção de recursos de tecnologia da informação” (caput do art. 169). Mas traz um risco de **autorrevisão**: a CGU poderá auditar contratações cujo conteúdo foi moldado por seus próprios alertas, ou por sua ausência. O risco exige critérios explícitos de independência na seleção e na condução dessas auditorias."),
  NP("3.5.2.", "**Agenda algorítmica do controle interno.** A criação automática de tarefas no e-CGU desloca para a trilha parte da decisão sobre o que auditar. Isso é eficiente, mas os critérios de priorização (valor e tipologia) passam a ser decisões de planejamento de auditoria. Precisam ser documentados, aprovados e revistos como tais."),
  NP("3.5.3.", "**O alerta como evidência.** O registro do alerta, do seu tratamento e do histórico de alterações tende a ser usado em processos de responsabilização. Pela LINDB, o agente responde pessoalmente apenas em caso de dolo ou erro grosseiro (art. 28), e devem ser considerados os obstáculos e as dificuldades reais do gestor (art. 22). Sem orientação, dois riscos surgem: o gestor que afasta um alerta de forma motivada pode ser tratado como negligente, e o que o acata sem juízo crítico pode ser tratado como diligente. Ambos os desfechos estimulam o comportamento defensivo descrito no item 3.1.5."),
  NP("3.5.4.", "**Como o controle externo pode auditar a Alice.** O TCU não precisa examinar o código. Pode auditar o processo e os resultados, a partir de seis evidências:"),
  B("documentação e versões das trilhas;"),
  B("registros de execução (processos coletados e alertas emitidos por trilha);"),
  B("teste de completude (publicações existentes comparadas às coletadas);"),
  B("registros de tratamento dos alertas;"),
  B("reexecução de trilhas e exame de amostra de processos não alertados, para estimar falsos negativos;"),
  B("metodologia de cálculo de benefícios."),
  P("O Acórdão nº 1.139/2022-Plenário, que levantou o uso de IA na Administração Pública Federal, já sinalizou a necessidade de parâmetros para avaliar soluções de IA (BRASIL, 2022). O uso pelo próprio TCU de versão derivada da ferramenta recomenda cautela quanto à independência nessa avaliação.", { indent: { left: 709 } }),
  NP("3.5.5.", "**A prestação de contas do controle.** As divergências da Tabela 1 mostram que a ferramenta que exige rigor da gestão ainda não aplica o mesmo rigor à mensuração dos próprios resultados. É o caso dos números de 2024 em duas fontes e, em 2025, dos R$ 2,98 milhões contra R$ 2,98 bilhões e de parcelas que não somam o total. Para o controle, a credibilidade do instrumento depende de metodologia de mensuração pública e verificável."),
];

// ==================================================================== 4 CONCLUSÃO
const conclusao = [
  H1("4 CONCLUSÃO"),
  NP("4.1.", "A Alice é uma iniciativa madura e bem fundamentada de IA aplicada ao controle. Ela percorreu as quatro ondas da transformação digital e chegou, em dezembro de 2025, à fase de contextualização, como instrumento da política de integridade nas contratações. A resposta à questão avaliativa é que a governança é **parcialmente proporcional** ao novo alcance:"),
  B("**atende** quanto à explicação dos alertas, à preservação da decisão humana e à transparência sobre limitações;"),
  B("**não atende plenamente** quanto ao registro estruturado do tratamento, às métricas de desempenho, à avaliação de impacto, à distribuição formal de responsabilidades e à consistência dos resultados divulgados."),
  NP("4.2.", "Quanto ao risco, a ferramenta é **limítrofe**: fora do rol de alto risco do PL nº 2.338/2023, mas com a exceção de “tecnologia intermediária” enfraquecida pela influência direta sobre a gestão e sobre a agenda de auditoria. O caminho recomendado é a adoção voluntária e proporcional de salvaguardas, antes que a regulação as torne obrigatórias."),
  NP("4.3.", "As recomendações são replicáveis para os entes subnacionais e tribunais de contas que adotam a Alice ou ferramentas semelhantes. Elas também abrem desdobramentos de pesquisa: avaliação empírica do comportamento dos agentes diante dos alertas e extensão do controle preventivo algorítmico a objetos de maior complexidade, como os anteprojetos de obras em contratação integrada."),
];

// ==================================================================== 5 RECOMENDAÇÕES
const recs = [
  ["CGU e MGI", "Tornar **obrigatório e estruturado** o registro do tratamento de cada alerta no Compras.gov.br (acatado, parcialmente acatado ou afastado, com motivação sucinta), substituindo a justificativa facultativa.", "LINDB, art. 20; PL 2.338, art. 23, I", "Percentual de alertas com tratamento registrado"],
  ["CGU", "Publicar **indicadores anuais por trilha**: alertas emitidos, taxa de tratamento, taxa de confirmação ou correção e tempo de resposta. Usar os dados para recalibrar ou desativar trilhas de baixa precisão.", "PL 2.338, art. 18, I, b", "Painel publicado; trilhas revistas por ano"],
  ["CGU", "Elaborar e publicar **avaliação preliminar de risco** e **avaliação de impacto algorítmico**, em conjunto com o relatório de impacto à proteção de dados, revistas a cada nova fase da integração.", "PL 2.338, arts. 12, 25 a 28; LGPD, art. 38", "Documentos publicados e atualizados"],
  ["CGU", "Instituir **ciclo de vida das trilhas** (proposição, validação, versionamento, revisão periódica e desativação) e publicar **catálogo** das tipologias por categoria, com a lógica detalhada acessível aos órgãos de controle.", "PL 2.338, art. 18, I, a; art. 24", "Catálogo publicado; trilhas com versão e data"],
  ["CGU e MGI", "Formalizar **instância de governança conjunta** do acordo de cooperação, com matriz de responsabilidades (desenvolvimento, operação, suporte, incidentes e mudanças) e plano das próximas fases.", "Accountability algorítmica; DEG", "Ato de instituição; atas periódicas"],
  ["CGU", "Adotar **metodologia única e pública de mensuração de resultados** e corrigir as inconsistências dos números de 2024 e 2025.", "Accountability; transparência", "Nota metodológica publicada; séries revisadas"],
  ["CGU", "Realizar **avaliação anual de falsos negativos** por amostra de contratações não alertadas, com testes adversariais das trilhas.", "Manual, item 5.2; PL 2.338, art. 18", "Relatório anual de avaliação"],
  ["CGU e AGU", "Editar **orientação sobre os efeitos jurídicos do alerta**: o alerta não vincula, o afastamento motivado não caracteriza, por si, erro grosseiro, e a ausência de alerta não atesta regularidade.", "LINDB, arts. 22 e 28", "Orientação publicada"],
  ["CGU", "Estabelecer **salvaguardas de independência** para auditorias de contratações orientadas por alertas da Alice e documentar os critérios de geração automática de tarefas no e-CGU como critérios de planejamento de auditoria.", "Lei 14.133, art. 169; independência da auditoria", "Critérios aprovados e publicados"],
  ["TCU", "Considerar a Alice em ação de controle sobre **governança de IA no setor público**, com foco em processo, evidências e resultados (item 3.5.4), observadas as cautelas de independência decorrentes do uso de versão própria da ferramenta.", "Acórdão 1.139/2022-Plenário", "Inclusão em plano de fiscalização"],
];
const recomendacoes = [
  H1("5 RECOMENDAÇÕES"),
  P("As recomendações a seguir decorrem dos achados das seções 3 e 4. Cada uma indica destinatário, fundamento e indicador de cumprimento."),
  ...recs.map((r, i) => new Paragraph({
    children: [new TextRun({ text: `R${i + 1}. `, bold: true, color: "1F4E6B" }), new TextRun({ text: `[${r[0]}] `, bold: true }), ...runs(r[1]),
      new TextRun({ text: " Fundamento: ", italics: true, size: 20 }), new TextRun({ text: r[2] + ".", size: 20 }),
      new TextRun({ text: " Indicador: ", italics: true, size: 20 }), new TextRun({ text: r[3] + ".", size: 20 })],
    alignment: AlignmentType.JUSTIFIED, spacing: { line: LINE, after: 100 }, indent: { left: 567, hanging: 567 },
  })),
  P("[[CIDADE]], [[data]] de dezembro de 2026. [[Autor(a) 1]] e [[Autor(a) 2]].", { align: AlignmentType.RIGHT, before: 60, after: 0 }),
];

// ==================================================================== REFERÊNCIAS
const referencias = [
  new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun("REFERÊNCIAS")] }),
  REF("ALON-BARKAT, S.; BUSUIOC, M. Human–AI interactions in public sector decision making: “automation bias” and “selective adherence” to algorithmic advice. **Journal of Public Administration Research and Theory**, v. 33, n. 1, p. 153-169, 2023."),
  REF("BOVENS, M.; ZOURIDIS, S. From street-level to system-level bureaucracies: how information and communication technology is transforming administrative discretion and constitutional control. **Public Administration Review**, v. 62, n. 2, p. 174-184, 2002."),
  REF("BRASIL. Decreto-Lei nº 4.657, de 4 de setembro de 1942. Lei de Introdução às Normas do Direito Brasileiro. Redação dada pela Lei nº 13.655, de 25 de abril de 2018."),
  REF("BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). **Diário Oficial da União**, Brasília, 15 ago. 2018."),
  REF("BRASIL. Lei nº 14.133, de 1º de abril de 2021. Lei de Licitações e Contratos Administrativos. **Diário Oficial da União**, Brasília, 1º abr. 2021."),
  REF("BRASIL. Senado Federal. **Projeto de Lei nº 2.338, de 2023**. Dispõe sobre o desenvolvimento, o fomento e o uso ético e responsável da inteligência artificial com base na centralidade da pessoa humana. Texto aprovado pelo Senado Federal e remetido à Câmara dos Deputados. Disponível em: https://www.camara.leg.br/proposicoesWeb/prop_mostrarintegra?codteor=2868197. Acesso em: 3 dez. 2026."),
  REF("BRASIL. Tribunal de Contas da União. **Acórdão nº 1.139/2022 – Plenário**. Levantamento sobre a utilização de inteligência artificial na Administração Pública Federal. TC 006.662/2021-8. Relator: Min. Aroldo Cedraz. Brasília, 25 maio 2022."),
  REF("BUSUIOC, M. Accountable artificial intelligence: holding algorithms to account. **Public Administration Review**, v. 81, n. 5, p. 825-836, 2021."),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). **Alice**. Brasília: CGU, [2025?]. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/alice. Acesso em: 3 dez. 2026."),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). **Órgãos federais economizaram, em 2024, 257 milhões de reais com apoio do Robô ALICE, da Controladoria-Geral da União**. Brasília: CGU, 30 dez. 2024. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/noticias/2024/12/orgaos-federais-economizaram-em-2024-257-milhoes-de-reais-com-apoio-do-robo-alice-da-controladoria-geral-da-uniao. Acesso em: 3 dez. 2026."),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). Secretaria Federal de Controle Interno. **Manual prático: solução Alice**. Versão 1.0. Brasília: CGU, dez. 2025a. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/auditoria-e-fiscalizacao/alice/arquivos/sfc-manual-pratico-alice.pdf. Acesso em: 3 dez. 2026."),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). **Alice integrada ao Compras.gov.br: entenda como funcionam os avisos e o que muda para quem contrata**. Brasília: CGU, 16 dez. 2025b. Disponível em: https://www.gov.br/cgu/pt-br/assuntos/noticias/2025/12/alice-integrada-ao-compras-gov-br-entenda-como-funcionam-os-avisos-e-o-que-muda-para-quem-contrata. Acesso em: 3 dez. 2026."),
  REF("CONTROLADORIA-GERAL DA UNIÃO (CGU). **Relatório de gestão 2025**. Brasília: CGU, 2026. Disponível em: https://www.gov.br/cgu/pt-br/acesso-a-informacao/auditorias/relatorio-de-gestao-2025.pdf. Acesso em: 3 dez. 2026."),
  REF("DUNLEAVY, P. et al. New public management is dead: long live digital-era governance. **Journal of Public Administration Research and Theory**, v. 16, n. 3, p. 467-494, 2006."),
  REF("FILGUEIRAS, F. New Pythias of public administration: ambiguity and choice in AI systems as challenges for governance. **AI & Society**, 2021. DOI: 10.1007/s00146-021-01201-4. [[conferir volume e páginas]]"),
  REF("GARBACCIO, G. L.; COSTA, P. J. N. A influência da inteligência artificial no controle prévio das contratações públicas no Brasil e em Portugal. **Revista Jurídica da Presidência**, Brasília, v. 27, n. 141, jan./abr. 2025. DOI: 10.20499/2236-3645.RJP2025v27e141-3073."),
  REF("JANOWSKI, T. Digital government evolution: from transformation to contextualization. **Government Information Quarterly**, v. 32, n. 3, p. 221-236, 2015."),
  REF("LOTTA, G.; MONTEIRO, V. (coord.). **O fenômeno do apagão das canetas**: efeitos da dinâmica do controle para servidores e para políticas públicas de áreas-fim. São Paulo: Fundação Tide Setubal, 2024."),
  REF("MENEZES, A. P. V. C.; RESENDE, C. C. Inteligência artificial para identificação de indícios de fraude e corrupção em compras públicas no TCU. **RBGP**, v. 1, n. 1, 2022. [[completar o nome do periódico]]"),
  REF("OLIVEIRA, T. C.; ROCHA, A. L. M.; REZENDE, M. S. Relato técnico – Alice: desafios, resultados e perspectivas da ferramenta de auditoria contínua de compras públicas governamentais com uso de inteligência artificial. **Revista da CGU**, Brasília, v. 14, n. 26, jul./dez. 2022."),
  REF("PARASURAMAN, R.; MANZEY, D. H. Complacency and bias in human use of automation: an attentional integration. **Human Factors**, v. 52, n. 3, p. 381-410, 2010."),
  REF("SOUTO, A. L.; GOMES, V. C.; RIVEROS, J. L. T. Inteligência artificial em auditoria de licitações: o caso Alice na CGU e no TCU. **Revista Síntese**, v. 2, n. 1, 2025. DOI: 10.70690/f9axse22. [[conferir nome completo do periódico]]"),
  REF("UNIÃO EUROPEIA. Regulamento (UE) 2024/1689 do Parlamento Europeu e do Conselho, de 13 de junho de 2024 (Regulamento da Inteligência Artificial). **Jornal Oficial da União Europeia**, L, 12 jul. 2024."),
  REF("WIERINGA, M. What to account for when accounting for algorithms: a systematic literature review on algorithmic accountability. In: CONFERENCE ON FAIRNESS, ACCOUNTABILITY, AND TRANSPARENCY, 2020, Barcelona. **Proceedings** [...]. New York: ACM, 2020. p. 1-18."),
];

const doc = new Document({
  creator: "Autores da nota técnica",
  title: "Nota Técnica Avaliativa nº 1/2026 — Governança da Alice",
  styles: {
    default: { document: { run: { font: FONT, size: SZ } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 25, bold: true, color: "1F4E6B" },
        paragraph: { spacing: { before: 280, after: 140 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 23, bold: true, color: "2E6E8E" },
        paragraph: { spacing: { before: 200, after: 100 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [{ reference: "bullets", levels: [
    { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1069, hanging: 284 } } } },
    { level: 1, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1440, hanging: 284 } } } },
  ] }] },
  sections: [{
    properties: { titlePage: true, page: { size: { width: 11906, height: 16838 }, margin: { top: 1701, left: 1701, bottom: 1134, right: 1134 } } },
    headers: {
      default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Nota Técnica Avaliativa nº 1/2026 — Governança da Alice (CGU)", size: 16, color: "777777" })] })] }),
      first: new Header({ children: [new Paragraph({ children: [] })] }),
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18 })] })] }),
      first: new Footer({ children: [new Paragraph({ children: [] })] }),
    },
    children: [...capa, ...ident, ...contexto, ...escopo, ...analise, ...conclusao, ...recomendacoes, ...referencias],
  }],
});

Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(OUT, buf); console.log("gerado:", OUT); });
