import { TILE } from './worldData';

/* Palette — mirrors index.css tokens */
export const C = {
  cream: '#FFF9F0',
  paper: '#FFEED6',
  ink: '#1A1035',
  inkSoft: '#4A3F75',
  hot: '#FF3E6C',
  blue: '#2E5BFF',
  coin: '#FFD23F',
  lime: '#3DDC97',
  grape: '#7B2FFF',
  sky: '#4CC9F0',
  labFloor: '#E9F1FF',
  distFloor: '#FFF3E2',
  arcadeFloor: '#F4EAFF',
  roofFloor: '#FFE7EE',
  factFloor: '#FFF0DC',
  stone: '#D8CFC0',
  metal: '#B9C4D6',
  dark: '#241645',
};

const DIGITS: Record<string, string[]> = {
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['100', '100', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
};

/** deterministic pseudo-random per tile coordinate */
function hash(x: number, y: number, salt = 0) {
  let h = (x * 374761393 + y * 668265263 + salt * 2246822519) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function miniText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, scale = 1) {
  const rows = DIGITS[text];
  if (!rows) return;
  px(ctx, x - 1, y - 1, rows[0].length * scale + 2, 5 * scale + 2, C.ink);
  rows.forEach((row, r) => {
    row.split('').forEach((bit, c) => {
      if (bit === '1') px(ctx, x + c * scale, y + r * scale, scale, scale, color);
    });
  });
}

/* ---------------- tiles ---------------- */

export function drawTile(
  ctx: CanvasRenderingContext2D,
  ch: string,
  x: number,
  y: number,
  tx: number,
  ty: number,
  t: number,
  reduced: boolean,
  allZones: boolean,
) {
  const T = TILE;
  switch (ch) {
    case '.':
      px(ctx, x, y, T, T, (tx + ty) % 2 === 0 ? C.cream : C.paper);
      break;
    case '=': {
      px(ctx, x, y, T, T, C.paper);
      px(ctx, x, y + 7, T, 2, 'rgba(26,16,53,0.10)');
      px(ctx, x + ((tx * 7 + ty * 3) % 3), y + 3, 2, 2, 'rgba(26,16,53,0.18)');
      break;
    }
    case 'L':
      px(ctx, x, y, T, T, (tx + ty) % 2 === 0 ? C.labFloor : '#DCE9FF');
      break;
    case 'D':
      px(ctx, x, y, T, T, (tx + ty) % 2 === 0 ? C.distFloor : '#FFE8CF');
      break;
    case 'F':
      px(ctx, x, y, T, T, (tx + ty) % 2 === 0 ? C.factFloor : '#FFE4C2');
      break;
    case 'A':
      px(ctx, x, y, T, T, (tx + ty) % 2 === 0 ? C.arcadeFloor : '#EDE0FF');
      break;
    case 'R': {
      px(ctx, x, y, T, T, C.roofFloor);
      const h1 = hash(tx, ty, 1);
      if (h1 > 0.82) px(ctx, x + 3 + h1 * 6, y + 4 + hash(tx, ty, 2) * 6, 1, 1, 'rgba(255,255,255,0.9)');
      break;
    }
    case '#': {
      px(ctx, x, y, T, T, C.ink);
      px(ctx, x, y + 2, T, 3, '#3A2A6B');
      px(ctx, x + 2, y + 8, 3, 8, '#3A2A6B');
      px(ctx, x + 10, y + 8, 3, 8, '#3A2A6B');
      break;
    }
    case 'X': {
      if (allZones) {
        // repaired: dark doorway
        px(ctx, x, y, T, T, C.ink);
        px(ctx, x + 3, y + 3, T - 6, T - 3, '#0D0820');
        px(ctx, x + 7, y + 6, 2, 8, C.coin);
      } else {
        // corrupted: flickering glitch block
        px(ctx, x, y, T, T, C.ink);
        const f = reduced ? 0 : Math.sin(t * 9 + tx * 3 + ty * 7);
        if (f > -0.4) px(ctx, x + 2, y + 4, T - 4, 3, f > 0.4 ? C.hot : C.sky);
        if (f < 0.4) px(ctx, x + 4, y + 9, T - 8, 2, C.coin);
        if (reduced) px(ctx, x + 4, y + 6, T - 8, 2, C.hot);
      }
      break;
    }
    case 'm': {
      const phase = reduced ? 0 : Math.floor(t * 4) % 3;
      const cols = [C.hot, C.grape, C.blue];
      px(ctx, x, y, T, T, cols[(tx + phase) % 3]);
      px(ctx, x, y + 5, T, 2, 'rgba(255,255,255,0.35)');
      break;
    }
    case 'c':
      px(ctx, x + 2, y + 4, T - 4, 5, 'rgba(255,255,255,0.95)');
      px(ctx, x + 5, y + 2, T - 10, 3, 'rgba(255,255,255,0.95)');
      break;
    case 'f':
      px(ctx, x + 7, y + 8, 2, 8, C.lime);
      px(ctx, x + 5, y + 5, 6, 3, C.hot);
      px(ctx, x + 6, y + 3, 4, 3, C.coin);
      break;
    default:
      drawProp(ctx, ch, x, y, tx, ty, t, reduced);
      break;
  }
}

/* ---------------- props / buildings ---------------- */

function building(ctx: CanvasRenderingContext2D, x: number, y: number, i: number, w: number, h: number, body: string, roof: string, sign: string, windows: string, fancy = false) {
  px(ctx, x, y, w, h, body);
  px(ctx, x, y, w, 4, roof);
  // windows
  const cols = Math.floor((w - 6) / 6);
  const rows = Math.floor((h - 12) / 7);
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const lit = hash(c + i * 31, r, 5) > 0.35;
      px(ctx, x + 4 + c * 6, y + 8 + r * 7, 4, 5, lit ? windows : 'rgba(26,16,53,0.25)');
    }
  }
  // door
  px(ctx, x + Math.floor(w / 2) - 3, y + h - 7, 7, 7, C.dark);
  px(ctx, x + Math.floor(w / 2) + 1, y + h - 4, 2, 2, C.coin);
  // roof sign with building number
  miniText(ctx, sign, x + Math.floor(w / 2) - 1, y - 8, C.coin, 2);
  if (fancy) {
    px(ctx, x + 2, y - 4, 2, 2, C.hot); // antenna light
  }
}

