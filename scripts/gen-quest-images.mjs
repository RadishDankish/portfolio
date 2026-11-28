// One-off generator: pixel-art quest dossier covers in /public/img
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'img');
mkdirSync(root, { recursive: true });

const FONT = {
  A: ['01110', '10001', '11111', '10001', '10001'],
  E: ['11111', '10000', '11110', '10000', '11111'],
  R: ['11110', '10001', '11110', '10100', '10010'],
  L: ['10000', '10000', '10000', '10000', '11111'],
  D: ['11110', '10001', '10001', '10001', '11110'],
  P: ['11110', '10000', '11110', '10000', '10000'],
  B: ['11110', '10001', '11110', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '01111'],
  N: ['10001', '11001', '10101', '10011', '10001'],
};

const QUEST_IMAGES = [
  { file: 'quest-auction.svg', letter: 'A', code: 'QUEST 01', bg: '#FFE8D6', accent: '#FF3E6C' },
  { file: 'quest-equity.svg', letter: 'E', code: 'QUEST 02', bg: '#E3E9FF', accent: '#2E5BFF' },
  { file: 'quest-research.svg', letter: 'R', code: 'QUEST 03', bg: '#E6F9F0', accent: '#3DDC97' },
  { file: 'quest-latex.svg', letter: 'L', code: 'QUEST 04', bg: '#F1E8FF', accent: '#7B2FFF' },
  { file: 'quest-dengue.svg', letter: 'D', code: 'QUEST 05', bg: '#FFF3D6', accent: '#FFD23F' },
  { file: 'quest-plant.svg', letter: 'P', code: 'QUEST 06', bg: '#FFE9E4', accent: '#FF6B35' },
  { file: 'quest-angrybirds.svg', letter: 'B', code: 'QUEST 07', bg: '#E8F6FF', accent: '#4CC9F0' },
  { file: 'quest-digest.svg', letter: 'N', code: 'QUEST 05', bg: '#E4F7FC', accent: '#2E9FD8' },
  { file: 'quest-careeros.svg', letter: 'C', code: 'QUEST 06', bg: '#E6F9F4', accent: '#00B8A9' },
];

// Pass file names to regenerate only those covers: node scripts/gen-quest-images.mjs quest-digest.svg
const ONLY = process.argv.slice(2);

function glyph(x, y, cell, color) {
  const bits = FONT[QUEST_IMAGES ? '' : ''] && [];
  void bits;
  return { x, y, cell, color };
}

function drawGlyph(letter, gx, gy, cell, color) {
  const rows = FONT[letter];
  let out = '';
  rows.forEach((row, r) => {
    row.split('').forEach((bit, c) => {
      if (bit === '1') {
        out += `<rect x="${gx + c * cell}" y="${gy + r * cell}" width="${cell}" height="${cell}" fill="${color}"/>`;
      }
    });
  });
  return out;
}

