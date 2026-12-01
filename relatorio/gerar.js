const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, Header, PageNumber,
  TabStopType, PageBreak, HeadingLevel } = require('docx');

const FONT = 'Times New Roman';
const LINE15 = 360;
const r = (text, o = {}) => new TextRun({ text, font: FONT, size: 24, ...o });

// parágrafo de texto: justificado, recuo 1,25 cm, entrelinha 1,5
const p = (text) => new Paragraph({
  alignment: AlignmentType.JUSTIFIED,
  indent: { firstLine: 709 },
  spacing: { line: LINE15, before: 0, after: 0 },
  children: Array.isArray(text) ? text : [r(text)],
});
const center = (text, o = {}, pp = {}) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { line: LINE15, before: 0, after: 0, ...(pp.spacing||{}) },
  children: [r(text, o)], ...(pp.extra||{})
});
const blank = (n = 1) => Array.from({ length: n }, () => new Paragraph({ spacing: { line: LINE15 }, children: [r('')] }));

const h1 = (text, opts = {}) => new Paragraph({
  heading: HeadingLevel.HEADING_1, pageBreakBefore: opts.pb !== false,
  alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
  spacing: { line: LINE15, before: 0, after: 360 },
  children: [r(text, { bold: true })],
});
const h2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2, keepNext: true,
  spacing: { line: LINE15, before: 360, after: 240 },
  children: [r(text, { bold: true })],
});

const INST = '[NOME DA INSTITUIÇÃO DE ENSINO]';
const AUTOR = '[NOME COMPLETO DO(A) ESTUDANTE]';
const CIDADE = '[CIDADE]';
const ANO = '2026';
const TITULO = 'RELATÓRIO DE ACOMPANHAMENTO CLÍNICO';

// ---------- CAPA ----------
const capa = [
  center(INST.toUpperCase(), { bold: true }),
  center('CURSO DE ODONTOLOGIA', { bold: true }),
  ...blank(4),
  center(AUTOR.toUpperCase(), { bold: true }),
  ...blank(7),
  center(TITULO, { bold: true }),
  ...blank(11),
  center(CIDADE.toUpperCase(), { bold: true }),
  center(ANO, { bold: true }),
];

// ---------- FOLHA DE ROSTO ----------
const natureza = (t) => new Paragraph({
  alignment: AlignmentType.LEFT, indent: { left: 4535 },
  spacing: { line: 240, before: 0, after: 0 }, children: [r(t, { size: 22 })],
});
const rosto = [
  center(AUTOR.toUpperCase(), { bold: true }),
  ...blank(9),
  center(TITULO, { bold: true }),
  ...blank(3),
  natureza('Relatório apresentado à disciplina de Acompanhamento Clínico I, do Curso de Odontologia da ' + INST + ', como requisito parcial para aprovação na disciplina.'),
  new Paragraph({ spacing: { line: 240 }, children: [r('')] }),
  natureza('Orientador(a): Prof.(ª) [NOME DO(A) PROFESSOR(A)]'),
  ...blank(8),
  center(CIDADE.toUpperCase(), { bold: true }),
  center(ANO, { bold: true }),
];

