import { WorldEngine } from '../src/game/world/engine';
import { FACTORY_QUEST_IDS, SPAWN, districtProjects, interactables, isSolid, zoneEntrances } from '../src/game/world/worldData';
import { projects } from '../src/data/portfolio';

let rafCb: FrameRequestCallback | null = null;
(globalThis as any).requestAnimationFrame = (cb: FrameRequestCallback) => {
  rafCb = cb;
  return 1;
};
(globalThis as any).cancelAnimationFrame = () => {
  rafCb = null;
};

const ctxStub: any = new Proxy(
  {},
  {
    get: () => () => {},
    set: () => true,
  },
);
const canvasStub: any = { width: 0, height: 0, getContext: () => ctxStub };

let now = performance.now();
function frames(n: number) {
  for (let i = 0; i < n; i++) {
    now += 16.7;
    const cb = rafCb;
    rafCb = null;
    if (cb) cb(now);
  }
}

const zones: (string | null)[] = [];
const engine = new WorldEngine(canvasStub, {
  onTarget: () => {},
  onZone: (z) => zones.push(z),
  onTile: () => {},
});
engine.start();
frames(2);

const results: string[] = [];
const ok = (name: string, cond: boolean, extra = '') =>
  results.push(`${cond ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`);

// 1. spawn walkable
const sx = Math.floor((SPAWN.x + 6) / 16);
const sy = Math.floor((SPAWN.y + 8) / 16);
ok('spawn is walkable', !isSolid(sx, sy), `(${sx},${sy})=${interactables.length} interactables loaded`);

// 2. walking right moves the player
const startX = engine.player.x;
engine.setKey('right', true);
frames(120);
const walked = engine.player.x - startX;
ok('walk right moves player', walked > 40, `moved ${walked.toFixed(0)}px`);
ok('player never inside solid tile', !isSolid(
  Math.floor((engine.player.x + 6) / 16),
  Math.floor((engine.player.y + 8) / 16),
));
engine.clearKeys();

// 3. fence collision blocks
engine.teleport(3, 30);
engine.setKey('left', true);
frames(120);
const clampedX = engine.player.x / 16;
ok('fence blocks movement', clampedX >= 0.9 && clampedX < 3.2, `x=${clampedX.toFixed(2)} tiles`);
engine.clearKeys();

// 4. building interaction — every district project has a building
const firstBuilding = interactables.find((i) => i.id === `building-${districtProjects[0].id}`);
ok('first building is districtProjects[0]', firstBuilding?.x === 34, firstBuilding?.id ?? 'none');
engine.teleport(34, 21);
const b = engine.interact();
ok('building prompt near building 1', b?.id === `building-${districtProjects[0].id}`, b?.id ?? 'none');

for (let i = 0; i < districtProjects.length; i++) {
  engine.teleport(33 + i * 3 + 1, 20);
  const hit = engine.interact();
  ok(`building ${i + 1} reachable`, hit?.id === `building-${districtProjects[i].id}`, hit?.id ?? 'none');
}

// 4b. every project is in the world exactly once: a district building or a factory pod
const worldQuestIds = interactables.filter((i) => i.doc.kind === 'quest' && i.zone !== 'arcade').map((i) => (i.doc as { id: string }).id);
const missing = projects.filter((p) => !worldQuestIds.includes(p.id)).map((p) => p.id);
ok('every project placed in the world', missing.length === 0, missing.join(','));
ok('district holds at most 9 buildings', districtProjects.length <= 9, String(districtProjects.length));
for (const id of FACTORY_QUEST_IDS) {
  const pod = interactables.find((i) => i.doc.kind === 'quest' && (i.doc as { id: string }).id === id && i.zone === 'agent-factory');
  if (!pod) { ok(`factory pod ${id} exists`, false); continue; }
  engine.teleport(pod.x, pod.y + 1);
  const hit = engine.interact();
  ok(`factory pod ${id} reachable`, hit?.id === pod.id, hit?.id ?? 'none');
}

// 5. secret gated until all zones
engine.teleport(26, 22);
const gated = engine.interact();
ok('secret wall gated before zones', !gated, String(gated?.id ?? null));
engine.allZones = true;
const un = engine.interact();
ok('secret wall opens after zones', un?.id === 'corrupted-wall', un?.id ?? 'none');

// 6. zone detection
engine.teleport(10, 31);
frames(3);
ok('zone detection (arcade)', zones[zones.length - 1] === 'arcade', String(zones[zones.length - 1]));

// 7. elevator travel doc
engine.teleport(31, 23);
const el = engine.interact();
ok('elevator is a travel interactable', el?.doc.kind === 'travel', JSON.stringify(el?.doc ?? null));

// 8. every interactable reachable-adjacent
const stranded = interactables.filter(
  (it) => ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !isSolid(it.x + dx, it.y + dy)),
);
ok('all interactables adjacent to walkable tile', stranded.length === 0, stranded.map((s) => s.id).join(','));

// 9. zone entrances walkable
const badEntrances = Object.entries(zoneEntrances).filter(([, v]) => isSolid(v.x / 16, v.y / 16));
ok('all zone entrances walkable', badEntrances.length === 0, badEntrances.map(([k]) => k).join(','));

console.log(results.join('\n'));
console.log(results.some((r) => r.startsWith('FAIL')) ? 'RESULT: FAILURES PRESENT' : 'RESULT: ALL PASS');
