import { Doc, measure } from './kit.mjs';
import { buttons, links } from './content.mjs';

/** A rounded button with an icon and a label. `margin` is clear space above and below, so rows can breathe. */
function chip({ label, icon, solid, voice = 'server' }, { height, size, iconSize, pad, gap, radius, margin = 0, bare }) {
  const font = { font: 'sans500', size };
  const width = bare ? 44 : Math.round(pad * 2 + iconSize + gap + measure(label, font));
  const doc = new Doc(width, height + margin * 2, label);
  const { t } = doc;
  const [fill, edge, ink, mark] = solid ? [t.client, t.client, t.onClient, t.onClient] : [t.surface, t.line, t.text, t[voice]];
  doc.box(0.75, margin + 0.75, width - 1.5, height - 1.5, { r: radius, fill, stroke: edge, sw: 1.5 });
  doc.icon(icon, bare ? (width - iconSize) / 2 : pad, margin + (height - iconSize) / 2, iconSize, mark);
  if (!bare) doc.text(label, { ...font, x: pad + iconSize + gap, y: margin + height / 2 + size * 0.355, fill: ink });
  return doc;
}

const LARGE = { height: 40, size: 15, iconSize: 18, pad: 12, gap: 8, radius: 10 };
const SMALL = { height: 30, size: 13, iconSize: 15, pad: 11, gap: 7, radius: 8, margin: 4 };

export const button = (key) => chip(buttons[key], LARGE);
export const link = (key) => chip(links[key], SMALL);
export const linkNarrow = (key) => chip(links[key], { ...SMALL, height: 34, iconSize: 18, bare: true });
