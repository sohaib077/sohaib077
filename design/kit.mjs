// Small drawing toolkit: theme tokens, outlined text and CSS motion helpers.
import { readFileSync } from 'node:fs';
import * as fontkit from 'fontkit';
import { logos, lines } from './icons.mjs';

const load = (family, weight) =>
  fontkit.create(
    readFileSync(
      new URL(`./node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff2`, import.meta.url),
    ),
  );

const FONTS = {
  sans400: load('geist-sans', 400),
  sans500: load('geist-sans', 500),
  sans600: load('geist-sans', 600),
  mono400: load('geist-mono', 400),
  mono500: load('geist-mono', 500),
};

// One palette for GitHub's dark and light themes: the panels bring their own ground.
// Two voices: `client` is anything on the phone, `server` is anything behind it.
export const COLORS = {
  bg: '#04251D', surface: '#08362B', raised: '#0D4A3B', light: '#094F3F',
  text: '#FFFFFF', sub: '#C3DCD1', dim: '#A4C6B9', line: '#2B6A59', edge: '#0F4034',
  client: '#FFBF3F', server: '#2FE6C1', bad: '#FF9C82', onClient: '#2A1A00', onServer: '#00271E',
};

const COMMAND = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' };
const n = (v, d = 2) => String(+v.toFixed(d));

function shape(str, font, size, track) {
  const f = FONTS[font];
  for (const ch of str) {
    if (!f.hasGlyphForCodePoint(ch.codePointAt(0))) throw new Error(`No glyph for "${ch}" in ${font}`);
  }
  const run = f.layout(str);
  const s = size / f.unitsPerEm;
  const gap = track * size;
  const width = run.positions.reduce((w, p) => w + p.xAdvance * s + gap, 0) - gap;
  return { run, s, gap, width };
}

export const measure = (str, { font = 'sans400', size = 14, track = 0 } = {}) => shape(str, font, size, track).width;

/** Text drawn as an outline. `max` makes the build fail if a string outgrows its space. */
export function text(str, { x = 0, y = 0, font = 'sans400', size = 14, track = 0, anchor = 'start', fill, max, attrs = '' }) {
  const { run, s, gap, width } = shape(str, font, size, track);
  if (max && width > max) throw new Error(`"${str}" is ${Math.round(width)}px wide, limit ${max}px`);
  let pen = x - (anchor === 'end' ? width : anchor === 'middle' ? width / 2 : 0);
  const digits = size > 30 ? 1 : 2;
  let d = '';
  run.glyphs.forEach((glyph, i) => {
    const pos = run.positions[i];
    const ox = pen + pos.xOffset * s;
    for (const { command, args } of glyph.path.commands) {
      d += COMMAND[command] + args.map((v, k) => n(k % 2 ? y - v * s : ox + v * s, digits)).join(' ');
    }
    pen += pos.xAdvance * s + gap;
  });
  return `<path fill="${fill}" d="${d}"${attrs}/>`;
}

/** One SVG document. Collects defs and keyframes, and only animates if the visitor allows motion. */
export class Doc {
  constructor(width, height, label) {
    Object.assign(this, { width, height, t: COLORS, label, body: [], defs: [], frames: [], rules: [], letters: new Map(), count: 0, phase: 0 });
  }
  add(...parts) { this.body.push(...parts); return this; }
  id(prefix = 'i') { return `${prefix}${this.count++}`; }

  /** Solid text reuses one outline per letter. Gradient text needs its own outline. */
  text(str, opts) {
    const o = { fill: this.t.text, font: 'sans400', size: 14, track: 0, anchor: 'start', x: 0, y: 0, ...opts };
    if (o.fill.startsWith('url')) return this.add(text(str, o));
    const { run, s, gap, width } = shape(str, o.font, o.size, o.track);
    if (o.max && width > o.max) throw new Error(`"${str}" is ${Math.round(width)}px wide, limit ${o.max}px`);
    const left = o.x - (o.anchor === 'end' ? width : o.anchor === 'middle' ? width / 2 : 0);
    let pen = 0;
    const uses = run.glyphs.map((glyph, i) => {
      const at = Math.round(pen + run.positions[i].xOffset);
      pen += run.positions[i].xAdvance + gap / s;
      return glyph.path.commands.length ? `<use href="#${this.glyph(o.font, glyph)}" x="${at}"/>` : '';
    });
    return this.add(`<g fill="${o.fill}" transform="translate(${n(left)} ${n(o.y)})scale(${n(s, 5)})">${uses.join('')}</g>`);
  }
  glyph(font, glyph) {
    const key = `${font}-${glyph.id}`;
    if (!this.letters.has(key)) {
      const id = `t${this.letters.size}`;
      this.letters.set(key, id);
      const d = glyph.path.commands.map(({ command, args }) => COMMAND[command] + args.map((v, k) => Math.round(k % 2 ? -v : v)).join(' ')).join('');
      this.defs.push(`<path id="${id}" d="${d}"/>`);
    }
    return this.letters.get(key);
  }