function motif(kind, ox, oy, s, ink, accent) {
  const r = (x, y, w, h, f = ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  switch (kind) {
    case 'auction':
      return [0, 1, 2].map((i) =>
        r(ox + i * s * 2.2, oy + (i === 1 ? s * 0.5 : 0), s * 1.6, s * 1.6, accent) +
        r(ox + i * s * 2.2 + s * 0.4, oy + (i === 1 ? s * 0.9 : s * 0.4), s * 0.3, s * 0.3, ink) +
        r(ox + i * s * 2.2 + s * 0.9, oy + (i === 1 ? s * 0.9 : s * 0.4), s * 0.3, s * 0.3, ink),
      ).join('');
    case 'equity':
      const heights = [0.6, 1.1, 0.9, 1.6, 2.2];
      return heights.map((h, i) => r(ox + i * s * 1.1, oy + s * 2.4 - h * s, s * 0.7, h * s, i === 4 ? accent : ink)).join('');
    case 'research':
      return (
        r(ox, oy, s * 1.8, s * 2.4, '#FFF9F0') +
        [0.5, 1.0, 1.5, 2.0].map((t) => r(ox + s * 0.3, oy + s * t, s * 1.2, s * 0.25, ink)).join('') +
        r(ox + s * 1.3, oy - s * 0.3, s * 0.5, s * 0.35, accent)
      );
    case 'latex':
      return (
        r(ox, oy + s * 1.4, s * 1.2, s * 0.35, accent) +
        r(ox + s * 1.2, oy + s * 1.05, s * 0.35, s * 0.35, accent) +
        r(ox + s * 1.55, oy + s * 0.7, s * 0.35, s * 0.35, accent) +
        r(ox + s * 1.9, oy + s * 0.35, s * 0.35, s * 1.4, accent)
      );
    case 'dengue':
      return (
        r(ox, oy + s * 0.8, s * 2.2, s * 0.9, accent) +
        r(ox + s * 1.1, oy + s * 0.8, s * 0.2, s * 0.9, ink) +
        r(ox + s * 0.3, oy + s * 1.05, s * 0.5, s * 0.4, '#FFF9F0')
      );
    case 'plant':
      return (
        r(ox + s * 1.0, oy + s, s * 0.35, s * 1.6, ink) +
        r(ox + s * 0.2, oy + s * 1.2, s * 0.8, s * 0.35, accent) +
        r(ox + s * 1.35, oy + s * 0.6, s * 0.8, s * 0.35, accent) +
        r(ox + s * 0.6, oy + s * 0.5, s * 0.9, s * 0.9, accent)
      );
    case 'angrybirds':
      return (
        r(ox, oy + s * 0.4, s * 0.35, s * 2.0, ink) +
        r(ox + s * 0.7, oy + s * 0.9, s * 0.35, s * 1.5, ink) +
        r(ox + s * 1.4, oy + s * 0.4, s * 0.9, s * 0.9, accent) +
        r(ox + s * 1.65, oy + s * 0.65, s * 0.2, s * 0.2, '#FFF9F0')
      );
    case 'digest':
      // envelope carrying three paper lines
      return (
        r(ox, oy + s * 0.4, s * 3.0, s * 2.0, '#FFF9F0') +
        r(ox, oy + s * 0.4, s * 3.0, s * 0.2, ink) +
        r(ox, oy + s * 2.2, s * 3.0, s * 0.2, ink) +
        r(ox, oy + s * 0.4, s * 0.2, s * 2.0, ink) +
        r(ox + s * 2.8, oy + s * 0.4, s * 0.2, s * 2.0, ink) +
        r(ox + s * 0.5, oy + s * 0.9, s * 0.4, s * 0.4, accent) +
        r(ox + s * 1.1, oy + s * 1.0, s * 1.4, s * 0.2, ink) +
        r(ox + s * 1.1, oy + s * 1.45, s * 1.4, s * 0.2, ink) +
        r(ox + s * 0.5, oy + s * 1.85, s * 2.0, s * 0.15, accent)
      );
    case 'careeros':
      // briefcase with a rising fit-score bar
      return (
        r(ox + s * 0.9, oy, s * 1.2, s * 0.25, ink) +
        r(ox + s * 0.9, oy, s * 0.2, s * 0.6, ink) +
        r(ox + s * 1.9, oy, s * 0.2, s * 0.6, ink) +
        r(ox, oy + s * 0.6, s * 3.0, s * 1.9, accent) +
        r(ox, oy + s * 1.3, s * 3.0, s * 0.2, ink) +
        r(ox + s * 1.3, oy + s * 1.15, s * 0.4, s * 0.5, '#FFF9F0') +
        r(ox + s * 3.4, oy + s * 1.6, s * 0.4, s * 0.9, ink) +
        r(ox + s * 4.0, oy + s * 1.1, s * 0.4, s * 1.4, ink) +
        r(ox + s * 4.6, oy + s * 0.4, s * 0.4, s * 2.1, accent)
      );
    default:
      return '';
  }
}

const MOTIF_KIND = {
  'quest-auction.svg': 'auction',
  'quest-equity.svg': 'equity',
  'quest-research.svg': 'research',
  'quest-latex.svg': 'latex',
  'quest-dengue.svg': 'dengue',
  'quest-plant.svg': 'plant',
  'quest-angrybirds.svg': 'angrybirds',
  'quest-digest.svg': 'digest',
  'quest-careeros.svg': 'careeros',
};

for (const q of QUEST_IMAGES) {
  if (ONLY.length && !ONLY.includes(q.file)) continue;
  const dots = [];
  for (let x = 8; x < 640; x += 16) {
    for (let y = 8; y < 360; y += 16) {
      dots.push(`<circle cx="${x}" cy="${y}" r="1.6" fill="#1A1035" opacity="0.08"/>`);
    }
  }
  const stripes = [];
  for (let i = 0; i < 10; i++) {
    stripes.push(`<rect x="${520 + i * 14}" y="-20" width="7" height="400" fill="#1A1035" opacity="0.05" transform="rotate(0)"/>`);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" shape-rendering="crispEdges">
  <rect width="640" height="360" fill="${q.bg}"/>
  ${dots.join('')}
  ${stripes.join('')}
  <rect x="0" y="0" width="640" height="360" fill="none" stroke="#1A1035" stroke-width="12"/>
  ${drawGlyph(q.letter, 56, 96, 40, '#1A1035')}
  ${drawGlyph(q.letter, 48, 88, 40, q.accent)}
  ${motif(MOTIF_KIND[q.file], 300, 120, 30, '#1A1035', q.accent)}
  <rect x="48" y="296" width="${q.code.length * 18 + 24}" height="34" fill="#1A1035"/>
  <text x="60" y="320" font-family="monospace" font-size="18" font-weight="700" fill="${q.accent}">${q.code}</text>
  <text x="${48 + q.code.length * 18 + 40}" y="320" font-family="monospace" font-size="18" font-weight="700" fill="#1A1035" opacity="0.55">— CLASSIFIED DOSSIER</text>
</svg>`;
  writeFileSync(join(root, q.file), svg);
}

void glyph;
console.log('generated', ONLY.length || QUEST_IMAGES.length, 'images in', root);
