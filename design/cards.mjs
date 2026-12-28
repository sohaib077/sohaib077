import { Doc, measure } from './kit.mjs';
import { cards } from './content.mjs';

const W = 408; // drawing size; the README shows cards at 384 so two fit per row in a 1229px window
const H = 244;
const MID = 106; // vertical centre of every diagram

const MONO = { font: 'mono400', size: 12.5 };
const caption = (doc, str, x, y = 160, extra = {}) =>
  doc.text(str, { ...MONO, x, y, anchor: 'middle', fill: doc.t.sub, ...extra });

/** Fades a group in and out at the given points of the loop. */
const show = (doc, stops, seconds) => doc.motion(stops.map(([p, o]) => [p, `opacity:${o}`]), seconds, 'ease-in-out');
const group = (doc, cls, base, draw) => { doc.add(`<g class="${cls}" opacity="${base}">`); draw(); doc.add('</g>'); };

const phone = (doc, x, y, w = 28, h = 46, stroke = doc.t.dim) => {
  doc.box(x, y, w, h, { r: 6, stroke, sw: 1.5 });
  doc.add(`<rect x="${x + w / 2 - 4}" y="${y + 4}" width="8" height="2" rx="1" fill="${doc.t.line}"/>`);
};
const lines = (doc, x, y, widths, fill, gap = 8) =>
  widths.forEach((w, i) => doc.add(`<rect x="${x}" y="${y + i * gap}" width="${w}" height="3.5" rx="1.75" fill="${fill}"/>`));

