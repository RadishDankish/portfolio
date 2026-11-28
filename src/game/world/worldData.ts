import {
  coins,
  conceptDocs,
  personalInfo,
  projects,
  researchDocs,
  secretDoc,
  worldZones,
} from '../../data/portfolio';

export const TILE = 16;
export const WORLD_W = 64;
export const WORLD_H = 46;

/** Agent projects shown as pods on the Agent Factory floor instead of Build District buildings
    (the district has room for nine buildings). */
export const FACTORY_QUEST_IDS = ['research-digest-agent', 'careeros-job-finder'];
export const districtProjects = projects.filter((p) => !FACTORY_QUEST_IDS.includes(p.id)).slice(0, 9);

/* ---------- Tile legend ----------
   '.' default floor   '=' road   'L' lab floor   'D' district floor
   'F' factory floor   'A' arcade floor   'R' rooftop floor
   '#' fence/wall      'X' corrupted wall (secret)
   '1'-'9' project buildings   'P' lab building   'Y' factory hall
   'C' computer/terminal  'K' experiment board  'B' robot  'V' conveyor
   'G' arcade cabinet  'S' telescope  'E' elevator  'M' vending/token
   'F' also used for fountain? no — 'O' fountain  '!' signpost  'W' lamp
   't' tree  'f' flower (walkable)  'c' cloud (walkable)  'm' marquee
------------------------------------------ */

const SOLID = new Set([
  '#', 'X', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'P', 'Y', 'C', 'K',
  'B', 'V', 'G', 'S', 'E', 'M', 'O', '!', 'W', 't', 'T',
]);

function buildGrid(): string[][] {
  const g: string[][] = Array.from({ length: WORLD_H }, () => Array(WORLD_W).fill('.'));
  const rect = (x: number, y: number, w: number, h: number, ch: string) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = ch;
  };
  const border = () => {
    for (let i = 0; i < WORLD_W; i++) {
      g[0][i] = '#';
      g[WORLD_H - 1][i] = '#';
    }
    for (let j = 0; j < WORLD_H; j++) {
      g[j][0] = '#';
      g[j][WORLD_W - 1] = '#';
    }
  };

  // Zone floors
  rect(17, 2, 30, 7, 'R'); // rooftop (sky strip)
  rect(1, 12, 26, 11, 'L'); // neural lab
  rect(31, 10, 32, 13, 'D'); // build district
  rect(1, 28, 25, 14, 'A'); // arcade
  rect(33, 28, 30, 14, 'F'); // agent factory
  // Roads
  rect(1, 24, 62, 2, '=');
  rect(28, 10, 2, 33, '=');
  border();

  // Clouds in the sky rows
  for (const [cx, cy] of [[3, 1], [10, 1], [20, 0], [26, 1], [40, 0], [48, 1], [56, 0], [60, 1], [33, 1], [13, 0]] as const) {
    g[cy][cx] = 'c';
  }

  // ---- Neural Lab ----
  rect(4, 15, 11, 7, 'P'); // lab building
  const put = (x: number, y: number, ch: string) => {
    g[y][x] = ch;
  };
  put(5, 13, 'C');
  put(9, 13, 'C');
  put(13, 13, 'C');
  put(17, 17, 'C');
  put(20, 13, 'K');
  put(3, 14, 'W');
  put(19, 22, 'W');
  put(24, 18, 't');
  put(24, 22, 't');
  put(7, 23, 'f');
  put(15, 20, 'f');

  // ---- Build District ----
  const buildingChars = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  buildingChars.forEach((ch, i) => {
    rect(33 + i * 3, 13, 2, 7, ch);
  });
  put(35, 21, 'W');
  put(44, 21, 'W');
  put(56, 21, 'W');
  put(60, 20, 't');
  rect(24, 21, 2, 2, 'X'); // corrupted wall
  put(26, 20, 'O'); // fountain
  put(31, 22, 'E'); // elevator to rooftop
  put(33, 20, 'M'); // vending machine
  put(30, 20, '!'); // signpost
  put(20, 20, 't');
  put(21, 26, 'f');

  // ---- Rooftop ----
  put(20, 6, 'S'); // telescope
  put(24, 7, '!'); // signpost
  put(31, 6, 'C'); // resume terminal
  put(44, 6, 'E'); // elevator back
  put(36, 4, 'W');
  put(42, 4, 'W');
  put(38, 6, 'f');
  put(43, 6, 'f');

  // ---- Agent Factory ----
  rect(36, 32, 13, 8, 'Y'); // factory hall
  rect(36, 30, 12, 1, 'V'); // conveyor belt
  put(36, 28, 'B');
  put(42, 28, 'B');
  put(48, 28, 'B');
  put(51, 30, 'T' as string); // factory terminal
  put(52, 28, '!');
  put(56, 30, 'M');
  put(60, 40, 't');
  put(34, 40, 'f');
  put(54, 34, 'C'); // agent pod: research digest
  put(58, 34, 'C'); // agent pod: careeros

  // ---- The Arcade ----
  put(6, 30, 'G');
  put(10, 30, 'G');
  put(14, 30, 'G');
  rect(4, 28, 14, 1, 'm'); // marquee strip (walkable)
  put(20, 30, 'M'); // token machine
  put(4, 40, 't');
  put(23, 40, 't');
  put(8, 33, 'f');
  put(18, 35, 'f');

  return g;
}

