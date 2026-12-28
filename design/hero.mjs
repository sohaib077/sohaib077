import { Doc, measure } from './kit.mjs';
import { hero as c } from './content.mjs';

const LABEL =
  'I build both sides of the request. A tap in the Flutter app goes through cubit and repo, then the Spring Boot rate limiter, JWT filter, controller and service, reaches PostgreSQL, and returns 200 OK.';
const LOOP = 9; // seconds
const OUT = 6; // the tap lands, % of the loop
const BACK = 80; // the response has fully arrived

/** The SM mark: one line that starts as an S on the client side and becomes an M on the server side. Returns its width. */
function mark(doc, x, y, height) {
  const { t } = doc;
  const s = height / 52; // drawn on a 94 x 52 grid
  const turn = doc.id('g');
  const edge = doc.id('c');
  doc.defs.push(
    `<linearGradient id="${turn}" gradientUnits="userSpaceOnUse" x1="22" x2="43" y1="0" y2="0"><stop stop-color="${t.client}"/><stop offset="1" stop-color="${t.server}"/></linearGradient>`,
    `<clipPath id="${edge}"><path d="M0 0H94.5V52H0z"/></clipPath>`,
  );
  doc.add(
    `<g transform="translate(${x} ${y})scale(${+s.toFixed(4)})" fill="none" stroke-width="7" stroke-miterlimit="10" clip-path="url(#${edge})">`,
    `<path d="M2.5 48.5H21.75a11.25 11.25 0 0 0 0-22.5H14.75a11.25 11.25 0 0 1 0-22.5H22" stroke="${t.client}"/>`,
    `<path d="M21.5 3.5H44" stroke="url(#${turn})"/>`,
    `<path d="M47 52V3.5L69 37 91 3.5V52" stroke="${t.server}"/>`,
    '</g>',
  );
  return 94.5 * s;
}

function headline(doc, lines, x, y, size, step) {
  const o = { font: 'sans600', size, track: -0.035 };
  const paint = { '*': doc.t.client, _: doc.t.server };
  lines.forEach((line, i) => {
    let pen = x;
    for (const part of line.split(/(\*[^*]+\*|_[^_]+_)/).filter(Boolean)) {
      const fill = paint[part[0]];
      const str = fill ? part.slice(1, -1) : part;
      doc.text(str, { ...o, x: pen, y: y + i * step, fill: fill ?? doc.t.text });
      pen += measure(str, o) + o.track * size;
    }
  });
}

/** Percent of the loop at which the head of the streak reaches `at` (0-1 of the path). */
const when = (at, dash) => OUT + ((BACK - OUT) * (at * 1000 + 30)) / (1030 + dash + 30);

function node(doc, x, y, at, dash, color) {
  const { t } = doc;
  const p = when(at, dash);
  const lit = doc.motion([[[0, p - 0.8], 'opacity:0'], [p + 0.6, 'opacity:1'], [[p + 12, 100], 'opacity:0']], LOOP, 'ease-out');
  doc.add(
    `<circle cx="${x}" cy="${y}" r="5" fill="${t.bg}" stroke="${t.dim}" stroke-width="1.5"/>`,
    `<g class="${lit}" opacity="0"><circle cx="${x}" cy="${y}" r="11" fill="${color}" fill-opacity=".22"/><circle cx="${x}" cy="${y}" r="5" fill="${color}"/></g>`,
  );
}

