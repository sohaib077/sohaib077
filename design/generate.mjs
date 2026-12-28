import { mkdirSync, writeFileSync } from 'node:fs';
import { heroWide, heroNarrow } from './hero.mjs';
import { traceWide, traceNarrow } from './trace.mjs';
import { card } from './cards.mjs';
import { stackWide, stackNarrow } from './stack.mjs';
import { button, link, linkNarrow } from './links.mjs';
import { cards, buttons, links } from './content.mjs';

const out = new URL('../assets/', import.meta.url);
mkdirSync(out, { recursive: true });

const files = { hero: heroWide(), 'hero-narrow': heroNarrow(), trace: traceWide(), 'trace-narrow': traceNarrow(), stack: stackWide(), 'stack-narrow': stackNarrow() };
for (const key of Object.keys(cards)) files[`card-${key}`] = card(key);
for (const key of Object.keys(buttons)) files[`button-${key}`] = button(key);
for (const key of Object.keys(links)) {
  files[`link-${key}`] = link(key);
  files[`link-${key}-narrow`] = linkNarrow(key);
}

for (const [name, doc] of Object.entries(files)) {
  const svg = doc.toString();
  writeFileSync(new URL(`${name}.svg`, out), svg);
  console.log(`${name}.svg`.padEnd(28), `${(svg.length / 1024).toFixed(0)} KB`);
}
