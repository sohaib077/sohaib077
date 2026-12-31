import { Doc } from './kit.mjs';
import { ai, stack } from './content.mjs';

const LABEL = `Stack, in the order a request meets it. ${stack.map((c) => `${c.label[0]}${c.label.slice(1).toLowerCase()}: ${c.items.map(([name]) => name).join(', ')}`).join('. ')}. Generative AI: ${ai.items.map(([name]) => name).join(', ')}.`;
const LOOP = 11;
const ICON = 18;

/** Column heading, its stop on the rail, and the list of tools below it. */
function column(doc, col, { x, y, step, width, reached }) {
  const { t } = doc;
  const color = t[col.voice];
  doc.text(col.label, { font: 'mono500', size: 12, track: 0.09, x, y, fill: color });
  const stop = `cx="${x + ICON / 2}" cy="${y + 20}"`;
  const flash = doc.motion([[[0, reached - 1.5], 'opacity:0'], [reached, 'opacity:1'], [[reached + 9, 100], 'opacity:0']], LOOP);
  doc.add(
    `<circle ${stop} r="4.5" fill="${t.bg}" stroke="${t.sub}" stroke-width="1.5"/>`,
    `<g class="${flash}" opacity="0"><circle ${stop} r="10" fill="${color}" fill-opacity=".22"/><circle ${stop} r="4.5" fill="${color}"/></g>`,
  );
  col.items.forEach((item, i) => tool(doc, item, { x, top: y + 44 + i * step, width, color }));
}

/** One tool: its icon and its name. */
function tool(doc, [name, icon, lead], { x, top, width, color }) {
  const { t } = doc;
  doc.icon(icon, x, top, ICON, color);
  doc.text(name, { font: lead ? 'sans600' : 'sans400', size: 14.5, x: x + ICON + 11, y: top + 14, fill: lead ? t.text : t.sub, max: width - ICON - 19 });
}

/** The AI strip. It takes neither voice, because no request passes through it. */
function aiStrip(doc, { x0, x1, line, label, spots, width }) {
  const { t } = doc;
  doc.path(`M${x0} ${line}H${x1}`, { stroke: t.line, sw: 1 });
  doc.text(ai.label, { font: 'mono500', size: 12, track: 0.09, x: x0, y: label, fill: t.dim });
  ai.items.forEach((item, i) => tool(doc, item, { ...spots[i], width, color: t.dim }));
}

const rail = (doc, x0, x1, y, from, to, color) => {
  const d = `M${x0} ${y}H${x1}`;
  doc.path(d, { stroke: doc.t.line, sw: 1.5 });
  doc.comet(d, { from, to, seconds: LOOP, dash: 90, color });
};
const border = (doc, x, y0, y1) => doc.path(`M${x} ${y0}V${y1}`, { stroke: doc.t.dim, sw: 1, attrs: ' stroke-dasharray="2 6"' });

export function stackWide() {
  const doc = new Doc(840, 406, LABEL);
  doc.panel(420, 420, 420);
  const [x0, x1, w, y] = [36, 812, 200, 42];
  border(doc, x0 + w - 22, 26, 332);
  rail(doc, x0 + ICON / 2, x1, y + 20, 4, 64, doc.crossing({ x: x0 + w - 22 }));
  stack.forEach((col, i) => column(doc, col, { x: x0 + i * w, y, step: 31, width: w, reached: 7 + i * 14.5 }));
  aiStrip(doc, { x0, x1, line: 346, label: 377, spots: [1, 2, 3].map((i) => ({ x: x0 + i * w, top: 363 })), width: w });
  return doc;
}

export function stackNarrow() {
  const doc = new Doc(400, 780, LABEL);
  doc.panel(330, 756, 360);
  const [x0, x1, w] = [26, 380, 184];
  [40, 356].forEach((y, r) => {
    if (r === 0) border(doc, x0 + w - 16, 24, 322);
    rail(doc, x0 + ICON / 2, x1, y + 20, 4 + r * 38, 36 + r * 38, r === 0 ? doc.crossing({ x: x0 + w - 16 }) : doc.t.server);
    stack.slice(r * 2, r * 2 + 2).forEach((col, i) => column(doc, col, { x: x0 + i * w, y, step: 31, width: w, reached: 7 + r * 38 + i * 15 }));
  });
  const spots = [[0, 0], [1, 0], [0, 1]].map(([c, r]) => ({ x: x0 + c * w, top: 706 + r * 31 }));
  aiStrip(doc, { x0, x1, line: 657, label: 688, spots, width: w });
  return doc;
}