function database(doc, cx, cy, w, h, at, dash) {
  const { t } = doc;
  const rx = w / 2;
  const ry = 8;
  const top = cy - h / 2 + ry;
  const bottom = cy + h / 2 - ry;
  const body = `M${cx - rx} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom}V${top}`;
  const lid = `M${cx - rx} ${top}A${rx} ${ry} 0 0 1 ${cx + rx} ${top}A${rx} ${ry} 0 0 1 ${cx - rx} ${top}`;
  const ring = `M${cx - rx} ${(top + bottom) / 2}A${rx} ${ry} 0 0 0 ${cx + rx} ${(top + bottom) / 2}`;
  const p = when(at, dash);
  const lit = doc.motion([[[0, p - 1], 'opacity:0'], [p + 1.5, 'opacity:1'], [[p + 14, 100], 'opacity:0']], LOOP, 'ease-out');
  doc.add(
    `<path d="${body}" fill="${t.surface}" stroke="${t.dim}" stroke-width="1.5"/><path d="${lid}" fill="${t.raised}" stroke="${t.dim}" stroke-width="1.5"/><path d="${ring}" fill="none" stroke="${t.dim}" stroke-width="1.5"/>`,
    `<g class="${lit}" opacity="0"><path d="${body}" fill="${t.server}" fill-opacity=".25" stroke="${t.server}" stroke-width="1.75"/><path d="${lid}" fill="${t.server}" fill-opacity=".45" stroke="${t.server}" stroke-width="1.75"/><path d="${ring}" fill="none" stroke="${t.server}" stroke-width="1.75"/></g>`,
  );
}

function response(doc, cx, cy, at, dash) {
  const { t } = doc;
  const o = { font: 'mono500', size: 13 };
  const w = measure(c.response, o) + 24;
  const p = when(at, dash);
  const lit = doc.motion([[[0, p - 1], 'opacity:0'], [p + 1, 'opacity:1'], [94, 'opacity:1'], [100, 'opacity:0']], LOOP);
  doc.box(cx - w / 2, cy - 13, w, 26, { r: 13, fill: t.bg });
  doc.add(`<rect class="${lit}" opacity="0" x="${cx - w / 2}" y="${cy - 13}" width="${w}" height="26" rx="13" fill="${t.server}" fill-opacity=".18" stroke="${t.server}" stroke-width="1.25"/>`);
  doc.text(c.response, { ...o, x: cx, y: cy + 4.6, anchor: 'middle', fill: t.server });
}

