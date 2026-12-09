// Genera un Word con las capturas de pantalla de las pruebas que fallaron.
//
// Uso:
//   npm run evidence:word                      -> lee results.json, escribe evidencias/reporte-fallos.docx
//   node scripts/generate-word-evidence.js <results.json> <salida.docx>
//   node scripts/generate-word-evidence.js --plantilla   -> Word de ejemplo con espacios para pegar capturas
//
// Requisito: haber ejecutado antes la suite (genera results.json y test-results/ con las capturas).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  LevelFormat,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';

const args = process.argv.slice(2);
const templateMode = args.includes('--plantilla');
const [inputPath = 'results.json', outputPath = templateMode ? 'evidencias/PLANTILLA_reporte-fallos.docx' : 'evidencias/reporte-fallos.docx'] =
  args.filter((arg) => !arg.startsWith('--'));

const FONT = 'Arial';
const MAX_IMAGE_WIDTH = 560; // px, cabe en el ancho útil de la página
const FAILED_STATUSES = ['failed', 'timedOut'];

// ---------- lectura de results.json ----------
function stripAnsi(text = '') {
  return text.replace(/\u001b\[[0-9;]*m/g, '');
}

function collectFailures(suite, parents, failures) {
  const isFileSuite = Boolean(suite.file) && suite.title === suite.file;
  const chain = suite.title && !isFileSuite ? [...parents, suite.title] : parents;

  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests ?? []) {
      if (!['unexpected', 'flaky'].includes(test.status)) continue;
      const failedResults = (test.results ?? []).filter((r) => FAILED_STATUSES.includes(r.status));
      const lastFailed = failedResults.at(-1);
      if (!lastFailed) continue;
      const screenshot = (lastFailed.attachments ?? []).find(
        (a) => a.contentType === 'image/png' && a.path && existsSync(a.path),
      );
      failures.push({
        title: [...chain, spec.title].join(' › '),
        file: `${spec.file}:${spec.line}`,
        project: test.projectName,
        status: test.status === 'flaky' ? 'Flaky (falló y pasó al reintentar)' : 'Falló',
        attempts: (test.results ?? []).length,
        error: stripAnsi(lastFailed.error?.message ?? lastFailed.errors?.[0]?.message ?? 'Sin mensaje de error'),
        screenshotPath: screenshot?.path,
      });
    }
  }
  for (const child of suite.suites ?? []) collectFailures(child, chain, failures);
}

// ---------- utilidades de documento ----------
function pngSize(buffer) {
  // Cabecera PNG: ancho y alto en los bytes 16-23.
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

const text = (content, options = {}) => new TextRun({ text: content, font: FONT, ...options });
const para = (content, options = {}) =>
  new Paragraph({ spacing: { after: 120 }, children: [text(content, options.run)], ...options.paragraph });

const border = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(content, width, { header = false } = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    shading: header ? { fill: 'D9E2F3', type: ShadingType.CLEAR, color: 'auto' } : undefined,
    children: [new Paragraph({ children: [text(content, { bold: header, size: 20 })] })],
  });
}

function summaryTable(rows) {
  const widths = [600, 4400, 2400, 1626];
  const headerRow = new TableRow({
    tableHeader: true,
    children: ['#', 'Prueba', 'Estado', 'Intentos'].map((label, i) => cell(label, widths[i], { header: true })),
  });
  const bodyRows = rows.map(
    (row, index) =>
      new TableRow({
        children: [String(index + 1), row.title, row.status, String(row.attempts)].map((value, i) => cell(value, widths[i])),
      }),
  );
  return new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: widths, rows: [headerRow, ...bodyRows] });
}

function errorBlock(message) {
  const lines = message.split('\n').slice(0, 20);
  return lines.map(
    (line) =>
      new Paragraph({
        shading: { fill: 'F2F2F2', type: ShadingType.CLEAR, color: 'auto' },
        children: [new TextRun({ text: line || ' ', font: 'Consolas', size: 18 })],
      }),
  );
}

function screenshotBlock(failure) {
  if (!failure.screenshotPath) {
    return [para('No hay captura disponible para este fallo.', { run: { italics: true } })];
  }
  const data = readFileSync(failure.screenshotPath);
  const { width, height } = pngSize(data);
  const scale = Math.min(1, MAX_IMAGE_WIDTH / width);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 120 },
      children: [
        new ImageRun({
          type: 'png',
          data,
          transformation: { width: Math.round(width * scale), height: Math.round(height * scale) },
          altText: { title: 'Captura del error', description: failure.title, name: 'captura-error' },
        }),
      ],
    }),
  ];
}