const draw = {
  // The UI and the interface stay put while the source behind them changes.
  rkz(doc) {
    const { t } = doc;
    const S = 9;
    phone(doc, 36, MID - 40, 50, 76);
    doc.add(`<rect x="44" y="${MID - 26}" width="34" height="20" rx="4" fill="${t.client}"/>`);
    lines(doc, 44, MID + 3, [34, 24, 30], t.line);
    caption(doc, 'same UI', 61, 164);

    const link = `M194 ${MID}H86`;
    const fire = `M286 ${MID - 25}H256C232 ${MID - 25} 236 ${MID} 206 ${MID}`;
    const rest = `M286 ${MID + 25}H256C232 ${MID + 25} 236 ${MID} 206 ${MID}`;
    doc.path(link).path(fire, { attrs: ' stroke-dasharray="2 6"' }).path(rest, { attrs: ' stroke-dasharray="2 6"' });

    const chip = (label, y, cls, base) => {
      doc.box(286, y - 16, 98, 32, { r: 8 });
      doc.text(label, { ...MONO, size: 13, x: 335, y: y + 4.6, anchor: 'middle', fill: t.sub });
      group(doc, cls, base, () => {
        doc.path(y < MID ? fire : rest, { stroke: t.server, sw: 1.75 });
        doc.box(286, y - 16, 98, 32, { r: 8, stroke: t.server, sw: 1.75, fill: t.raised });
        doc.text(label, { ...MONO, size: 13, x: 335, y: y + 4.6, anchor: 'middle', fill: t.text });
      });
    };
    chip('Firebase', MID - 25, show(doc, [[[0, 34], 1], [[40, 96], 0], [100, 1]], S), 0);
    chip('REST API', MID + 25, show(doc, [[[0, 34], 0], [[40, 96], 1], [100, 0]], S), 1);
    doc.add(`<path d="M194 ${MID - 9}l9 9-9 9-9-9z" fill="${t.bg}" stroke="${t.server}" stroke-width="1.75" stroke-linejoin="round"/>`);
    caption(doc, 'interface', 194, MID + 30);
    doc.comet(`${fire}H86`, { from: 6, to: 30, seconds: S, dash: 120, color: t.server });
    doc.comet(`${rest}H86`, { from: 44, to: 66, seconds: S, dash: 120, color: t.server });
    doc.comet(`${rest}H86`, { from: 70, to: 92, seconds: S, dash: 120, color: t.server });
  },

  // Both reviewers send at once. The row changes under the second one.
  alyousr(doc) {
    const { t } = doc;
    const S = 9;
    const [a, b] = [MID - 28, MID + 28];
    const person = (y, name) => {
      doc.add(`<circle cx="46" cy="${y}" r="15" fill="${t.surface}" stroke="${t.dim}" stroke-width="1.5"/>`);
      doc.text(name, { font: 'mono500', size: 13, x: 46, y: y + 4.6, anchor: 'middle' });
    };
    const wire = (y) => `M61 ${y}H104C132 ${y} 126 ${MID} 154 ${MID}`;
    const out = (y) => `M270 ${MID}C296 ${MID} 292 ${y} 318 ${y}`;
    [a, b].forEach((y) => doc.path(wire(y)).path(out(y), { attrs: ' stroke-dasharray="2 6"' }));
    person(a, 'A');
    person(b, 'B');

    doc.box(154, MID - 22, 116, 44, { r: 8, stroke: t.dim });
    doc.text('expense', { ...MONO, x: 166, y: MID + 4.5, fill: t.text });
    const v = { font: 'mono500', size: 13, x: 258, y: MID + 4.5, anchor: 'end' };
    group(doc, show(doc, [[[0, 30], 1], [[33, 96], 0], [100, 1]], S), 0, () => doc.text('v7', { ...v, fill: t.sub }));
    group(doc, show(doc, [[[0, 30], 0], [[33, 96], 1], [100, 0]], S), 1, () => doc.text('v8', { ...v, fill: t.server }));

    const pill = (y, code, color, p) => {
      doc.box(318, y - 14, 66, 28, { r: 14, fill: t.bg });
      group(doc, show(doc, [[[0, p], 0], [[p + 4, 95], 1], [100, 0]], S), 1, () => {
        doc.path(out(y), { stroke: color, sw: 1.75 });
        doc.add(`<rect x="318" y="${y - 14}" width="66" height="28" rx="14" fill="${color}" fill-opacity=".14" stroke="${color}" stroke-width="1.25"/>`);
        doc.text(code, { font: 'mono500', size: 13, x: 351, y: y + 4.6, anchor: 'middle', fill: color });
      });
    };
    pill(a, '200', t.server, 34);
    pill(b, '409', t.bad, 58);
    doc.comet(wire(a), { from: 6, to: 32, seconds: S, dash: 160 });
    doc.comet(wire(b), { from: 28, to: 56, seconds: S, dash: 160 });
  },

  // Readable, scrambled on disk, readable again in memory only.
  elmarwa(doc) {
    const { t } = doc;
    const S = 9;
    const xs = [52, 156, 260, 364];
    const d = `M${xs[0] + 22} ${MID}H${xs[3] - 22}`;
    doc.path(d);
    doc.comet(d, { from: 6, to: 82, seconds: S, dash: 90 });
    const page = (x) => {
      doc.add(`<path d="M${x - 19} ${MID - 26}h26l12 12v40h-38z" fill="${t.surface}" stroke="${t.dim}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${x + 7} ${MID - 26}v12h12" fill="none" stroke="${t.dim}" stroke-width="1.5" stroke-linejoin="round"/>`);
      lines(doc, x - 12, MID - 7, [22, 16, 24, 14], t.sub);
    };
    page(xs[0]);

    doc.box(xs[1] - 24, MID - 20, 48, 40, { r: 9, stroke: t.client, sw: 1.75 });
    doc.add(`<path d="M${xs[1] - 6} ${MID - 2}v-5a6 6 0 0 1 12 0v5" fill="none" stroke="${t.client}" stroke-width="2"/><rect x="${xs[1] - 9}" y="${MID - 3}" width="18" height="13" rx="3" fill="${t.client}"/>`);

    doc.box(xs[2] - 24, MID - 26, 48, 52, { r: 7, stroke: t.dim, sw: 1.5 });
    const scramble = [[0, 5, 9, 4, 8], [6, 3, 7, 5, 4], [2, 8, 4, 6, 7], [7, 4, 6, 3, 5]];
    scramble.forEach((row, i) => {
      let x = xs[2] - 17;
      row.forEach((w, k) => { if (w) doc.add(`<rect x="${x}" y="${MID - 17 + i * 10}" width="${w}" height="4" rx="1" fill="${k % 2 ? t.client : t.dim}"/>`); x += w + 2.4; });
    });

    phone(doc, xs[3] - 20, MID - 32, 40, 64);
    const open = show(doc, [[[0, 74], 0.15], [[80, 95], 1], [100, 0.15]], S);
    group(doc, open, 1, () => lines(doc, xs[3] - 12, MID - 15, [22, 16, 24, 14], t.sub));
    ['PDF', 'AES', 'disk', 'memory'].forEach((name, i) => caption(doc, name, xs[i]));
  },

  // Calls cross the channel both ways; the native side does the blocking.
  mobiwall(doc) {
    const { t } = doc;
    const S = 8;
    const block = (x, label) => {
      doc.box(x, MID - 26, 70, 52, { r: 10, stroke: t.dim, sw: 1.5 });
      doc.text(label, { font: 'mono500', size: 15, x: x + 35, y: MID + 5.2, anchor: 'middle' });
    };
    const there = `M102 ${MID - 10}H214`;
    const back = `M214 ${MID + 10}H102`;
    const strike = `M284 ${MID}H328`;
    doc.path(there).path(back).path(strike);
    doc.comet(there, { from: 4, to: 28, seconds: S, dash: 220 });
    doc.comet(back, { from: 30, to: 52, seconds: S, dash: 220, color: t.server });
    doc.comet(strike, { from: 56, to: 70, seconds: S, dash: 420, color: t.server });
    block(32, 'Dart');
    block(214, 'Java');
    caption(doc, 'MethodChannel', 158);

    doc.box(328, MID - 28, 56, 56, { r: 14, stroke: t.dim, sw: 1.5 });
    doc.add(`<path d="M350 ${MID - 9}l16 9-16 9z" fill="${t.dim}"/>`);
    group(doc, show(doc, [[[0, 68], 0], [[72, 95], 1], [100, 0]], S), 1, () => {
      doc.add(`<rect x="328" y="${MID - 28}" width="56" height="56" rx="14" fill="${t.bg}" fill-opacity=".72" stroke="${t.bad}" stroke-width="1.75"/><circle cx="356" cy="${MID}" r="13" fill="none" stroke="${t.bad}" stroke-width="2.25"/><path d="M347 ${MID - 9}l18 18" stroke="${t.bad}" stroke-width="2.25" stroke-linecap="round"/>`);
    });
    caption(doc, 'app', 356);
  },

  // The host writes, the database fans the snapshot out, then the host moves.
  shalah(doc) {
    const { t } = doc;
    const S = 11;
    const db = 208;
    const spots = [[64, MID - 28], [64, MID + 28], [352, MID - 28], [352, MID + 28]];
    const wire = ([x, y]) => (x < db ? `M${x + 24} ${y}C${x + 74} ${y} ${db - 66} ${MID} ${db - 21} ${MID}` : `M${x - 24} ${y}C${x - 74} ${y} ${db + 66} ${MID} ${db + 21} ${MID}`);
    const from = ([x, y]) => (x < db ? `M${db - 21} ${MID}C${db - 66} ${MID} ${x + 74} ${y} ${x + 24} ${y}` : `M${db + 21} ${MID}C${db + 66} ${MID} ${x - 74} ${y} ${x - 24} ${y}`);
    spots.forEach((s) => doc.path(wire(s)));
    const round = (host, start) => {
      doc.comet(wire(spots[host]), { from: start, to: start + 14, seconds: S, dash: 180 });
      spots.forEach((s, i) => { if (i !== host) doc.comet(from(s), { from: start + 13, to: start + 28, seconds: S, dash: 180, color: t.server }); });
    };
    round(0, 4);
    round(2, 58);

    const card = ([x, y], stroke, fill = t.surface) => {
      doc.box(x - 24, y - 17, 48, 34, { r: 7, stroke, sw: 1.5, fill });
      doc.add(`<rect x="${x - 15}" y="${y - 8}" width="11" height="16" rx="2" fill="${t.line}"/><rect x="${x - 1}" y="${y - 8}" width="11" height="16" rx="2" fill="${t.line}"/>`);
    };
    spots.forEach((s) => card(s, t.dim));
    const crown = ([x, y], cls, base) =>
      group(doc, cls, base, () => {
        card([x, y], t.client, t.raised);
        doc.add(`<rect x="${x - 15}" y="${y - 8}" width="11" height="16" rx="2" fill="${t.client}"/><rect x="${x - 1}" y="${y - 8}" width="11" height="16" rx="2" fill="${t.client}" fill-opacity=".55"/>`);
        doc.text('host', { ...MONO, x: x < db ? x + 32 : x - 32, y: y - 9, anchor: x < db ? 'start' : 'end', fill: t.client });
      });
    crown(spots[0], show(doc, [[[0, 44], 1], [[49, 95], 0], [100, 1]], S), 1);
    crown(spots[2], show(doc, [[[0, 48], 0], [[53, 95], 1], [100, 0]], S), 0);

    const [top, low] = [MID - 14, MID + 14];
    doc.add(`<path d="M${db - 21} ${top}V${low}a21 7 0 0 0 42 0V${top}" fill="${t.surface}" stroke="${t.dim}" stroke-width="1.5"/><ellipse cx="${db}" cy="${top}" rx="21" ry="7" fill="${t.raised}" stroke="${t.dim}" stroke-width="1.5"/>`);
    caption(doc, 'Realtime Database', db);
  },

  // Playback stops, the app closes, and it picks up from the saved value.
  shehub(doc) {
    const { t } = doc;
    const S = 10;
    const [x, y, w, h] = [32, MID - 46, 176, 86];
    doc.box(x, y, w, h, { r: 10, stroke: t.dim, sw: 1.5 });
    doc.add(`<circle cx="${x + w / 2}" cy="${y + 36}" r="15" fill="${t.client}" fill-opacity=".18"/><path d="M${x + w / 2 - 4} ${y + 28}l13 8-13 8z" fill="${t.client}"/>`);
    const bar = w - 28;
    doc.add(`<rect x="${x + 14}" y="${y + h - 17}" width="${bar}" height="5" rx="2.5" fill="${t.line}"/>`);
    const grow = doc.motion([[0, 'transform:scaleX(.05)'], [[34, 56], 'transform:scaleX(.6)'], [[90, 100], 'transform:scaleX(1)']], S, 'linear');
    doc.add(`<g transform="translate(${x + 14} ${y + h - 17})"><g class="${grow}" transform="scale(.6 1)"><rect width="${bar}" height="5" rx="2.5" fill="${t.client}"/></g></g>`);
    group(doc, show(doc, [[[0, 36], 0], [[39, 50], 0.88], [[54, 100], 0]], S), 0, () => {
      doc.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${t.bg}"/>`);
      doc.text('closed', { ...MONO, x: x + w / 2, y: y + h / 2 + 4, anchor: 'middle', fill: t.sub });
    });
    caption(doc, 'video', x + w / 2, 166);

    const d = `M208 ${MID}H264`;
    doc.path(d);
    doc.comet(d, { from: 22, to: 34, seconds: S, dash: 360 });
    doc.comet(`M264 ${MID}H208`, { from: 48, to: 58, seconds: S, dash: 360, color: t.server });
    doc.box(264, MID - 24, 120, 48, { r: 9, stroke: t.dim, sw: 1.5 });
    doc.text('lesson:', { ...MONO, x: 278, y: MID + 4.5, fill: t.sub });
    group(doc, show(doc, [[[0, 30], 0.25], [[35, 96], 1], [100, 0.25]], S), 1, () => doc.text('0.6', { font: 'mono500', size: 13, x: 370, y: MID + 4.6, anchor: 'end', fill: t.server }));
    caption(doc, 'on the device', 324, 166);
  },
};

export function card(key) {
  const c = cards[key];
  const doc = new Doc(W, H, `${c.name}. ${c.title}. ${c.text}`);
  const { t } = doc;
  doc.phase = 0.83; // open on the finished picture, then replay it
  doc.panel(330, 0, 300, 14);
  const head = { font: 'mono500', size: 12, track: 0.06, y: 34 };
  doc.text(c.name, { ...head, x: 24, fill: t.client });
  const at = 24 + measure(c.name, head) + 12;
  doc.text(c.kind, { ...head, font: 'mono400', x: at, fill: t.dim });
  const room = W - 24 - at - measure(c.kind, { ...head, font: 'mono400' }) - 12;
  doc.text(c.stat, { ...head, font: 'mono400', x: W - 24, anchor: 'end', fill: t.dim, max: room });
  doc.add('<g transform="translate(-4)">');
  draw[key](doc);
  doc.add('</g>');
  doc.text(c.title, { font: 'sans600', size: 19, track: -0.01, x: 24, y: 200, max: W - 48 });
  doc.text(c.text, { size: 14.5, x: 24, y: 223, fill: t.sub, max: W - 48 });
  return doc;
}
