import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  achievements,
  coins,
  sectionMeta,
  personalInfo,
  projects,
  researchDocs,
  skills,
  socialLinks,
  terminalAliases,
  terminalCommands,
  timeline,
  worldZones,
} from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import SectionHeader from '../ui/SectionHeader';

interface Line {
  id: number;
  text: string;
  type: 'input' | 'output' | 'system' | 'error';
}

/** Everything the console is allowed to report about the current playthrough. */
interface TerminalState {
  level: number;
  levelCodename: string;
  score: number;
  skillsUnlocked: number;
  questsOpened: number;
  coinsCollected: number;
  zonesDiscovered: number;
  unlockedAchievements: string[];
}

const BANNER = `
  ██████╗ ███████╗██████╗ ██╗   ██╗ ██████╗ 
  ██╔══██╗██╔════╝██╔══██╗██║   ██║██╔════╝ 
  ██║  ██║█████╗  ██████╔╝██║   ██║██║  ███╗
  ██║  ██║██╔══╝  ██╔══██╗╚██╗ ██╔╝██║   ██║
  ██████╔╝███████╗██████╔╝ ╚████╔╝ ╚██████╔╝
  ╚═════╝ ╚══════╝╚═════╝   ╚═══╝   ╚═════╝ 
        PLAYER ONE DEBUG CONSOLE v2.0
`;

const HELP: [string, string][] = [
  ['about', 'who I am and what I work on'],
  ['skills', 'every skill node with its level'],
  ['stack', 'technologies used across the quests'],
  ['projects', 'all quests, XP and tech'],
  ['research', 'lab projects, guides and results'],
  ['timeline', 'education, research and roles'],
  ['stats', 'your progress through this site'],
  ['achievements', 'trophies and how to earn them'],
  ['resume', 'where the save file lives'],
  ['contact', 'email, site and socials'],
  ['clear', 'wipe the log'],
];

const pad = (s: string, n: number) => s.padEnd(n, ' ');

function wrap(text: string, width = 66): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (!line) line = word;
    else if ((line + ' ' + word).length <= width) line += ' ' + word;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function chunk(items: string[], perLine = 4, indent = '  '): string[] {
  const lines: string[] = [];
  for (let i = 0; i < items.length; i += perLine) {
    lines.push(indent + items.slice(i, i + perLine).join(' · '));
  }
  return lines;
}

