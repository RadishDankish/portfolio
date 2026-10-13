import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skills, navLinks, type SkillNode } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import SectionHeader from '../ui/SectionHeader';

const CATEGORIES: { key: SkillNode['category']; color: string; icon: string }[] = [
  { key: 'WEB DEV', color: 'var(--color-hot)', icon: '▤' },
  { key: 'ML & DL', color: 'var(--color-grape)', icon: '▣' },
  { key: 'GEN / AGENTIC AI', color: 'var(--color-blue)', icon: '▥' },
  { key: 'TOOLS', color: 'var(--color-lime)', icon: '▦' },
];

export default function SkillTreeSection() {
  const { skillsUnlocked, unlockSkill } = useGame();
  const [selected, setSelected] = useState<SkillNode | null>(null);

  const grouped = useMemo(
    () => CATEGORIES.map((cat) => ({ ...cat, nodes: skills.filter((s) => s.category === cat.key) })),
    [],
  );

  const isUnlocked = (id: string) => skillsUnlocked.includes(id);

  const handleClick = (node: SkillNode) => {
    const prereqMet = !node.requires || node.requires.every(isUnlocked);
    if (!prereqMet) {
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

  const lockedCount = skills.length - skillsUnlocked.length;

  return (
    <section
      id="skills"
      className="relative flex min-h-screen flex-col items-center px-4 py-24"
      aria-label="Skill tree"
    >
      <SectionHeader
        id="skills"
        level={navLinks[2].level}
        codename={navLinks[2].codename}
        title="SKILL TREE"
        subtitle="Click skills to unlock them. Some require prerequisites — just like the real thing."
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

            {/* vertical chain line */}
            <div
              className="absolute top-12 bottom-8 left-1/2 w-[3px] -translate-x-1/2"
              style={{ background: 'repeating-linear-gradient(180deg, var(--color-ink) 0px, var(--color-ink) 6px, transparent 6px, transparent 12px)' }}
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-5">
              {cat.nodes.map((node) => {
                const unlocked = isUnlocked(node.id);
                const prereqMet = !node.requires || node.requires.every(isUnlocked);
                const locked = !prereqMet && !unlocked;
                const isSelected = selected?.id === node.id;

                return (
                  <motion.button
                    key={node.id}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleClick(node)}
                    onMouseEnter={() => sound.play('hover')}
                    className={`relative z-10 flex items-center gap-3 border-[3px] border-ink p-3 text-left transition-transform hover:-translate-y-1 ${
                      isSelected ? 'bg-coin' : unlocked ? 'bg-cream' : locked ? 'bg-paper' : 'bg-cream'
                    } ${locked ? 'opacity-60' : ''}`}
                    style={{ boxShadow: '4px 4px 0 var(--color-ink)' }}
                    aria-label={`Skill ${node.name}, ${unlocked ? 'unlocked' : locked ? 'locked' : 'available'}`}
                  >
                    <span
                      className="pixel-border-sm flex h-11 w-11 shrink-0 items-center justify-center font-pixel text-[9px]"
                      style={{
                        background: unlocked ? node.color : 'var(--color-ink)',
                        color: node.id === 'github' || node.id === 'coin' ? 'var(--color-cream)' : unlocked ? 'var(--color-cream)' : 'var(--color-coin)',
                      }}
                    >
                      {locked ? '×' : node.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0">
                      <span className="font-pixel block text-[9px] text-ink">{node.name}</span>
                      <span className="mt-1 block font-mono text-[11px] text-ink-soft">
                        {unlocked ? `LV ${node.level} ${'▮'.repeat(Math.round(node.proficiency / 25))}` : locked ? `LOCKED — REQ: ${node.requires?.join(', ').toUpperCase()}` : `LV ${node.level} — CLICK TO UNLOCK`}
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
                    {selected.category} · {selected.years} YEARS XP · LV {selected.level}
                  </p>
                  <div className="mt-3 h-4 w-48 border-2 border-cream p-[2px]">
                    <div className="xp-fill h-full" style={{ width: `${selected.proficiency}%` }} />
                  </div>
                  <p className="mt-3 font-mono text-xs text-cream/70">
                    USED IN: {selected.projects.length ? selected.projects.join(' · ') : 'TOP SECRET'}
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
                ▶ SELECT A SKILL NODE TO INSPECT ITS STATS
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
