import { useState } from 'react';
import { motion } from 'framer-motion';
import { navLinks, projects } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import SectionHeader from '../ui/SectionHeader';
import TiltCard from '../ui/TiltCard';
import DossierModal from '../ui/DossierModal';
import { questViews } from '../ui/dossierViews';

const DIFF_COLORS = ['', 'var(--color-lime)', 'var(--color-sky)', 'var(--color-coin)', 'var(--color-hot)', 'var(--color-grape)'];

function Difficulty({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`Difficulty ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="block h-2.5 w-2.5 border-2 border-ink"
          style={{ background: i <= value ? DIFF_COLORS[value] : 'transparent' }}
        />
      ))}
      <span className="ml-1.5 font-pixel text-[8px] text-ink-soft">{value}/5</span>
    </span>
  );
}

function QuestCard({ index, onOpen }: { index: number; onOpen: () => void }) {
  const quest = projects[index];
  return (
    <TiltCard>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4 }}
        className="pixel-border flex h-full flex-col bg-cream"
      >
        <div className="flex items-center justify-between border-b-[3px] border-ink bg-paper px-4 py-2">
          <span className="font-pixel text-[8px] text-hot">QUEST {String(index + 1).padStart(2, '0')}</span>
          <Difficulty value={quest.difficulty} />
        </div>

        <div className="relative h-40 overflow-hidden border-b-[3px] border-ink">
          <img
            src={quest.image}
            alt={`${quest.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ imageRendering: 'pixelated' }}
          />
          <div className="stripes absolute inset-0" aria-hidden="true" />
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="font-pixel text-[11px] leading-relaxed text-ink">{quest.title.toUpperCase()}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{quest.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {quest.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="pixel-border-sm bg-grape px-1.5 py-1 font-mono text-[10px] font-bold text-cream">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="font-pixel text-[8px] text-ink-soft">+{quest.xp} XP</span>
            <button
              onClick={onOpen}
              onMouseEnter={() => sound.play('hover')}
              className="pixel-border-sm bg-hot px-3 py-2 font-pixel text-[8px] text-cream transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              OPEN DOSSIER ▶
            </button>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
}

export default function QuestLog() {
  const { questsOpened, openQuest } = useGame();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = (i: number) => {
    openQuest(projects[i].id);
    setOpenIndex(i);
  };

  return (
    <section id="projects" className="relative flex min-h-screen flex-col items-center px-4 py-24" aria-label="Quest log">
      <SectionHeader
        level={navLinks[3].level}
        codename={navLinks[3].codename}
        title="QUEST LOG"
        subtitle="Every project in one place. Dossiers include the problem, my role, the architecture, the boss fight, and the loot."
        accent="var(--color-blue)"
      />

      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        <span className="pixel-border-sm bg-coin px-3 py-1.5 font-pixel text-[9px] text-ink">
          DOSSIERS OPENED {questsOpened.length}/{projects.length}
        </span>
        <span className="pixel-border-sm bg-paper px-3 py-1.5 font-pixel text-[9px] text-ink-soft">
          ALL PROJECTS VISIBLE — NO LOCKED CONTENT
        </span>
      </div>

      <div className="grid w-full max-w-7xl gap-7 sm:grid-cols-2 xl:grid-cols-4">
        {projects.map((quest, i) => (
          <QuestCard key={quest.id} index={i} onOpen={() => open(i)} />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => { sound.play('click'); scrollToSection('devverse'); }}
          className="pixel-border bg-grape px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
        >
          EXPLORE THESE IN THE DEVVERSE ▶
        </button>
        <button
          onClick={() => { sound.play('click'); scrollToSection('terminal'); }}
          className="pixel-border bg-blue px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
        >
          NEXT LEVEL ▶
        </button>
      </div>

      <DossierModal
        doc={openIndex !== null ? questViews[openIndex] : null}
        onClose={() => setOpenIndex(null)}
        onNavigate={openIndex !== null ? (dir) => open((openIndex + dir + projects.length) % projects.length) : undefined}
        navLabel={openIndex !== null ? `${openIndex + 1}/${projects.length}` : undefined}
      />
    </section>
  );
}
