import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skills, sectionMeta, type SkillNode } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import SectionHeader from '../ui/SectionHeader';

const CATEGORIES: { key: SkillNode['category']; color: string; icon: string }[] = [
  { key: 'WEB DEV', color: 'var(--color-hot)', icon: '▤' },
  { key: 'ML & DL', color: 'var(--color-grape)', icon: '▣' },
  { key: 'GEN AI', color: 'var(--color-blue)', icon: '▥' },
  { key: 'TOOLS', color: 'var(--color-lime)', icon: '▦' },
];

/** Compact, unique badge labels so no two nodes share a glyph. */
const SHORT: Record<string, string> = {
  htmlcss: 'HT',
  javascript: 'JS',
  react: 'RE',
  tailwind: 'TW',
  nodejs: 'ND',
  express: 'EX',
  mongodb: 'MG',
  jwt: 'JWT',
  restapi: 'API',
  socketio: 'IO',
  sql: 'SQL',
  fastapi: 'FA',
  rnn: 'RNN',
  computer_vision: 'CV',
  diffusion: 'DIF',
  llm_apis: 'API',
  embeddings: 'EMB',
  vector_db: 'VDB',
  llm_eval: 'EVL',
  python: 'PY',
  numpy_pandas: 'NP',
  pytorch: 'PT',
  cnn: 'CNN',
  transformers: 'TR',
  quantization: 'QT',
  lora_qlora: 'LQ',
  mixed_precision: 'MP',
  langchain: 'LC',
  langgraph: 'LG',
  huggingface: 'HF',
  rag: 'RAG',
  react_agent: 'RA',
  mcp: 'MCP',
  dsa: 'DSA',
  git_github: 'GIT',
  cpp: 'C++',
};

/** Pick a readable text colour for the coloured skill badge. */
function badgeText(hex: string) {
  const h = hex.replace('#', '');
  if (h.length !== 6) return 'var(--color-cream)';
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? 'var(--color-ink)' : 'var(--color-cream)';
}