/** The Approve button: pressed when the loop starts, ticked when the response lands. */
function button(doc, x, y, w, h, size) {
  const { t } = doc;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const press = doc.motion([[0, 'opacity:0'], [OUT - 3, 'opacity:.9'], [[OUT + 5, 100], 'opacity:0']], LOOP, 'ease-out');
  const idle = doc.motion([[[0, BACK - 2], 'opacity:1'], [[BACK, 96], 'opacity:0'], [100, 'opacity:1']], LOOP);
  const done = doc.motion([[[0, BACK - 2], 'opacity:0'], [[BACK, 96], 'opacity:1'], [100, 'opacity:0']], LOOP);
  doc.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${t.client}"/>`);
  doc.add(`<rect class="${press}" opacity="0" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="9" fill="none" stroke="${t.client}" stroke-width="2"/>`);
  doc.add(`<g class="${idle}">`).text('Approve', { font: 'sans600', size, x: cx, y: cy + size * 0.35, anchor: 'middle', fill: t.onClient }).add('</g>');
  doc.add(`<path class="${done}" opacity="0" d="M${cx - 5} ${cy}l3.6 3.8 6.8-7.4" fill="none" stroke="${t.onClient}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
}

export function heroWide() {
  const doc = new Doc(840, 452, LABEL);
  const { t } = doc;
  doc.panel(640, 70, 420);
  const named = 40 + mark(doc, 40, 39, 24) + 14;
  doc.text(c.name, { font: 'sans500', size: 16, x: named, y: 56.5 });
  doc.text(c.role, { font: 'mono400', size: 12.5, track: 0.08, x: 800, y: 56, anchor: 'end', fill: t.sub });
  headline(doc, c.headline, 38, 146, 64, 66);

  const up = 316;
  const low = 396;
  const right = 760;
  const d = `M104 ${up}H${right - 16}a16 16 0 0 1 16 16V${low - 16}a16 16 0 0 1 -16 16H104`;
  const leg = right - 16 - 104;
  const total = leg * 2 + (low - up - 32) + 16 * Math.PI;
  const dash = 80;

  // Client | server boundary
  doc.path(`M272 252V418`, { stroke: t.dim, sw: 1, attrs: ' stroke-dasharray="2 6"' });
  const zone = { font: 'mono500', size: 12.5, track: 0.08, y: 264 };
  doc.text(c.client.label, { ...zone, x: 40, fill: t.client });
  doc.text(c.server.label, { ...zone, x: 294, fill: t.server });
  const note = { font: 'mono400', size: 13, y: 292, fill: t.sub };
  doc.text(c.tap, { ...note, x: 118, max: 150 });
  doc.text(c.request, { ...note, x: 294 });

  doc.path(d);
  doc.comet(d, { from: OUT, to: BACK, seconds: LOOP, dash, color: doc.crossing({ x: 272 }) });

  // Phone
  doc.box(40, 284, 64, 128, { r: 11, sw: 1.5, stroke: t.dim });
  doc.add(`<rect x="64" y="291" width="16" height="3" rx="1.5" fill="${t.line}"/>`);
  [[308, 30], [317, 22], [334, 36], [343, 26], [360, 30]].forEach(([y, w]) => doc.add(`<rect x="49" y="${y}" width="${w}" height="4" rx="2" fill="${t.line}"/>`));
  button(doc, 46, 380, 52, 24, 10);

  const label = { font: 'mono400', size: 13, y: up + 28, anchor: 'middle', fill: t.text };
  const place = (names, xs, color) =>
    names.forEach((name, i) => {
      node(doc, xs[i], up, (xs[i] - 104) / total, dash, color);
      doc.text(name, { ...label, x: xs[i], max: 92 });
    });
  place(c.client.nodes, [156, 226], t.client);
  const xs = [336, 438, 540, 640];
  place(c.server.nodes, xs, t.server);
  doc.text(c.server.serviceNote, { font: 'mono400', size: 11.5, x: xs[3], y: up + 45, anchor: 'middle', fill: t.dim });

  database(doc, right, (up + low) / 2, 56, 66, (leg + 60) / total, dash);
  doc.text(c.database, { font: 'mono400', size: 13, x: right, y: low + 24, anchor: 'middle', fill: t.text });
  response(doc, 438, low, (leg + 90 + (right - 438)) / total, dash);
  return doc;
}

export function heroNarrow() {
  const doc = new Doc(400, 672, LABEL);
  const { t } = doc;
  doc.panel(330, 90, 320);
  const named = 28 + mark(doc, 28, 32, 27) + 14;
  doc.text(c.name, { font: 'sans500', size: 17, x: named, y: 43 });
  doc.text(c.role, { font: 'mono400', size: 12, track: 0.08, x: named, y: 60, fill: t.sub });
  headline(doc, c.headlineNarrow, 26, 126, 53, 54);

  const top = 316;
  const low = 610;
  const [l, r] = [48, 352];
  const d = `M${l} ${top}V${low - 16}a16 16 0 0 0 16 16H${r - 16}a16 16 0 0 0 16 -16V${top}`;
  const side = low - 16 - top;
  const total = side * 2 + (r - l - 32) + 16 * Math.PI;
  const dash = 80;

  doc.path(d);
  doc.comet(d, { from: OUT, to: BACK, seconds: LOOP, dash, color: doc.crossing({ y: 408 }) });
  button(doc, 28, 280, 344, 36, 15);

  const label = { font: 'mono400', size: 15, x: l + 22, fill: t.text };
  const place = (names, ys, color) =>
    names.forEach((name, i) => {
      node(doc, l, ys[i], (ys[i] - top) / total, dash, color);
      doc.text(name, { ...label, y: ys[i] + 5 });
    });
  const zone = { font: 'mono500', size: 13, track: 0.06, x: r - 24, anchor: 'end' };
  place(c.client.nodes, [346, 378], t.client);
  doc.text(c.client.label, { ...zone, y: 351, fill: t.client });
  doc.path(`M28 408H372`, { stroke: t.dim, sw: 1, attrs: ' stroke-dasharray="2 6"' });
  place(c.server.nodes, [440, 472, 504, 536], t.server);
  doc.text(c.server.label, { ...zone, y: 445, fill: t.server });

  database(doc, 200, low - 4, 60, 58, (side + 25 + 136) / total, dash);
  doc.text(c.database, { font: 'mono400', size: 14, x: 200, y: 652, anchor: 'middle', fill: t.text });
  response(doc, r, 504, (total - (504 - top)) / total, dash);
  return doc;
}
