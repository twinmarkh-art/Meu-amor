const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, Footer, PageNumber } = require('docx');
const FONT = 'Times New Roman';
const r = (text, o = {}) => new TextRun({ text, font: FONT, size: 24, ...o });
const p = (t) => new Paragraph({ alignment: AlignmentType.JUSTIFIED, indent: { firstLine: 709 },
  spacing: { line: 360, after: 120 }, children: [r(t)] });
const c = (t, o = {}, before = 0) => new Paragraph({ alignment: AlignmentType.CENTER,
  spacing: { before, line: 360 }, children: [r(t, o)] });

const capa = [
  c('UNIVERSIDADE FEDERAL DO RIO GRANDE DO SUL – UFRGS', { bold: true }),
  c('Faculdade de Odontologia'),
  c('RELATÓRIO DE ACOMPANHAMENTO CLÍNICO', { bold: true, size: 32 }, 4200),
  c('Abigail Ribeiro da Silva', { size: 28 }, 600),
  c('Porto Alegre', { bold: true }, 5600),
  c('2026', { bold: true }),
];

const dias = JSON.parse(fs.readFileSync('textos.json', 'utf8'));
const corpo = [];
dias.forEach((d) => {
  corpo.push(new Paragraph({ pageBreakBefore: true, spacing: { after: 80 },
    children: [r(d.data, { bold: true, size: 28 })] }));
  corpo.push(new Paragraph({ spacing: { after: 360 },
    border: { bottom: { style: 'single', size: 6, color: '999999', space: 4 } },
    children: [r(d.sub, { italics: true, color: '555555' })] }));
  d.paras.forEach(t => corpo.push(p(t)));
});

const page = { size: { width: 11906, height: 16838 }, margin: { top: 1701, left: 1701, bottom: 1417, right: 1417 } };
const doc = new Document({
  styles: { default: { document: { run: { font: FONT, size: 24 } } } },
  sections: [
    { properties: { page }, children: capa },
    { properties: { page: { ...page, pageNumbers: { start: 2 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
        children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 20 })] })] }) },
      children: corpo.map((x, i) => i === 0 ? new Paragraph({ spacing: { after: 80 }, children: [r(dias[0].data, { bold: true, size: 28 })] }) : x) },
  ],
});
Packer.toBuffer(doc).then(b => fs.writeFileSync('Relatorio_Acompanhamento_Clinico.docx', b));
