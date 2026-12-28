import { Doc, measure } from './kit.mjs';
import { trace } from './content.mjs';

const LABEL = `Career timeline. ${trace.map((s) => `${s.org}, ${s.role}: ${s.dates}`).join('. ')}.`;
const LOOP = 14;
const FROM = 2020.55;
const TO = 2027.3;

const begin = ([y, m]) => y + (m - 1) / 12;
const finish = (end) => (end ? end[0] + end[1] / 12 : TO);

function draw(doc, { x0, x1, axisY, rowY, barH, last, words }) {
  const { t } = doc;
  const at = (year) => x0 + ((year - FROM) / (TO - FROM)) * (x1 - x0);
  trace.forEach((span, i) => { span.box = { a: at(begin(span.start)), b: at(finish(span.end)), y: rowY(i) }; });
  const holes = trace.flatMap(words).map(([x, y, w, h]) => `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="4" fill="#000"/>`).join('');
  doc.defs.push(`<mask id="words" maskUnits="userSpaceOnUse" x="0" y="0" width="${doc.width}" height="${doc.height}"><rect width="${doc.width}" height="${doc.height}" fill="#fff"/>${holes}</mask>`);
  doc.add('<g mask="url(#words)">');
  for (let year = 2021; year <= 2027; year++) doc.path(`M${at(year).toFixed(1)} ${axisY + 10}V${last}`, { stroke: t.edge, sw: 1 });
  doc.add('</g>');
  for (let year = 2021; year <= 2027; year++) {
    doc.text(String(year), { font: 'mono400', size: 12, x: at(year), y: axisY, anchor: 'middle', fill: t.dim });
  }
  trace.forEach((span, i) => {
    const y = rowY(i);
    const { a, b } = span.box;
    const fill = span.muted ? t.dim : span.end ? t.client : t.server; // the job still running takes the second colour
    if (!span.end) {
      const id = doc.id('m');
      doc.defs.push(
        `<linearGradient id="${id}g"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
        `<mask id="${id}" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${id}g)"/></mask>`,
      );
      doc.add(`<rect x="${a.toFixed(1)}" y="${y}" width="${(b - a).toFixed(1)}" height="${barH}" rx="4" fill="${fill}" mask="url(#${id})"/>`);
    } else {
      doc.add(`<rect x="${a.toFixed(1)}" y="${y}" width="${(b - a).toFixed(1)}" height="${barH}" rx="4" fill="${fill}"${span.muted ? ' fill-opacity=".55"' : ''}/>`);
    }
  });
  const head = doc.motion([[[0, 3], 'transform:translateX(0);opacity:0'], [4, 'transform:translateX(0);opacity:1'], [88, `transform:translateX(${x1 - x0}px);opacity:1`], [[90, 100], `transform:translateX(${x1 - x0}px);opacity:0`]], LOOP);
  doc.add('<g mask="url(#words)">', `<g class="${head}" opacity="0"><path d="M${x0} ${axisY + 10}V${last}" stroke="${t.text}" stroke-width="1.5"/><circle cx="${x0}" cy="${axisY + 10}" r="3.5" fill="${t.text}"/></g>`, '</g>');
}

export function traceWide() {
  const doc = new Doc(840, 344, LABEL);
  const { t } = doc;
  doc.panel(760, 330, 380);
  const row = (i) => 74 + i * 52;
  const mono = { font: 'mono400', size: 12 };
  const dateX = (span, i) => (i === 0 ? span.box.a + 12 : span.box.a - 12 - measure(span.dates, mono));
  const words = (span, i) => [[dateX(span, i) - 6, row(i), measure(span.dates, mono) + 12, 20]];
  draw(doc, { x0: 322, x1: 816, axisY: 40, rowY: row, barH: 20, last: 322, words });
  trace.forEach((span, i) => {
    doc.text(span.org, { font: 'sans500', size: 15.5, x: 32, y: row(i) + 7 });
    doc.text(span.role, { size: 13, x: 32, y: row(i) + 25, fill: t.sub, max: 270 });
    doc.text(span.dates, { ...mono, x: dateX(span, i), y: row(i) + 14.3, fill: i === 0 ? t.text : t.sub });
  });
  return doc;
}

export function traceNarrow() {
  const doc = new Doc(400, 470, LABEL);
  const { t } = doc;
  doc.panel(360, 440, 320);
  const row = (i) => 72 + i * 80;
  const org = { font: 'sans500', size: 16 };
  const role = { size: 14 };
  const date = { font: 'mono400', size: 12.5 };
  const words = (span, i) => [
    [18, row(i) - 16, measure(span.org, org) + 12, 22],
    [18, row(i) + 6, measure(span.role, role) + 12, 20],
    [370 - measure(span.dates, date), row(i) - 14, measure(span.dates, date) + 12, 20],
  ];
  draw(doc, { x0: 24, x1: 384, axisY: 32, rowY: (i) => row(i) + 34, barH: 14, last: 450, words });
  trace.forEach((span, i) => {
    doc.text(span.org, { ...org, x: 24, y: row(i) });
    doc.text(span.role, { ...role, x: 24, y: row(i) + 20, fill: t.sub, max: 352 });
    doc.text(span.dates, { ...date, x: 376, y: row(i), anchor: 'end', fill: t.sub, max: 200 });
  });
  return doc;
}