function drawProp(ctx: CanvasRenderingContext2D, ch: string, x: number, y: number, tx: number, ty: number, t: number, reduced: boolean) {
  const T = TILE;
  const idx = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].indexOf(ch);
  if (idx >= 0) {
    const bodies = ['#FFD9E3', '#D8E4FF', '#FFE9C9', '#E4D6FF', '#D9F5E6', '#FFD6C9', '#D6F0FF', '#D8F5F0', '#E8F0FE'];
    const roofs = [C.hot, C.blue, '#FF9F1C', C.grape, '#0FA96F', '#FF6B35', '#2E9FD8', '#00B8A9', '#6A1B9A'];
    const signs = [C.ink, C.ink, C.ink, C.ink, C.ink, C.ink, C.ink, C.ink, C.ink];
    building(ctx, x, y, idx, T * 2, T * 7, bodies[idx], roofs[idx], signs[idx], C.coin);
    px(ctx, x - 2, y - 12, T * 2 + 4, 2, C.ink);
    return;
  }
  switch (ch) {
    case 'P': {
      const w = T * 11;
      const h = T * 7;
      px(ctx, x, y, w, h, '#FFFDF6');
      px(ctx, x, y, w, 5, C.blue);
      px(ctx, x, y + 5, w, 2, C.dark);
      for (let c = 0; c < 9; c++) {
        for (let r = 0; r < 3; r++) {
          const lit = hash(c + 7, r, 9) > 0.3;
          px(ctx, x + 6 + c * 19, y + 14 + r * 13, 12, 8, lit ? C.sky : 'rgba(46,91,255,0.25)');
        }
      }
      px(ctx, x + w / 2 - 6, y + h - 12, 13, 12, C.dark);
      px(ctx, x + w - 14, y - 12, 3, 12, C.ink); // antenna
      const blink = reduced ? 1 : Math.sin(t * 4) > 0;
      if (blink) px(ctx, x + w - 15, y - 15, 5, 4, C.hot);
      break;
    }
    case 'Y': {
      const w = T * 13;
      const h = T * 8;
      px(ctx, x, y, w, h, '#2B3A67');
      px(ctx, x, y, w, 4, '#1B2547');
      // hazard stripes
      for (let i = 0; i < 8; i++) px(ctx, x + i * 26, y + 4, 13, 4, i % 2 ? C.coin : C.ink);
      // windows
      for (let c = 0; c < 10; c++) {
        for (let r = 0; r < 3; r++) {
          const lit = hash(c + 3, r + 2, 4) > 0.4;
          px(ctx, x + 8 + c * 20, y + 12 + r * 11, 10, 6, lit ? C.coin : 'rgba(255,210,63,0.18)');
        }
      }
      px(ctx, x + w / 2 - 8, y + h - 16, 17, 16, C.dark); // main door
      px(ctx, x + 6, y - 18, 8, 18, '#1B2547'); // chimney
      px(ctx, x + 18, y - 18, 8, 18, '#1B2547');
      if (!reduced) {
        const puff = (t * 12) % 24;
        px(ctx, x + 7 + puff * 0.4, y - 20 - puff, 4, 4, 'rgba(255,255,255,0.7)');
      }
      break;
    }
    case 'V': { // conveyor
      px(ctx, x, y, T, T, C.ink);
      px(ctx, x, y + 5, T, 6, '#3A2A6B');
      const off = reduced ? 0 : Math.floor(t * 10) % 4;
      px(ctx, x + ((off * 4) % 16), y + 6, 4, 4, C.coin);
      px(ctx, x + ((off * 4 + 8) % 16), y + 6, 4, 4, C.coin);
      break;
    }
    case 'B': { // robot
      const bob = reduced ? 0 : Math.sin(t * 3 + tx) > 0 ? -1 : 0;
      px(ctx, x + 2, y + 3 + bob, 12, 10, C.lime);
      px(ctx, x + 2, y + 3 + bob, 12, 2, '#2FB984');
      px(ctx, x + 4, y + 5 + bob, 8, 4, C.ink);
      const eye = reduced ? C.sky : Math.sin(t * 6 + tx) > -0.5 ? C.sky : C.hot;
      px(ctx, x + 6, y + 6 + bob, 4, 2, eye);
      px(ctx, x + 8, y - 2, 2, 5, C.ink);
      px(ctx, x + 7, y - 4, 3, 3, C.hot);
      px(ctx, x + 3, y + 12, 3, 3, C.ink);
      px(ctx, x + 10, y + 12, 3, 3, C.ink);
      break;
    }
    case 'G': { // arcade cabinet
      px(ctx, x, y, T, T, C.grape);
      px(ctx, x, y, T, 3, C.coin);
      px(ctx, x + 2, y + 5, 12, 7, C.ink);
      const hue = Math.floor(hash(tx, ty, 3) * 3);
      px(ctx, x + 3, y + 6, 10, 5, [C.hot, C.coin, C.sky][hue]);
      px(ctx, x + 3, y + 11, 2, 2, C.coin); // joystick
      px(ctx, x + 8, y + 10, 2, 2, C.hot); // buttons
      px(ctx, x + 11, y + 10, 2, 2, C.sky);
      break;
    }
    case 'C': { // computer / terminal
      px(ctx, x, y + 9, T, 7, C.ink);
      px(ctx, x + 2, y + 2, 12, 8, C.dark);
      const lines = reduced ? 2 : Math.floor(t * 3) % 4;
      px(ctx, x + 3, y + 3, 10, 6, '#071B12');
      for (let i = 0; i <= lines; i++) px(ctx, x + 4, y + 4 + i * 2, 4 + ((i * 3 + tx) % 5), 1, C.lime);
      break;
    }
    case 'T': { // factory terminal
      px(ctx, x, y + 8, T, 8, '#2B3A67');
      px(ctx, x + 1, y + 1, 14, 8, C.dark);
      const rows2 = reduced ? 2 : Math.floor(t * 4) % 4;
      px(ctx, x + 2, y + 2, 12, 6, '#0B0A24');
      for (let i = 0; i <= rows2; i++) px(ctx, x + 3, y + 3 + i * 2, 3 + ((i * 5 + ty) % 7), 1, C.sky);
      px(ctx, x + 4, y + 12, 8, 2, C.coin); // keys
      break;
    }
    case 'K': { // experiment board
      px(ctx, x, y, T, T, C.paper);
      px(ctx, x, y, T, 2, C.ink);
      px(ctx, x, y + 14, T, 2, C.ink);
      const bars = [4, 7, 5, 9, 11];
      bars.forEach((b, i) => px(ctx, x + 2 + i * 3, y + 13 - b, 2, b, i === 4 ? C.hot : C.blue));
      px(ctx, x + 6, y + 3, 2, 2, C.hot);
      break;
    }
    case 'S': { // telescope
      px(ctx, x + 3, y + 8, 2, 8, C.ink);
      px(ctx, x + 10, y + 8, 2, 8, C.ink);
      px(ctx, x + 2, y + 14, 11, 2, C.ink);
      px(ctx, x + 6, y + 2, 5, 10, C.sky);
      px(ctx, x + 9, y, 4, 5, C.dark);
      const twinkle = reduced ? 0 : Math.sin(t * 2 + tx) > 0.6;
      if (twinkle) px(ctx, x + 13, y - 2, 2, 2, C.coin);
      break;
    }
    case 'E': { // elevator
      px(ctx, x, y, T, T, C.metal);
      px(ctx, x, y, T, 2, C.ink);
      px(ctx, x + 1, y + 3, 6, 13, C.dark);
      px(ctx, x + 9, y + 3, 6, 13, C.dark);
      px(ctx, x + 5, y + 6, 6, 5, C.coin);
      px(ctx, x + 7, y + 4, 2, 2, C.ink);
      px(ctx, x + 7, y + 10, 2, 2, C.ink);
      break;
    }
    case 'M': { // vending / token
      px(ctx, x, y, T, T, C.hot);
      px(ctx, x, y, T, 3, C.ink);
      px(ctx, x + 2, y + 5, 12, 7, C.dark);
      px(ctx, x + 3, y + 6, 4, 5, C.sky);
      px(ctx, x + 8, y + 6, 3, 5, C.lime);
      px(ctx, x + 6, y + 13, 4, 2, C.coin);
      break;
    }
    case 'O': { // fountain
      px(ctx, x + 1, y + 4, 14, 11, C.stone);
      px(ctx, x + 1, y + 4, 14, 2, C.ink);
      px(ctx, x + 3, y + 6, 10, 7, C.sky);
      px(ctx, x + 7, y + 1, 3, 5, C.stone);
      if (!reduced) {
        const r = Math.sin(t * 3) * 1.5;
        px(ctx, x + 5 + r, y + 8, 2, 2, 'rgba(255,255,255,0.8)');
        px(ctx, x + 10 - r, y + 10, 2, 2, 'rgba(255,255,255,0.8)');
      }
      break;
    }
    case '!': { // signpost
      px(ctx, x + 7, y + 4, 2, 12, C.ink);
      px(ctx, x + 2, y, 12, 6, C.coin);
      px(ctx, x + 2, y, 12, 1, C.ink);
      px(ctx, x + 7, y + 1, 2, 4, C.ink);
      break;
    }
    case 'W': { // lamp
      px(ctx, x + 7, y + 6, 2, 10, C.ink);
      px(ctx, x + 4, y + 2, 8, 5, C.coin);
      px(ctx, x + 4, y + 2, 8, 1, C.ink);
      break;
    }
    case 't': { // tree
      px(ctx, x + 6, y + 9, 4, 7, '#8B5A2B');
      px(ctx, x + 2, y + 3, 12, 7, '#2FA96F');
      px(ctx, x + 4, y + 1, 8, 4, C.lime);
      px(ctx, x + 3, y + 5, 3, 2, '#2FA96F');
      break;
    }
    default:
      px(ctx, x, y, T, T, C.cream);
  }
}

