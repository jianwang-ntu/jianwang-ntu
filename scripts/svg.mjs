// Run `node scripts/profile.mjs` to rebuild the bilingual artwork.
import { mkdirSync, writeFileSync } from 'node:fs';

export const ink = '#102b33', white = '#f5fbfa', aqua = '#96ebdf', gold = '#ffda83';
export const palette = ['#f6eddb', '#d6d3fa', '#a3e7e1'];
const sans = 'system-ui, -apple-system, Segoe UI, Helvetica, Arial, PingFang SC, Microsoft YaHei, sans-serif';
const mono = 'ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace';
export const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
export const txt = (x,y,size,label,color=ink,weight=500,attrs='') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" ${attrs}>${esc(label)}</text>`;
export const box = (x,y,w,h,r,fill,attrs='') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${attrs}/>`;
export const dot = (x,y,r,fill,attrs='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`;
export const path = (d,fill='none',attrs='') => `<path d="${d}" fill="${fill}" ${attrs}/>`;
export const arrow = (x,y,color=ink) => path(`M${x} ${y+18}l18 -18m-16 0h16v16`,'none',`stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`);
// Switch to short, larger labels as GitHub scales a row of linked SVGs down.
export function responsive(wide, compact) {
  return `<g class="wide">${wide}</g><g class="compact">${compact}</g>`;
}
export function svg(name,w,h,title,body,css='',breakpoint=0) {
  const url = new URL(`../assets/${name}.svg`,import.meta.url);
  mkdirSync(new URL('.', url), {recursive:true});
  writeFileSync(url, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>${esc(title)}</title>
<style>
text{font-family:${sans}} .mono{font-family:${mono}} .bold{letter-spacing:-1px}
${css ? `@media (prefers-reduced-motion:no-preference){${css}}` : ''}
${breakpoint ? `.compact{display:none}@media(max-width:${breakpoint}px){.wide{display:none}.compact{display:inline}}` : ''}
</style>
${body.replace(/[ \t]+$/gm, '')}
</svg>\n`);
}