export const worldGrid = buildGrid();

export function isSolid(tx: number, ty: number): boolean {
  if (tx < 0 || ty < 0 || tx >= WORLD_W || ty >= WORLD_H) return true;
  return SOLID.has(worldGrid[ty][tx]);
}

/* ---------- Interactables ---------- */

export type WorldDoc =
  | { kind: 'quest'; id: string }
  | { kind: 'research'; id: string }
  | { kind: 'concept'; id: string }
  | { kind: 'secret' }
  | { kind: 'travel'; to: 'rooftop' | 'plaza' }
  | {
      kind: 'info';
      id: string;
      title: string;
      tag?: string;
      lines: string[];
      links?: { label: string; url: string; kind: 'github' | 'live' | 'doc' }[];
    };

export interface Interactable {
  id: string;
  x: number;
  y: number;
  label: string;
  zone: string;
  doc: WorldDoc;
  requiresAllZones?: boolean;
}

const info = (
  id: string,
  x: number,
  y: number,
  label: string,
  zone: string,
  title: string,
  lines: string[],
  extra: Partial<{ tag: string; links: { label: string; url: string; kind: 'github' | 'live' | 'doc' }[] }> = {},
): Interactable => ({ id, x, y, label, zone, doc: { kind: 'info', id, title, lines, ...extra } });