/* ---------------- player sprite (hooded mage) ---------------- */

export function drawPlayer(ctx: CanvasRenderingContext2D, p: { x: number; y: number; dir: number; frame: number }) {
  const x = Math.round(p.x);
  const y = Math.round(p.y);
  const bob = p.frame === 1 ? -1 : 0;
  // shadow
  px(ctx, x + 2, y + 13, 9, 2, 'rgba(26,16,53,0.25)');
  // robe
  px(ctx, x + 2, y + 6 + bob, 9, 8, C.blue);
  px(ctx, x + 2, y + 12, 9, 2, '#2447C4');
  // legs
  if (p.frame === 1) {
    px(ctx, x + 3, y + 13, 3, 2, C.dark);
    px(ctx, x + 7, y + 13, 3, 2, C.dark);
  } else {
    px(ctx, x + 4, y + 13, 3, 2, C.dark);
    px(ctx, x + 6, y + 13, 3, 2, C.dark);
  }
  // head/hood
  if (p.dir === 1 || p.dir === 3) {
    // side
    px(ctx, x + 3, y + bob, 7, 7, C.grape);
    px(ctx, x + 5, y + 2 + bob, 4, 4, C.cream);
    px(ctx, p.dir === 1 ? x + 7 : x + 5, y + 3 + bob, 2, 2, C.ink);
    px(ctx, x + 3, y + bob, 2, 3, '#5A1BC0');
  } else if (p.dir === 0) {
    // up (back)
    px(ctx, x + 3, y + bob, 7, 7, C.grape);
    px(ctx, x + 5, y + 1 + bob, 2, 5, '#5A1BC0');
  } else {
    // down (face)
    px(ctx, x + 3, y + bob, 7, 7, C.grape);
    px(ctx, x + 4, y + 2 + bob, 5, 4, C.cream);
    px(ctx, x + 4, y + 3 + bob, 2, 2, C.ink);
    px(ctx, x + 7, y + 3 + bob, 2, 2, C.ink);
  }
  // robe trim
  px(ctx, x + 5, y + 7 + bob, 3, 5, C.coin);
  // staff
  px(ctx, x + (p.dir === 0 ? 10 : 1), y + 2 + bob, 1, 12, '#8B5A2B');
  px(ctx, x + (p.dir === 0 ? 9 : 0), y + bob, 3, 3, C.coin);
}