function levenshtein(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

function closest(cmd: string): string | null {
  const candidates = [...terminalCommands, ...Object.keys(terminalAliases)];
  const best = candidates
    .map((c) => ({ c, d: levenshtein(cmd, c) }))
    .sort((x, y) => x.d - y.d)[0];
  return best && best.d <= 3 ? best.c : null;
}

type Result = { text: string; type: Line['type'] };
const out = (text: string): Result[] => [{ text, type: 'output' }];
const sys = (text: string): Result[] => [{ text, type: 'system' }];

function runCommand(raw: string, state: TerminalState): Result[] {
  const c = terminalAliases[raw] ?? raw;

  if (c === 'sudo hire me') {
    return [
      ...sys('ACCESS GRANTED. RECRUITER MODE ENABLED.'),
      ...out(`DIRECT LINE  ${personalInfo.email[0]}`),
      ...out(`SAVE FILE    ${personalInfo.resumeUrl}`),
      ...sys('PLAYER ONE IS OPEN TO OPPORTUNITIES. INSERT OFFER TO CONTINUE.'),
    ];
  }

  switch (c) {
    case 'help':
      return [
        ...out('COMMANDS'),
        ...out(HELP.map(([name, desc]) => `  ${pad(name, 14)}${desc}`).join('\n')),
        ...out(''),
        ...sys(`ALIASES: ${Object.keys(terminalAliases).join(', ')}`),
        ...sys('SOME COMMANDS ARE NOT IN THIS LIST.'),
      ];
    case 'about':
      return [
        ...out(`${personalInfo.fullName} — ${personalInfo.class}`),
        ...out(`${personalInfo.role} · ${personalInfo.location}`),
        ...out(personalInfo.taglines.join(' · ')),
        ...out(''),
        ...out(wrap(personalInfo.about.experience).join('\n')),
      ];
    case 'skills':
      return [
        ...out(`SKILL TREE — ${skills.length} NODES`),
        ...out(skills.map((s) => `  ${pad(s.name, 26)}${pad(`${s.years}y`, 5)}${s.projects.length ? s.projects.join(', ') : '—'}`).join('\n')),
      ];
    case 'stack':
      return [
        ...out(`TECH STACK — ${projects.length} QUESTS`),
        ...out(chunk([...new Set(projects.flatMap((p) => p.techStack))].sort(), 4).join('\n')),
      ];
    case 'projects':
      return [
        ...out(`QUESTS — ${projects.length} AVAILABLE`),
        ...out(projects.map((p) => `  [+${p.xp} XP] ${pad(p.title, 34)}${p.techStack.join('/')}`).join('\n')),
        ...sys('NOTHING IS LOCKED. EVERY DOSSIER IS OPEN.'),
      ];
    case 'research':
      return [
        ...out(`RESEARCH LAB — ${researchDocs.length} EXPERIMENTS`),
        ...out(
          researchDocs
            .map(
              (r) =>
                `  [${r.status === 'complete' ? 'CLEARED' : 'RUNNING'}] ${r.title}\n` +
                `  ${pad('', 10)}${r.role} · ${r.guide} · ${r.period}\n` +
                `  ${pad('', 10)}${r.highlight.value}`,
            )
            .join('\n'),
        ),
        ...sys('FULL LAB NOTES IN THE RESEARCH LAB SECTION, OR THE NEURAL LAB IN THE DEVVERSE.'),
      ];
    case 'timeline':
      return [
        ...out('CAMPAIGN LOG'),
        ...out(
          timeline
            .map((t) => `  ${pad(t.period, 18)}${t.title}\n  ${pad('', 18)}${t.organization}`)
            .join('\n'),
        ),
      ];
    case 'stats':
      return [
        ...out('PLAYER STATS'),
        ...out(`  SCORE            ${String(state.score).padStart(6, '0')}`),
        ...out(`  LEVEL            ${state.level} — ${state.levelCodename}`),
        ...out(`  SKILLS UNLOCKED  ${state.skillsUnlocked}/${skills.length}`),
        ...out(`  QUESTS OPENED    ${state.questsOpened}/${projects.length}`),
        ...out(`  COINS FOUND      ${state.coinsCollected}/${coins.length}`),
        ...out(`  ZONES FOUND      ${state.zonesDiscovered}/${worldZones.length}`),
        ...out(`  ACHIEVEMENTS     ${state.unlockedAchievements.length}/${achievements.length}`),
      ];
    case 'achievements':
      return [
        ...out('TROPHY CASE'),
        ...out(
          achievements
            .map((a) => `  ${state.unlockedAchievements.includes(a.id) ? '★' : '☆'} ${pad(a.title, 18)}${a.description}`)
            .join('\n'),
        ),
        ...sys(`${state.unlockedAchievements.length}/${achievements.length} UNLOCKED.`),
      ];
    case 'resume':
      return [
        ...out(`SAVE FILE — ${personalInfo.resumeUrl}`),
        ...sys('DOWNLOADABLE FROM CHARACTER SELECT, OR THE ROOFTOP TERMINAL IN THE DEVVERSE.'),
      ];
    case 'contact':
      return [
        ...out(`EMAIL  ${personalInfo.email[0]}`),
        ...out(`SITE   ${personalInfo.website}`),
        ...out(''),
        ...out(socialLinks.map((s) => `${pad(s.name, 10)}${s.url}`).join('\n')),
      ];
    default: {
      const hint = closest(c);
      return [
        { text: `COMMAND NOT FOUND: ${raw.toUpperCase()}`, type: 'error' },
        ...out(hint ? `DID YOU MEAN "${hint.toUpperCase()}"?` : 'TYPE "help" FOR THE COMMAND LIST.'),
      ];
    }
  }
}

export default function DebugConsole() {
  const {
    pushToast,
    unlockedAchievements,
    unlockAchievement,
    level,
    levelCodename,
    score,
    skillsUnlocked,
    questsOpened,
    coinsCollected,
    zonesDiscovered,
  } = useGame();
  const [lines, setLines] = useState<Line[]>([
    { id: 0, text: BANNER, type: 'system' },
    { id: 1, text: 'TYPE "help" TO LIST COMMANDS. HINT: THERE ARE SECRETS.', type: 'output' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const idRef = useRef(2);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // scroll only the log container — never the whole page
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const push = (newLines: Result[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: idRef.current++ })),
    ]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim().toLowerCase();
    if (!raw) return;
    push([{ text: `> ${input.trim()}`, type: 'input' }]);
    sound.play('click');
    if (!unlockedAchievements.includes('hacker')) unlockAchievement('hacker');

    if (raw === 'clear') {
      setLines([]);
    } else {
      push(
        runCommand(raw, {
          level,
          levelCodename,
          score,
          skillsUnlocked: skillsUnlocked.length,
          questsOpened: questsOpened.length,
          coinsCollected: coinsCollected.length,
          zonesDiscovered: zonesDiscovered.length,
          unlockedAchievements,
        }),
      );
    }

    if (raw === 'sudo hire me') pushToast('$', 'EASTER EGG', 'sudo hire me — access granted!');

    setHistory((h) => [raw, ...h]);
    setHistoryIdx(-1);
    setInput('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(historyIdx + 1, history.length - 1);
      if (idx >= 0) {
        setHistoryIdx(idx);
        setInput(history[idx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = historyIdx - 1;
      setHistoryIdx(idx);
      setInput(idx >= 0 ? history[idx] : '');
    }
  };

  const colorFor = (type: Line['type']) =>
    type === 'error' ? 'text-hot' : type === 'input' ? 'text-coin' : type === 'system' ? 'text-grape' : 'text-lime';

  return (
    <section id="terminal" className="relative flex min-h-screen flex-col items-center px-4 py-24" aria-label="Debug console">
      <SectionHeader
        id="terminal"
        level={sectionMeta('terminal').level}
        codename={sectionMeta('terminal').codename}
        title="DEBUG CONSOLE"
        subtitle="A working terminal with real commands. Up-arrow recalls history. Yes, there are secrets."
        accent="var(--color-sky)"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="pixel-border scanlines crt-flicker relative w-full max-w-3xl bg-ink p-4 pt-10 md:p-6 md:pt-12"
      >
        <div className="absolute -top-3 left-4 flex items-center gap-2 bg-ink px-2">
          <span className="h-3 w-3 rounded-full border-2 border-cream bg-hot" />
          <span className="h-3 w-3 rounded-full border-2 border-cream bg-coin" />
          <span className="h-3 w-3 rounded-full border-2 border-cream bg-lime" />
          <span className="font-pixel text-[8px] text-cream">CMD.EXE</span>
        </div>

        <div
          ref={logRef}
          onClick={() => inputRef.current?.focus()}
          className="h-72 overflow-y-auto overscroll-contain font-mono text-xs leading-5 md:text-[13px]"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {lines.map((line) => (
            <pre key={line.id} className={`whitespace-pre-wrap ${colorFor(line.type)}`}>
              {line.text}
            </pre>
          ))}
        </div>

        <form onSubmit={submit} className="mt-3 flex items-center gap-2 border-t-2 border-cream/20 pt-3">
          <span className="font-mono text-sm text-coin">&gt;</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Console input"
            spellCheck={false}
            autoComplete="off"
            className="flex-1 bg-transparent font-mono text-base text-cream caret-coin outline-none placeholder:text-cream/30 md:text-sm"
            placeholder="type a command..."
          />
          <button type="submit" className="pixel-border-sm bg-lime px-2 py-1 font-pixel text-[8px] text-ink">
            RUN
          </button>
        </form>
      </motion.div>

      <div className="mt-5 flex w-full max-w-3xl flex-wrap gap-2">
        {terminalCommands.filter((c) => c !== 'clear').map((cmd) => (
          <button
            key={cmd}
            onClick={() => { setInput(cmd); inputRef.current?.focus(); }}
            onMouseEnter={() => sound.play('hover')}
            className="pixel-border-sm bg-paper px-2 py-1 font-mono text-[11px] text-ink transition-transform hover:-translate-y-0.5"
          >
            {cmd}
          </button>
        ))}
      </div>
    </section>
  );
}