export const interactables: Interactable[] = [
  // Neural Lab — research terminals
  { id: 'pc-retina', x: 5, y: 13, label: 'RETINA MODEL TERMINAL', zone: 'neural-lab', doc: { kind: 'research', id: 'research-retina' } },
  { id: 'pc-diffusion', x: 9, y: 13, label: 'DIFFUSION LAB TERMINAL', zone: 'neural-lab', doc: { kind: 'research', id: 'research-diffusion' } },
  { id: 'pc-agecv', x: 13, y: 13, label: 'CV PIPELINE TERMINAL', zone: 'neural-lab', doc: { kind: 'research', id: 'research-age-cv' } },
  info('pc-gpu', 17, 17, 'GPU STATUS BOARD', 'neural-lab', 'GPU CLUSTER — STATUS', [
    '4x training nodes. Two are chewing through salamander retina batches, one is running diffusion sampling, and one keeps asking for more VRAM.',
    'HINT LOG: something is corrupting the plaza wall west of the fountain. It stops glitching once you have seen every zone.',
  ], { tag: 'LAB SYSTEM' }),
  info('lab-board', 20, 13, 'EXPERIMENT LOG', 'neural-lab', 'EXPERIMENT LOG — CNN VARIANTS', [
    'Run #14: dilated conv stack + skip connections → corr 0.744',
    'Run #27: wider receptive field, tuned depth → corr 0.762',
    'Run #31: final architecture → corr 0.770 (68% of the way to the 0.780 ceiling)',
    'NEXT: conditional diffusion for 3D field prediction.',
  ], { tag: 'RESEARCH NOTES' }),

  // Build District — one building per project
  ...districtProjects.map((p, i) => ({
    id: `building-${p.id}`,
    x: 33 + i * 3 + 1,
    y: 20,
    label: p.title.toUpperCase(),
    zone: 'build-district',
    doc: { kind: 'quest' as const, id: p.id },
  })),
  {
    id: 'corrupted-wall',
    x: 25,
    y: 22,
    label: 'THE CORRUPTED WALL',
    zone: 'build-district',
    doc: { kind: 'secret' },
    requiresAllZones: true,
  },
  { id: 'elevator-up', x: 31, y: 22, label: 'ELEVATOR — ROOFTOP', zone: 'build-district', doc: { kind: 'travel', to: 'rooftop' } },

  // Rooftop
  info('telescope', 20, 6, 'TELESCOPE', 'rooftop', 'STARGAZING — ABOUT', [
    personalInfo.about.goals,
    personalInfo.about.story,
  ], { tag: 'PERSONAL' }),
  info('resume-terminal', 31, 6, 'RESUME TERMINAL', 'rooftop', 'SAVE FILE — RESUME', [
    'A single PDF containing the full campaign history: education, research, positions and projects.',
  ], { tag: 'DOWNLOAD', links: [{ label: 'DOWNLOAD RESUME.PDF', url: personalInfo.resumeUrl, kind: 'doc' }] }),
  info('roof-signpost', 24, 7, 'SIGNPOST', 'rooftop', 'SIGNPOST — EVERYWHERE AT ONCE', [
    'Nashik ↔ Delhi. Best reached by email or GitHub.',
  ], {
    tag: 'CONTACT',
    links: [
      { label: 'EMAIL: ' + personalInfo.email[0], url: `mailto:${personalInfo.email[0]}`, kind: 'doc' },
      { label: 'GITHUB', url: 'https://github.com/RadishDankish', kind: 'github' },
      { label: personalInfo.website, url: `https://${personalInfo.website}`, kind: 'live' },
    ],
  }),
  info('bench', 40, 4, 'SIT ON THE BENCH', 'rooftop', 'THE ENDING — THANKS FOR PLAYING', [
    'You explored every corner of the Devverse. The city lights are the same ones from the Start screen — you just see them differently now.',
    `PLAYER STATS — ${worldZones.length}/5 ZONES · ${projects.length} QUESTS · ${researchDocs.length} RESEARCH LABS · ${conceptDocs.length} CONCEPT NOTES`,
    'The story continues on the Continue screen. Or stay a while — the view is good.',
  ], { tag: 'ENDING' }),
  { id: 'elevator-down', x: 44, y: 6, label: 'ELEVATOR — PLAZA', zone: 'rooftop', doc: { kind: 'travel', to: 'plaza' } },

  // Agent Factory — concept notes (clearly not projects)
  { id: 'robot-langgraph', x: 36, y: 28, label: 'ORCHESTRATOR BOT', zone: 'agent-factory', doc: { kind: 'concept', id: 'concept-langgraph' } },
  { id: 'robot-rag', x: 42, y: 28, label: 'RETRIEVAL BOT', zone: 'agent-factory', doc: { kind: 'concept', id: 'concept-rag' } },
  { id: 'robot-mcp', x: 48, y: 28, label: 'TOOLBELT BOT', zone: 'agent-factory', doc: { kind: 'concept', id: 'concept-mcp' } },
  { id: 'factory-terminal', x: 51, y: 30, label: 'FACTORY TERMINAL', zone: 'agent-factory', doc: { kind: 'concept', id: 'concept-orchestrator' } },
  info('factory-sign', 52, 28, 'FACTORY SIGN', 'agent-factory', 'AGENT FACTORY — QUALITY CONTROL', [
    'Nothing ships without a grade. Agents here are scored by fact-checking, citation verification, bull-vs-bear analysis and historical backtesting.',
  ], { tag: 'CONCEPT' }),
  info('factory-hall', 42, 40, 'FACTORY HALL', 'agent-factory', 'AGENT FACTORY — OVERVIEW', [
    'The bots are concept notes, not products: they explain LangGraph, RAG, MCP and agent evaluation — the machinery behind the Equity Research System and the Research Agent.',
    'The two agent pods east of the hall are real projects: the Research Paper Digest and the CareerOS Job Finder. Their dossiers are full quests.',
  ], { tag: 'CONCEPT' }),

  { id: 'pod-digest', x: 54, y: 34, label: 'AGENT POD: RESEARCH DIGEST', zone: 'agent-factory', doc: { kind: 'quest', id: 'research-digest-agent' } },
  { id: 'pod-careeros', x: 58, y: 34, label: 'AGENT POD: CAREEROS', zone: 'agent-factory', doc: { kind: 'quest', id: 'careeros-job-finder' } },

  // The Arcade
  { id: 'cabinet-angrybirds', x: 6, y: 30, label: 'CABINET: ANGRY BIRDS CLONE', zone: 'arcade', doc: { kind: 'quest', id: 'angry-birds-clone' } },
  info('cabinet-lore', 10, 30, 'CABINET: HIGH SCORES', 'arcade', 'ARCADE — HIGH SCORE TABLE', [
    '1ST DANISH 999900 — FULL-STACK + RESEARCH BUILD',
    '2ND CPU 001250 — SIMULATED, DO NOT TRUST',
    '3RD BUG 000010 — STILL LISTED AS AN EMPLOYEE',
    'This cabinet is reserved for future playable experiments. Cabinet #3 is warming up for the next build.',
  ], { tag: 'ARCADE' }),
  info('cabinet-reserved', 14, 30, 'CABINET: OUT OF ORDER', 'arcade', 'CABINET #3 — NEXT BUILD LOADING', [
    'Out of order — on purpose. The next playable experiment is still in development.',
    'Until it ships, this cabinet runs the attract-mode loop. Everything already playable is in the Quest Log.',
  ], { tag: 'COMING SOON' }),
  info('token-machine', 20, 30, 'TOKEN MACHINE', 'arcade', 'TOKEN EXCHANGE', [
    `One coin = one more idea. There are ${coins.length} hidden coins scattered across this site — the HUD counter keeps score.`,
    'Insert coin? You already did, by visiting.',
  ], { tag: 'ARCADE' }),
];