// ---------- ATENDIMENTOS ----------
const sessoes = [
  { t: '02 de setembro de 2026 – Box 85: profilaxia', paras: [
    'No primeiro dia de acompanhamento, estive no Box 85 junto ao estudante Augusto Kist, que realizou um atendimento de profilaxia profissional. Antes do início do procedimento, colaborei na organização do box, buscando a pasta profilática, o algodão e a gaze que seriam utilizados.',
    'A profilaxia é o procedimento destinado à limpeza dos dentes, com remoção da placa bacteriana (biofilme) e polimento das superfícies dentárias. É empregada nas consultas de manutenção, a conhecida “limpeza”, geralmente realizada a cada seis meses. Para a aplicação da pasta, utiliza-se o contra-ângulo acoplado à taça de borracha ou à escova de Robinson, instrumentos que foram empregados pelo estudante durante o atendimento.',
    'Quanto à relação com o paciente, o estudante conversou com ele ao buscá-lo na sala de espera e, ao longo do procedimento, perguntava se estava tudo bem, demonstrando preocupação com o seu conforto. Entretanto, observei que se tratava de um estudante de perfil mais reservado e fechado: a comunicação limitou-se, em grande parte, ao necessário para a condução do procedimento, com poucas explicações ao paciente sobre o que estava sendo feito e pouca interação comigo durante o acompanhamento. Ainda assim, o atendimento transcorreu de forma tranquila e tecnicamente organizada.',
  ]},
  { t: '09 de setembro de 2026 – Box 9: início do tratamento periodontal', paras: [
    'A partir deste dia, passei a acompanhar a estudante Alicie, aluna da Clínica II, no Box 9. O paciente encontrava-se em tratamento periodontal, e nesta sessão a estudante iniciou a raspagem, procedimento que visa remover o biofilme e o cálculo dentário aderidos às superfícies dos dentes, etapa essencial para o controle da inflamação gengival (LANG; LINDHE, 2018).',
    'Desde o primeiro contato, foi possível perceber uma diferença marcante em relação ao acompanhamento anterior. A estudante apresentou ótimo atendimento e excelente comunicação com o paciente: explicava as etapas do procedimento, mostrava-se atenta às suas reações e mantinha um diálogo acolhedor, o que contribuía para deixá-lo mais seguro e à vontade. Também foi receptiva à minha presença, conversando comigo e esclarecendo dúvidas ao longo do atendimento.',
  ]},
  { t: '16 de setembro de 2026 – Box 9: continuidade da raspagem', paras: [
    'Nesta sessão, a estudante Alicie deu continuidade à raspagem iniciada na semana anterior, seguindo o planejamento do tratamento periodontal do paciente.',
    'Manteve a mesma postura comunicativa observada anteriormente, retomando com o paciente o que havia sido feito na consulta anterior e explicando o que seria realizado naquele dia. Durante o procedimento, verificava frequentemente se o paciente sentia algum desconforto, permitindo pausas quando necessário, o que reforçou a relação de confiança entre ambos.',
  ]},
  { t: '23 de setembro de 2026 – Box 9: finalização da raspagem', paras: [
    'Nesta data, a estudante realizou a finalização da raspagem do paciente. O paciente compareceu acompanhado da filha, e a estudante foi muito atenciosa e querida com ambos, chegando a entregar dois pirulitos à criança, gesto que tornou o ambiente mais leve e descontraído.',
    'Esse cuidado demonstrou que a estudante compreende o atendimento odontológico de forma humanizada, considerando não apenas o paciente, mas também quem o acompanha. A atitude contribuiu para que o paciente se sentisse acolhido e para que a consulta transcorresse com tranquilidade.',
  ]},
  { t: '30 de setembro de 2026 – Box 9: restauração', paras: [
    'Neste dia, o atendimento foi voltado à realização de uma restauração. O paciente apresentava queixa estética, e a estudante dedicou tempo para ouvir essa queixa, compreender as expectativas dele e explicar como o procedimento restaurador poderia atendê-las.',
    'Observei que essa escuta atenta foi fundamental para o sucesso do atendimento, pois o paciente participou das decisões e demonstrou satisfação com o cuidado recebido. Mais uma vez, a estudante manteve uma comunicação clara e acessível, evitando termos excessivamente técnicos ao se dirigir ao paciente.',
  ]},
  { t: '07 de outubro de 2026 – Box 10: exames periodontais', paras: [
    'No Box 10, a estudante Alicie realizou exames de acompanhamento do paciente, e solicitou que eu a ajudasse a anotar os registros do índice de placa e do índice de sangramento gengival. Esses índices permitem avaliar a quantidade de biofilme presente e a condição inflamatória da gengiva, servindo de base para o monitoramento do tratamento periodontal (AINAMO; BAY, 1975; O’LEARY; DRAKE; NAYLOR, 1972).',
    'A participação ativa no registro dos exames foi uma experiência enriquecedora. A estudante explicou ao paciente a finalidade dos exames e o significado dos resultados, utilizando-os como oportunidade de orientá-lo quanto à higiene bucal, o que evidenciou o caráter educativo da sua comunicação.',
  ]},
  { t: '14 de outubro de 2026 – Box 56: raspagem subgengival', paras: [
    'Neste dia, o paciente da estudante Alicie faltou à consulta e, por isso, acompanhei o atendimento da estudante Ana Lucena, no Box 56, que realizou uma raspagem subgengival.',
    'A estudante mostrou-se muito comunicativa, tanto com a paciente quanto comigo, compartilhando dicas sobre o procedimento ao longo do atendimento. Destacou-se a preocupação constante com a dor e o conforto da paciente durante a raspagem subgengival, procedimento que pode ser mais desconfortável, verificando a todo momento como ela se sentia.',
  ]},
  { t: '04 de novembro de 2026 – Box 9: retomada do atendimento', paras: [
    'Após as semanas sem atividades clínicas (21 de outubro, em razão da SEMAC, e 28 de outubro, em razão do feriado), retomei o acompanhamento da estudante Alicie. Por ter havido intervalo entre as consultas, a estudante iniciou o atendimento conversando com o paciente sobre como ele estava, se havia apresentado alguma queixa no período e como estava realizando a higiene bucal em casa.',
    'Em seguida, deu continuidade ao tratamento periodontal planejado, explicando ao paciente cada etapa e mantendo a postura acolhedora e comunicativa observada nas sessões anteriores.',
  ]},
  { t: '11 de novembro de 2026 – Box 9: continuidade do tratamento', paras: [
    'Nesta sessão, a estudante prosseguiu com o tratamento do paciente. Foi possível perceber que o vínculo entre ambos já estava bem estabelecido: o paciente mostrava-se mais confortável, conversava com naturalidade e relatava espontaneamente suas percepções sobre o tratamento.',
    'A estudante continuou envolvendo-me no atendimento, explicando as condutas adotadas e o motivo de cada etapa, o que tornou o acompanhamento bastante proveitoso para o meu aprendizado.',
  ]},
  { t: '18 de novembro de 2026 – Box 9: reavaliação e orientações', paras: [
    'Neste dia, o atendimento foi direcionado à reavaliação da condição bucal do paciente e ao reforço das orientações de higiene. A estudante comparou a situação atual com a observada nas consultas anteriores e compartilhou com o paciente a evolução obtida, valorizando sua colaboração no tratamento.',
    'As orientações foram feitas de maneira didática e paciente, com demonstração da técnica de escovação e do uso do fio dental, e a estudante certificou-se de que o paciente havia compreendido as instruções antes de encerrar a consulta.',
  ]},
  { t: '25 de novembro de 2026 – Box 9: encerramento do acompanhamento', paras: [
    'Na última quarta-feira de acompanhamento, a estudante concluiu as etapas previstas para o período e conversou com o paciente sobre a importância das consultas periódicas de manutenção para a preservação dos resultados alcançados.',
    'O encerramento foi marcado pela mesma cordialidade que caracterizou todo o acompanhamento. O paciente demonstrou gratidão pelo atendimento recebido, o que evidencia a importância da boa comunicação e do acolhimento na construção da relação entre profissional e paciente.',
  ]},
];