function failureSection(failure, index) {
  return [
    new Paragraph({ heading: HeadingLevel.HEADING_2, children: [text(`${index + 1}. ${failure.title}`)] }),
    para(`Archivo: ${failure.file}   |   Navegador: ${failure.project}   |   Estado: ${failure.status}`),
    para('Mensaje de error', { run: { bold: true } }),
    ...errorBlock(failure.error),
    para('Captura de pantalla al fallar', { run: { bold: true }, paragraph: { keepNext: true, spacing: { before: 200, after: 120 } } }),
    ...screenshotBlock(failure),
  ];
}

function templateSections() {
  const placeholder = new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 400, after: 400 },
    border: { top: border, bottom: border, left: border, right: border },
    children: [text('[ Pegar aquí la captura de pantalla del error ]', { italics: true, color: '7F7F7F' })],
  });
  const steps = [
    'Ejecuta la suite: npm test (o npm run demo:error para la demo que falla a propósito).',
    'Abre el reporte: npm run report. Filtra por «Failed» y abre la prueba que falló.',
    'En la sección «Screenshots» del detalle de la prueba, copia la imagen del error.',
    'Pégala en este documento bajo el título de la prueba, junto con el mensaje de error.',
    'Para hacerlo automático: npm run evidence:word genera este mismo Word con las capturas ya insertadas.',
  ];
  return [
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text('1. Cómo obtener las capturas de un error')] }),
    ...steps.map(
      (step) => new Paragraph({ numbering: { reference: 'steps', level: 0 }, spacing: { after: 80 }, children: [text(step)] }),
    ),
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text('2. Resumen de fallos')] }),
    summaryTable([{ title: '(nombre de la prueba)', status: '(Falló / Flaky)', attempts: 0 }]),
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text('3. Detalle de un fallo')] }),
    new Paragraph({ heading: HeadingLevel.HEADING_2, children: [text('CP-XXXX-00: nombre de la prueba')] }),
    para('Archivo: tests/…   |   Navegador: chromium   |   Estado: Falló'),
    para('Mensaje de error', { run: { bold: true } }),
    ...errorBlock('(pegar aquí el mensaje de error del reporte)'),
    para('Captura de pantalla al fallar', { run: { bold: true }, paragraph: { keepNext: true, spacing: { before: 200, after: 120 } } }),
    placeholder,
  ];
}

// ---------- construcción ----------
function buildSections() {
  if (templateMode) return templateSections();

  if (!existsSync(inputPath)) {
    console.error(`No existe ${inputPath}. Ejecuta antes la suite (npm test) para generarlo.`);
    process.exit(1);
  }
  const report = JSON.parse(readFileSync(inputPath, 'utf-8'));
  const failures = [];
  for (const suite of report.suites ?? []) collectFailures(suite, [], failures);

  const stats = report.stats ?? {};
  const summaryLine = `Pasaron: ${stats.expected ?? 0}   |   Fallaron: ${stats.unexpected ?? 0}   |   Flaky: ${stats.flaky ?? 0}   |   Omitidas: ${stats.skipped ?? 0}   |   Duración: ${((stats.duration ?? 0) / 1000).toFixed(1)} s`;

  const blocks = [
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text('1. Resumen de la ejecución')] }),
    para(`Fecha de la corrida: ${stats.startTime ? new Date(stats.startTime).toLocaleString('es-PE') : '(sin dato)'}`),
    para(summaryLine),
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text('2. Pruebas con error')] }),
  ];

  if (failures.length === 0) {
    blocks.push(para('No hubo pruebas fallidas ni flaky en esta corrida: no hay capturas de error que mostrar.'));
    return blocks;
  }
  blocks.push(summaryTable(failures));
  blocks.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text('3. Detalle y capturas')] }));
  failures.forEach((failure, index) => blocks.push(...failureSection(failure, index)));
  return blocks;
}

const heading = (size) => ({
  run: { font: FONT, size, bold: true },
  paragraph: { spacing: { before: 280, after: 120 }, keepNext: true },
});

const doc = new Document({
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 44, bold: true }, paragraph: { spacing: { after: 120 } } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, ...heading(32), paragraph: { ...heading(32).paragraph, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, ...heading(26), paragraph: { ...heading(26).paragraph, outlineLevel: 1 } },
    ],
  },
  numbering: {
    config: [
      {
        reference: 'steps',
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }],
      },
    ],
  },
  sections: [
    {
      children: [
        new Paragraph({ style: 'Title', children: [text(templateMode ? 'Evidencia de errores de la automatización (plantilla)' : 'Evidencia de errores de la automatización')] }),
        para('Suite Playwright · automationexercise.com', { run: { color: '595959' } }),
        ...buildSections(),
      ],
    },
  ],
});

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, await Packer.toBuffer(doc));
console.log(`Word generado: ${outputPath}`);