/* ---------- Zones & spawn ---------- */

export interface ZoneRect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export const zoneRects: ZoneRect[] = [
  { id: 'neural-lab', x: 1, y: 12, w: 26, h: 11 },
  { id: 'build-district', x: 31, y: 10, w: 32, h: 13 },
  { id: 'rooftop', x: 17, y: 2, w: 30, h: 7 },
  { id: 'agent-factory', x: 33, y: 28, w: 30, h: 14 },
  { id: 'arcade', x: 1, y: 28, w: 25, h: 14 },
];

export const SPAWN = { x: 30 * TILE, y: 26 * TILE };

export const zoneEntrances: Record<string, { x: number; y: number }> = {
  'neural-lab': { x: 8 * TILE, y: 23 * TILE },
  'build-district': { x: 34 * TILE, y: 21 * TILE },
  'agent-factory': { x: 40 * TILE, y: 40 * TILE },
  arcade: { x: 10 * TILE, y: 31 * TILE },
  rooftop: { x: 30 * TILE, y: 4 * TILE },
};

export function zoneAtTile(tx: number, ty: number): string | null {
  for (const z of zoneRects) {
    if (tx >= z.x && tx < z.x + z.w && ty >= z.y && ty < z.y + z.h) return z.id;
  }
  return null;
}

export function zoneMeta(id: string) {
  return worldZones.find((z) => z.id === id);
}

export function interactableById(id: string) {
  return interactables.find((i) => i.id === id);
}

export function researchById(id: string) {
  return researchDocs.find((r) => r.id === id);
}

export function conceptById(id: string) {
  return conceptDocs.find((c) => c.id === id);
}

export { secretDoc };