  /** Registers an animation, returns the class name that plays it. Stops are [percent, css]. */
  motion(stops, seconds, easing = 'linear') {
    const id = this.id('k');
    const css = stops.map(([p, rule]) => `${[].concat(p).map((v) => `${n(v)}%`).join(',')}{${rule}}`).join('');
    this.frames.push(`@keyframes ${id}{${css}}`);
    const delay = this.phase ? ` -${n(this.phase * seconds)}s` : ''; // start part-way through the loop
    this.rules.push(`.${id}{animation:${id} ${seconds}s ${easing}${delay} infinite}`);
    return id;
  }

  /** A short bright streak that runs along a path between two points of the loop. */
  comet(d, { from, to, seconds, dash = 90, color = this.t.client, width = 2.25 }) {
    const start = dash + 30;
    const cls = this.motion([[[0, from], `stroke-dashoffset:${start}`], [[to, 100], 'stroke-dashoffset:-1030']], seconds);
    const streak = (w, o) =>
      `<path class="${cls}" d="${d}" pathLength="1000" fill="none" stroke="${color}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round" stroke-dasharray="${dash} 3000" stroke-dashoffset="${start}"/>`;
    return this.add(streak(width * 3.6, 0.22), streak(width, 1));
  }

  /** A paint that turns from client to server colour at a line: `x` for left/right, `y` for top/bottom. */
  crossing({ x, y }) {
    const id = this.id('g');
    const at = x === undefined ? `x1="0" x2="0" y1="${y - 14}" y2="${y + 14}"` : `x1="${x - 14}" x2="${x + 14}" y1="0" y2="0"`;
    this.defs.push(
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" ${at}><stop stop-color="${this.t.client}"/><stop offset="1" stop-color="${this.t.server}"/></linearGradient>`,
    );
    return `url(#${id})`;
  }

  /** Flat panel with one soft lift in tone, so it isn't a dead rectangle. */
  panel(liftX, liftY, liftR, radius = 16) {
    const { t, width: w, height: h } = this;
    this.defs.push(
      `<radialGradient id="lift" gradientUnits="userSpaceOnUse" cx="${liftX}" cy="${liftY}" r="${liftR}">${[[0, 1], [0.25, 0.75], [0.5, 0.38], [0.75, 0.11], [1, 0]].map(([o, v]) => `<stop offset="${o}" stop-color="${t.light}" stop-opacity="${v}"/>`).join('')}</radialGradient>`,
    );
    return this.add(
      `<rect width="${w}" height="${h}" rx="${radius}" fill="${t.bg}"/><rect width="${w}" height="${h}" rx="${radius}" fill="url(#lift)"/>`,
      `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${radius - 0.5}" fill="none" stroke="${t.edge}"/>`,
    );
  }

  box(x, y, w, h, { r = 8, fill = this.t.surface, stroke = this.t.line, sw = 1.25, attrs = '' } = {}) {
    return this.add(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${attrs}/>`);
  }
  path(d, { stroke = this.t.line, sw = 1.5, attrs = '' } = {}) {
    return this.add(`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${attrs}/>`);
  }

  /** An icon centred in a `size` square whose top left corner is x, y. */
  icon(name, x, y, size, color) {
    if (logos[name]) {
      const [bx, by, bw, bh] = logos[name].box;
      const s = (size * (logos[name].scale || 0.9)) / Math.max(bw, bh); // solid logos look heavier than line icons
      const move = `translate(${n(x + size / 2 - (bx + bw / 2) * s)} ${n(y + size / 2 - (by + bh / 2) * s)})scale(${n(s, 5)})`;
      return this.add(`<path fill="${color}" transform="${move}" d="${logos[name].d}"/>`);
    }
    if (!lines[name]) throw new Error(`No icon called "${name}"`);
    return this.add(`<g transform="translate(${n(x)} ${n(y)})scale(${n(size / 24, 4)})" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${lines[name]}</g>`);
  }

  toString() {
    const style = this.frames.length
      ? `<style>${this.frames.join('')}@media (prefers-reduced-motion:no-preference){${this.rules.join('')}}</style>`
      : '';
    const { width: w, height: h } = this;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${this.label.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><title>${this.label.replace(/&/g, '&amp;')}</title>${style}<defs>${this.defs.join('')}</defs>${this.body.join('')}</svg>\n`;
  }
}