const corpo = [
  h1('1 INTRODUÇÃO'),
  p('O presente relatório tem como objetivo descrever as atividades observadas durante o acompanhamento clínico realizado nas clínicas do Curso de Odontologia, às quartas-feiras, no período de 02 de setembro a 25 de novembro de 2026. O foco principal das observações recaiu sobre a forma como os estudantes de Odontologia conduziram o atendimento e se relacionaram com os pacientes, considerando aspectos como comunicação, acolhimento, atenção ao conforto e esclarecimento dos procedimentos realizados.'),
  p('O acompanhamento clínico permite ao estudante em formação vivenciar a rotina da clínica odontológica, observar a aplicação prática de conteúdos teóricos e compreender a importância da relação profissional-paciente, que é determinante para a adesão ao tratamento e para a qualidade do cuidado prestado.'),

  h1('2 METODOLOGIA'),
  p('As atividades consistiram na observação direta de atendimentos realizados por estudantes de Odontologia em diferentes boxes da clínica, com auxílio pontual na organização de materiais e no registro de exames, quando solicitado. As observações foram registradas em anotações de campo ao final de cada dia e posteriormente organizadas neste relatório.'),
  p('O acompanhamento ocorreu em todas as quartas-feiras do período, com exceção do dia 21 de outubro de 2026, em que não houve aula devido à Semana Acadêmica (SEMAC), e do dia 28 de outubro de 2026, em razão do feriado. Assim, foram realizados onze dias de acompanhamento. No primeiro dia, acompanhei um estudante do sexo masculino; nos demais, acompanhei principalmente uma estudante, cuja postura mais comunicativa permitiu uma comparação interessante entre diferentes formas de interação com o paciente.'),

  h1('3 RELATOS DOS ATENDIMENTOS'),
  p('A seguir, apresentam-se os relatos de cada quarta-feira de acompanhamento, em ordem cronológica.'),
];
sessoes.forEach((s, i) => {
  corpo.push(h2(`3.${i + 1} ${s.t}`));
  s.paras.forEach(t => corpo.push(p(t)));
});

