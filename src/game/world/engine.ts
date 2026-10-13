import {
  SPAWN,
  TILE,
  WORLD_H,
  WORLD_W,
  interactables,
  isSolid,
  worldGrid,
  zoneAtTile,
  type Interactable,
} from './worldData';
import { C, drawPlayer, drawTile } from './render';

const VIEW_W = 480;
const VIEW_H = 272;
const SPEED = 74; // px/sec
const INTERACT_RANGE = 26;

type Dir = 0 | 1 | 2 | 3; // 0 up, 1 right, 2 down, 3 left

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export interface EngineCallbacks {
  onTarget: (target: Interactable | null) => void;
  onZone: (zoneId: string | null) => void;
  onTile: (tx: number, ty: number) => void;
}

export class WorldEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private cb: EngineCallbacks;
  private raf = 0;
  private last = 0;
  private time = 0;
  private running = false;

  reduced = false;
  allZones = false;

  player = {
    x: SPAWN.x,
    y: SPAWN.y,
    dir: 2 as Dir,
    frame: 0,
    animT: 0,
  };
  private keys = { up: false, down: false, left: false, right: false };
  private moveTarget: { x: number; y: number } | null = null;
  private target: Interactable | null = null;
  private zone: string | null = null;
  private lastTile = { x: -1, y: -1 };
  cam = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement, cb: EngineCallbacks) {
    this.canvas = canvas;
    this.canvas.width = VIEW_W;
    this.canvas.height = VIEW_H;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.imageSmoothingEnabled = false;
    this.cb = cb;
    this.snapCamera();
  }

  /* ---------- input ---------- */

  setKey(action: 'up' | 'down' | 'left' | 'right', down: boolean) {
    this.keys[action] = down;
    if (down) this.moveTarget = null;
  }

  clearKeys() {
    this.keys.up = this.keys.down = this.keys.left = this.keys.right = false;
  }

  setMoveTarget(x: number, y: number) {
    this.moveTarget = { x, y };
  }

  /* ---------- world queries ---------- */

  getTile() {
    return {
      x: Math.floor((this.player.x + 6) / TILE),
      y: Math.floor((this.player.y + 8) / TILE),
    };
  }

  private findTarget(): Interactable | null {
    const cx = this.player.x + 6;
    const cy = this.player.y + 8;
    let best: Interactable | null = null;
    let bestD = INTERACT_RANGE;
    for (const it of interactables) {
      if (it.requiresAllZones && !this.allZones) continue;
      const d = Math.hypot((it.x + 0.5) * TILE - cx, (it.y + 0.5) * TILE - cy);
      if (d < bestD) {
        bestD = d;
        best = it;
      }
    }
    return best;
  }

  interact(): Interactable | null {
    this.target = this.findTarget();
    return this.target;
  }

  /* ---------- lifecycle ---------- */

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private loop = (now: number) => {
    if (!this.running) return;
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.time += dt;
    this.update(dt);
    this.render();
    this.raf = requestAnimationFrame(this.loop);
  };

  /* ---------- update ---------- */

  private update(dt: number) {
    let dx = 0;
    let dy = 0;

    if (this.keys.left) dx -= 1;
    if (this.keys.right) dx += 1;
    if (this.keys.up) dy -= 1;
    if (this.keys.down) dy += 1;

    if (dx === 0 && dy === 0 && this.moveTarget) {
      const tx = this.moveTarget.x - (this.player.x + 6);
      const ty = this.moveTarget.y - (this.player.y + 8);
      const dist = Math.hypot(tx, ty);
      if (dist < 2) {
        this.moveTarget = null;
      } else {
        dx = tx / dist;
        dy = ty / dist;
      }
    }

    const moving = dx !== 0 || dy !== 0;
    if (moving) {
      // normalize diagonals
      const len = Math.hypot(dx, dy);
      const stepX = (dx / len) * SPEED * dt;
      const stepY = (dy / len) * SPEED * dt;

      // direction facing
      if (Math.abs(dx) > Math.abs(dy)) this.player.dir = dx > 0 ? 1 : 3;
      else if (dy !== 0) this.player.dir = dy > 0 ? 2 : 0;

      // axis-separated collision (AABB vs solid tiles)
      if (stepX !== 0) {
        const nx = this.player.x + stepX;
        if (!this.collides(nx, this.player.y)) this.player.x = nx;
      }
      if (stepY !== 0) {
        const ny = this.player.y + stepY;
        if (!this.collides(this.player.x, ny)) this.player.y = ny;
      }

      this.player.animT += dt;
      if (this.player.animT > 0.14) {
        this.player.animT = 0;
        this.player.frame = this.player.frame === 0 ? 1 : 0;
      }
    } else {
      this.player.frame = 0;
      this.player.animT = 0;
    }

    // target + zone monitoring
    const t = this.findTarget();
    if (t?.id !== this.target?.id) {
      this.target = t;
      this.cb.onTarget(t);
    }

    const tile = this.getTile();
    const zone = zoneAtTile(tile.x, tile.y);
    if (zone !== this.zone) {
      this.zone = zone;
      this.cb.onZone(zone);
    }
    if (tile.x !== this.lastTile.x || tile.y !== this.lastTile.y) {
      this.lastTile = tile;
      this.cb.onTile(tile.x, tile.y);
    }

    this.updateCamera(dt);
  }

  private collides(x: number, y: number): boolean {
    // player AABB 10x11 at feet
    const box = { x: x + 1, y: y + 4, w: 10, h: 11 };
    const x0 = Math.floor(box.x / TILE);
    const x1 = Math.floor((box.x + box.w - 1) / TILE);
    const y0 = Math.floor(box.y / TILE);
    const y1 = Math.floor((box.y + box.h - 1) / TILE);
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        const ch = worldGrid[ty]?.[tx];
        if (ch === 'X' && this.allZones) continue;
        if (isSolid(tx, ty)) return true;
      }
    }
    return false;
  }

  private updateCamera(dt: number) {
    const maxX = WORLD_W * TILE - VIEW_W;
    const maxY = WORLD_H * TILE - VIEW_H;
    const tx = Math.max(0, Math.min(maxX, this.player.x + 6 - VIEW_W / 2));
    const ty = Math.max(0, Math.min(maxY, this.player.y + 8 - VIEW_H / 2));
    const k = 1 - Math.pow(0.001, dt); // smooth follow
    this.cam.x += (tx - this.cam.x) * k;
    this.cam.y += (ty - this.cam.y) * k;
  }

  private snapCamera() {
    this.cam.x = Math.max(0, Math.min(WORLD_W * TILE - VIEW_W, this.player.x + 6 - VIEW_W / 2));
    this.cam.y = Math.max(0, Math.min(WORLD_H * TILE - VIEW_H, this.player.y + 8 - VIEW_H / 2));
  }

  teleport(tileX: number, tileY: number) {
    this.player.x = tileX * TILE;
    this.player.y = tileY * TILE;
    this.moveTarget = null;
    this.snapCamera();
  }

  /* ---------- render ---------- */

  private render() {
    const ctx = this.ctx;
    const camX = Math.round(this.cam.x);
    const camY = Math.round(this.cam.y);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = C.cream;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const tx0 = Math.floor(camX / TILE);
    const ty0 = Math.floor(camY / TILE);
    const tx1 = tx0 + VIEW_W / TILE + 1;
    const ty1 = ty0 + VIEW_H / TILE + 1;

    for (let ty = ty0; ty <= ty1; ty++) {
      for (let tx = tx0; tx <= tx1; tx++) {
        if (ty < 0 || ty >= WORLD_H || tx < 0 || tx >= WORLD_W) continue;
        const ch = worldGrid[ty]?.[tx] ?? '#';
        drawTile(ctx, ch, tx * TILE - camX, ty * TILE - camY, tx, ty, this.time, this.reduced, this.allZones);
      }
    }

    // ambient zone overlays
    this.drawAmbient(ctx, camX, camY);

    // player
    drawPlayer(ctx, {
      x: this.player.x - camX,
      y: this.player.y - camY - 4,
      dir: this.player.dir,
      frame: this.player.frame,
    });

    // interaction bubble above target
    if (this.target) {
      const bx = Math.round((this.target.x + 0.5) * TILE - camX);
      const by = Math.round((this.target.y - 1.4) * TILE - camY);
      const bob = this.reduced ? 0 : Math.sin(this.time * 5) > 0 ? -1 : 0;
      px(ctx, bx - 6, by + bob, 13, 11, C.coin);
      px(ctx, bx - 6, by + bob, 13, 1, C.ink);
      px(ctx, bx - 6, by + 10 + bob, 13, 1, C.ink);
      px(ctx, bx - 6, by + bob, 1, 11, C.ink);
      px(ctx, bx + 6, by + bob, 1, 11, C.ink);
      // "E" glyph
      const gx = bx - 2;
      const gy = by + 3 + bob;
      px(ctx, gx, gy, 5, 1, C.ink);
      px(ctx, gx, gy, 1, 5, C.ink);
      px(ctx, gx, gy + 2, 4, 1, C.ink);
      px(ctx, gx + 4, gy + 3, 1, 2, C.ink);
      px(ctx, gx, gy + 4, 5, 1, C.ink);
    }
  }

  private drawAmbient(ctx: CanvasRenderingContext2D, camX: number, camY: number) {
    const t = this.time;
    const overlay = (x: number, y: number, w: number, h: number, fill: string) => {
      const sx = x * TILE - camX;
      const sy = y * TILE - camY;
      if (sx > VIEW_W || sy > VIEW_H || sx + w * TILE < 0 || sy + h * TILE < 0) return;
      ctx.fillStyle = fill;
      ctx.fillRect(Math.round(sx), Math.round(sy), w * TILE, h * TILE);
    };
    // Neural Lab: slow scanline sweep
    if (!this.reduced) {
      const sweep = ((t * 24) % (VIEW_H + 40)) - 20;
      ctx.fillStyle = 'rgba(76,201,240,0.06)';
      ctx.fillRect(0, Math.round(sweep), VIEW_W, 14);
    }
    // Agent Factory: warm flicker
    const flick = this.reduced ? 0 : Math.sin(t * 13) * 0.02 + Math.sin(t * 7.3) * 0.015;
    overlay(33, 28, 30, 14, `rgba(255,180,80,${0.05 + Math.max(0, flick)})`);
    // Rooftop: dusk tint + stars
    overlay(17, 2, 30, 7, 'rgba(255,110,180,0.05)');
    if (!this.reduced && Math.sin(t) > 0.7) {
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.fillRect(60, 30, 2, 2);
      ctx.fillRect(210, 60, 2, 2);
    }
  }
}
