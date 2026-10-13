import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { navLinks, personalInfo, projects, skills, socialLinks, terminalCommands } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import SectionHeader from '../ui/SectionHeader';

interface Line {
  id: number;
  text: string;
  type: 'input' | 'output' | 'system' | 'error';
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

function runCommand(cmd: string): { text: string; type: Line['type'] }[] {
  const c = cmd.trim().toLowerCase();
  switch (c) {
    case 'help':
      return [{ text: 'AVAILABLE COMMANDS: ' + terminalCommands.join(' · '), type: 'output' }];
    case 'whoami':
      return [
        { text: `${personalInfo.fullName} — ${personalInfo.class}`, type: 'output' },
        { text: `${personalInfo.role} · ${personalInfo.location}`, type: 'output' },
      ];
    case 'skills':
      return [
        { text: skills.map((s) => `${s.name} (LV ${s.level})`).join(' · '), type: 'output' },
      ];
    case 'projects':
      return [
        ...projects.map((p) => ({
          text: `[+${p.xp} XP] ${p.title} [${p.techStack.join('/')}]`,
          type: 'output' as const,
        })),
        { text: `${projects.length} QUESTS CLEARED.`, type: 'system' },
      ];
    case 'resume':
      return [{ text: `SAVE FILE LOCATION: ${personalInfo.resumeUrl}`, type: 'output' }];
    case 'socials':
      return [{ text: socialLinks.map((s) => `${s.name}: ${s.url}`).join('\n'), type: 'output' }];
    case 'contact':
      return [
        { text: `CARRIER PIGEON FREQ: ${personalInfo.email[0]}`, type: 'output' },
        { text: `GUILD HALL: ${personalInfo.website}`, type: 'output' },
      ];
    case 'sudo hire me':
      return [
        { text: 'ACCESS GRANTED.', type: 'system' },
        { text: 'ACHIEVEMENT UNLOCKED: OFFER ACCEPTED (05/2026)', type: 'system' },
      ];
    default:
      return [{ text: `COMMAND NOT FOUND: ${cmd.toUpperCase()} — TYPE "help"`, type: 'error' }];
  }
}

export default function DebugConsole() {
  const { pushToast, unlockedAchievements, unlockAchievement } = useGame();
  const [lines, setLines] = useState<Line[]>([
    { id: 0, text: BANNER, type: 'system' },
    { id: 1, text: 'TYPE "help" TO LIST COMMANDS. HINT: TRY "sudo hire me".', type: 'output' },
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

  const push = (newLines: { text: string; type: Line['type'] }[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: idRef.current++ })),
    ]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input;
    if (!cmd.trim()) return;
    push([{ text: `> ${cmd}`, type: 'input' }]);
    sound.play('click');
    if (!unlockedAchievements.includes('hacker')) unlockAchievement('hacker');
    if (cmd.trim().toLowerCase() === 'clear') {
      setLines([]);
    } else {
      push(runCommand(cmd));
    }
    if (cmd.trim().toLowerCase() === 'sudo hire me') {
      pushToast('$', 'EASTER EGG', 'sudo hire me — access granted!');
    }
    setHistory((h) => [cmd, ...h]);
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
        level={navLinks[6].level}
        codename={navLinks[6].codename}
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

      {/* Side quests — personal research interests, kept out of the hero stats */}
      <div className="pixel-border mt-6 w-full max-w-3xl bg-paper px-4 py-3">
        <p className="font-pixel text-[8px] text-grape">SIDE QUESTS</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {personalInfo.about.interests.map((item) => (
            <span
              key={item}
              onMouseEnter={() => sound.play('hover')}
              className="pixel-border-sm bg-cream px-2 py-1 font-mono text-[11px] font-bold text-ink"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