corpo.push(
  h1('4 CONSIDERAÇÕES FINAIS'),
  p('O acompanhamento clínico possibilitou observar, na prática, como a postura do estudante influencia diretamente a experiência do paciente durante o atendimento odontológico. No primeiro dia, o estudante acompanhado, de perfil mais reservado, conduziu o procedimento de forma correta e demonstrou preocupação com o bem-estar do paciente, porém com comunicação mais restrita. Nos demais dias, a estudante acompanhada mostrou-se muito mais comunicativa, tanto com o paciente quanto comigo, explicando os procedimentos, acolhendo as queixas e tornando o ambiente mais confortável.'),
  p('Essa comparação evidenciou que o domínio técnico, embora indispensável, deve estar aliado a uma comunicação clara e a uma atitude humanizada. Explicar o que será feito, perguntar como o paciente está se sentindo, respeitar seus limites e acolher seus acompanhantes são atitudes que fortalecem a confiança, reduzem a ansiedade e favorecem a adesão ao tratamento.'),
  p('Além disso, a experiência contribuiu para a compreensão de procedimentos como a profilaxia, a raspagem supra e subgengival, a restauração e o registro de índices periodontais, bem como para o reconhecimento da importância da organização do ambiente clínico e da biossegurança (BRASIL, 2006). Dessa forma, o acompanhamento foi de grande valor para a minha formação, servindo de referência para a postura profissional que pretendo adotar futuramente.'),
);

const ref = (runs) => new Paragraph({
  alignment: AlignmentType.LEFT, spacing: { line: 240, before: 0, after: 240 }, children: runs,
});
corpo.push(
  h1('REFERÊNCIAS', { center: true }),
  ref([r('AINAMO, J.; BAY, I. Problems and proposals for recording gingivitis and plaque. '), r('International Dental Journal', { bold: true }), r(', [s. l.], v. 25, n. 4, p. 229-235, 1975.')]),
  ref([r('BRASIL. Agência Nacional de Vigilância Sanitária. '), r('Serviços odontológicos', { bold: true }), r(': prevenção e controle de riscos. Brasília, DF: Anvisa, 2006.')]),
  ref([r('LANG, N. P.; LINDHE, J. (ed.). '), r('Tratado de periodontia clínica e implantologia oral', { bold: true }), r('. 6. ed. Rio de Janeiro: Guanabara Koogan, 2018.')]),
  ref([r('O’LEARY, T. J.; DRAKE, R. B.; NAYLOR, J. E. The plaque control record. '), r('Journal of Periodontology', { bold: true }), r(', [s. l.], v. 43, n. 1, p. 38, 1972.')]),
);

// ---------- SUMÁRIO ----------
const W = 9071;
const sumLine = (num, txt, pg, bold) => new Paragraph({
  tabStops: [{ type: TabStopType.RIGHT, position: W, leader: 'dot' }],
  spacing: { line: LINE15, before: 0, after: 0 },
  indent: { left: 0 },
  children: [r(`${num}${num ? ' ' : ''}${txt}\t${pg}`, { bold })],
});
module.exports = { sessoes };
const pages = JSON.parse(process.env.PAGES || '{}');
const sumario = [
  center('SUMÁRIO', { bold: true }, { spacing: { after: 360 } }),
  sumLine('1', 'INTRODUÇÃO', pages['1'] || '3', true),
  sumLine('2', 'METODOLOGIA', pages['2'] || '4', true),
  sumLine('3', 'RELATOS DOS ATENDIMENTOS', pages['3'] || '5', true),
  ...sessoes.map((s, i) => sumLine(`3.${i + 1}`, s.t, pages[`3.${i+1}`] || '5', false)),
  sumLine('4', 'CONSIDERAÇÕES FINAIS', pages['4'] || '12', true),
  sumLine('', 'REFERÊNCIAS', pages['R'] || '13', true),
];

const pageProps = { size: { width: 11906, height: 16838 },
  margin: { top: 1701, left: 1701, bottom: 1134, right: 1134, header: 1134 } };

const doc = new Document({
  creator: 'Relatório de Acompanhamento Clínico',
  title: TITULO,
  styles: {
    default: { document: { run: { font: FONT, size: 24 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 0, after: 360 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 360, after: 240 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  sections: [
    { properties: { page: pageProps }, children: capa },
    { properties: { page: { ...pageProps, pageNumbers: { start: 1 } } }, children: [...rosto, new Paragraph({ children: [new PageBreak()] }), ...sumario] },
    { properties: { page: { ...pageProps, pageNumbers: { start: 3 } } },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
        children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 20 })] })] }) },
      children: corpo.map((x, i) => i === 0 ? new Paragraph({ heading: HeadingLevel.HEADING_1, alignment: AlignmentType.LEFT, spacing: { line: LINE15, before: 0, after: 360 }, children: [r('1 INTRODUÇÃO', { bold: true })] }) : x) },
  ],
});
Packer.toBuffer(doc).then(b => fs.writeFileSync('Relatorio_Acompanhamento_Clinico.docx', b));