export default function SkillTreeSection() {
  const { skillsUnlocked, unlockSkill } = useGame();
  const [selected, setSelected] = useState<SkillNode | null>(null);

  const byId = useMemo(() => new Map(skills.map((s) => [s.id, s])), []);
  const nameById = useMemo(() => new Map(skills.map((s) => [s.id, s.name])), []);

  /** Dependency depth: roots are 0, each child is one step past its deepest prerequisite. */
  const depth = useMemo(() => {
    const memo = new Map<string, number>();
    const resolve = (id: string, stack: Set<string>): number => {
      const cached = memo.get(id);
      if (cached !== undefined) return cached;
      if (stack.has(id)) return 0; // defensive cycle guard
      const node = byId.get(id);
      if (!node?.requires?.length) {
        memo.set(id, 0);
        return 0;
      }
      stack.add(id);
      const value = 1 + Math.max(...node.requires.map((req) => resolve(req, stack)));
      stack.delete(id);
      memo.set(id, value);
      return value;
    };
    skills.forEach((s) => resolve(s.id, new Set()));
    return memo;
  }, [byId]);

  /** Nodes are ordered so every prerequisite appears above the skill it unlocks. */
  const grouped = useMemo(
    () =>
      CATEGORIES.map((cat) => {
        const nodes = skills
          .map((skill, index) => ({ skill, index }))
          .filter(({ skill }) => skill.category === cat.key)
          .sort(
            (a, b) =>
              (depth.get(a.skill.id) ?? 0) - (depth.get(b.skill.id) ?? 0) || a.index - b.index,
          )
          .map(({ skill }) => skill);
        return { ...cat, nodes };
      }),
    [depth],
  );

  const isUnlocked = (id: string) => skillsUnlocked.includes(id);

  const prerequisiteNames = (node: SkillNode) =>
    (node.requires ?? []).map((id) => nameById.get(id) ?? id).join(' + ');

  const unlocksNext = (node: SkillNode) =>
    skills.filter((s) => s.requires?.includes(node.id)).map((s) => s.name);

  const handleClick = (node: SkillNode) => {
    const missing = (node.requires ?? []).filter((req) => !isUnlocked(req));
    if (missing.length > 0) {
      sound.play('error');
      setSelected(node);
      return;
    }
    if (!isUnlocked(node.id)) {
      unlockSkill(node.id);
    } else {
      sound.play('select');
    }
    setSelected(node);
  };

  const lockedCount = skills.filter((s) => !isUnlocked(s.id)).length;

  return (
    <section
      id="skills"
      className="relative flex min-h-screen flex-col items-center px-4 py-24"
      aria-label="Skill tree"
    >
      <SectionHeader
        id="skills"
        level={sectionMeta('skills').level}
        codename={sectionMeta('skills').codename}
        title="SKILL TREE"
        subtitle="Every node is wired to the skill that unlocks it. Unlock prerequisites first — just like the real thing."
        accent="var(--color-grape)"
      />

      <div className="mb-6 flex items-center gap-3">
        <span className="pixel-border-sm bg-paper px-3 py-1.5 font-pixel text-[9px] text-ink">
          UNLOCKED {skillsUnlocked.length}/{skills.length}
        </span>
        <span className="pixel-border-sm bg-cream px-3 py-1.5 font-pixel text-[9px] text-ink-soft">
          LOCKED {lockedCount}
        </span>
      </div>

      {/* Tree */}
      <div className="grid w-full max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
        {grouped.map((cat) => (
          <div key={cat.key} className="pixel-border relative bg-paper p-4 pt-10">
            <div
              className="absolute -top-3 left-4 flex items-center gap-1.5 px-2 py-0.5"
              style={{ background: 'var(--color-paper)' }}
            >
              <span className="font-pixel text-[9px]" style={{ color: cat.color }}>{cat.icon}</span>
              <span className="font-pixel text-[8px] text-ink">{cat.key}</span>
            </div>

            <div className="relative flex flex-col gap-4">
              {cat.nodes.map((node) => {
                const unlocked = isUnlocked(node.id);
                const missing = (node.requires ?? []).filter((req) => !isUnlocked(req));
                const locked = !unlocked && missing.length > 0;
                const ready = !unlocked && !locked;
                const isSelected = selected?.id === node.id;
                const reqText = prerequisiteNames(node);

                return (
                  <motion.button
                    key={node.id}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleClick(node)}
                    onMouseEnter={() => sound.play('hover')}
                    className={`relative z-10 flex w-full items-start gap-3 border-[3px] border-ink p-3 text-left transition-transform hover:-translate-y-1 ${
                      isSelected ? 'bg-coin' : unlocked ? 'bg-cream' : 'bg-paper'
                    } ${locked ? 'opacity-70' : ''}`}
                    style={{ boxShadow: '4px 4px 0 var(--color-ink)' }}
                    aria-label={`Skill ${node.name}, ${
                      unlocked ? 'unlocked' : locked ? `locked, requires ${reqText}` : 'available to unlock'
                    }`}
                  >
                    <span
                      className="pixel-border-sm flex h-11 w-11 shrink-0 items-center justify-center font-pixel text-[9px]"
                      style={{
                        background: unlocked ? node.color : 'var(--color-ink)',
                        color: unlocked ? badgeText(node.color) : 'var(--color-coin)',
                      }}
                    >
                      {SHORT[node.id] ?? node.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-pixel block text-[9px] text-ink">{node.name}</span>
                      <span className="mt-1 block font-mono text-[10px] text-ink-soft">
                        {unlocked
                          ? `${node.years}Y XP${node.projects.length ? ` · ${node.projects.length} ${node.projects.length === 1 ? 'PROJECT' : 'PROJECTS'}` : ''}`
                          : ready
                            ? `${node.years}Y XP · READY`
                            : 'LOCKED'}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Detail panel */}
      <div className="mt-8 w-full max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected?.id ?? 'empty'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pixel-border scanlines relative bg-ink p-6 pt-9"
          >
            <div className="absolute -top-3 left-4 bg-ink px-2 font-pixel text-[8px] text-coin">
              SKILL INSPECTOR
            </div>
            {selected ? (
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-pixel text-sm text-cream">{selected.name}</p>
                  <p className="mt-2 font-mono text-xs text-sky">
                    {selected.category} · {selected.years} {selected.years === 1 ? 'YEAR' : 'YEARS'} XP
                  </p>
                  {selected.projects.length > 0 && (
                    <p className="mt-3 font-mono text-xs text-cream/70">USED IN: {selected.projects.join(' · ')}</p>
                  )}
                  <p className={`${selected.projects.length ? 'mt-2' : 'mt-3'} font-mono text-xs text-cream/70`}>
                    REQUIRES:{' '}
                    {selected.requires?.length
                      ? selected.requires
                          .map((id) => `${isUnlocked(id) ? '✓' : '✗'} ${nameById.get(id) ?? id}`)
                          .join(' · ')
                      : '◆ ROOT SKILL'}
                  </p>
                  <p className="mt-2 font-mono text-xs text-cream/70">
                    UNLOCKS NEXT:{' '}
                    {unlocksNext(selected).length ? unlocksNext(selected).join(' · ') : 'NOTHING YET'}
                  </p>
                </div>
                <div className="shrink-0">
                  {isUnlocked(selected.id) ? (
                    <span className="pixel-border bg-lime px-3 py-2 font-pixel text-[9px] text-ink">UNLOCKED ✓</span>
                  ) : (
                    <span className="pixel-border bg-hot px-3 py-2 font-pixel text-[9px] text-cream">LOCKED — UNLOCK PREREQS</span>
                  )}
                </div>
              </div>
            ) : (
              <p className="font-pixel text-[10px] text-cream/70">
                ▶ SELECT A SKILL NODE TO INSPECT ITS STATS AND WIRING
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
