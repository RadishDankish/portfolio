import { useState } from 'react';
import { motion } from 'framer-motion';
import { researchDocs, sectionMeta, type ResearchDoc } from '../../data/portfolio';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import SectionHeader from '../ui/SectionHeader';
import TiltCard from '../ui/TiltCard';
import DossierModal from '../ui/DossierModal';
import { researchView } from '../ui/dossierViews';

const STATUS: Record<ResearchDoc['status'], { label: string; bg: string; text: string; blink: boolean }> = {
  complete: { label: '✔ CLEARED', bg: 'var(--color-lime)', text: 'var(--color-ink)', blink: false },
  ongoing: { label: '● IN PROGRESS', bg: 'var(--color-coin)', text: 'var(--color-ink)', blink: true },
};

function ExperimentCard({ doc, index, onOpen }: { doc: ResearchDoc; index: number; onOpen: () => void }) {
  const status = STATUS[doc.status];
  return (
    <TiltCard>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        className="pixel-border flex h-full flex-col bg-cream"
      >
        <div className="flex items-center justify-between border-b-[3px] border-ink bg-paper px-4 py-2">
          <span className="font-pixel text-[8px] text-blue">EXPERIMENT {String(index + 1).padStart(2, '0')}</span>
          <span
            className={`pixel-border-sm px-1.5 py-1 font-pixel text-[7px] ${status.blink ? 'blink' : ''}`}
            style={{ background: status.bg, color: status.text }}
          >
            {status.label}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-mono text-xs font-bold text-hot">{doc.role}</p>
          <h3 className="font-pixel mt-2 text-[11px] leading-relaxed text-ink">{doc.title.toUpperCase()}</h3>
          <p className="mt-2 font-mono text-[11px] text-ink-soft">
            Guide: {doc.guide} · {doc.period}
          </p>

          <div className="pixel-border-sm mt-4 bg-ink px-3 py-3">
            <p className="font-pixel text-[10px] leading-relaxed text-lime">{doc.highlight.value}</p>
            <p className="mt-1.5 font-mono text-[10px] leading-snug text-cream/80">{doc.highlight.label}</p>
          </div>

          <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{doc.problem}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {doc.techStack.map((tech) => (
              <span key={tech} className="pixel-border-sm bg-blue px-1.5 py-1 font-mono text-[10px] font-bold text-cream">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <button
              onClick={onOpen}
              onMouseEnter={() => sound.play('hover')}
              className="pixel-border-sm bg-blue px-3 py-2 font-pixel text-[8px] text-cream transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              OPEN LAB NOTES ▶
            </button>
          </div>
        </div>
      </motion.article>
    </TiltCard>
  );
}

export default function ResearchLab() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const meta = sectionMeta('research');
  const guides = new Set(researchDocs.map((d) => d.guide)).size;
  const cleared = researchDocs.filter((d) => d.status === 'complete').length;
  const ongoing = researchDocs.length - cleared;

  const open = (i: number) => {
    sound.play('click');
    setOpenIndex(i);
  };

  return (
    <section id="research" className="relative flex min-h-screen flex-col items-center px-4 py-24" aria-label="Research lab">
      <SectionHeader
        level={meta.level}
        codename={meta.codename}
        title="RESEARCH LAB"
        subtitle="Undergraduate research at IIIT Delhi — computational neuroscience, generative models standing in for physics simulators, and applied computer vision."
        accent="var(--color-blue)"
      />

      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        <span className="pixel-border-sm bg-blue px-3 py-1.5 font-pixel text-[9px] text-cream">
          {researchDocs.length} LAB PROJECTS
        </span>
        <span className="pixel-border-sm bg-coin px-3 py-1.5 font-pixel text-[9px] text-ink">
          {guides} FACULTY GUIDES
        </span>
        <span className="pixel-border-sm bg-paper px-3 py-1.5 font-pixel text-[9px] text-ink-soft">
          {cleared} CLEARED · {ongoing} IN PROGRESS
        </span>
      </div>

      <div className="grid w-full max-w-6xl gap-7 md:grid-cols-2 lg:grid-cols-3">
        {researchDocs.map((doc, i) => (
          <ExperimentCard key={doc.id} doc={doc} index={i} onOpen={() => open(i)} />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => { sound.play('click'); scrollToSection('devverse'); }}
          className="pixel-border bg-blue px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
        >
          VISIT THE NEURAL LAB IN THE DEVVERSE ▶
        </button>
      </div>

      <DossierModal
        doc={openIndex !== null ? researchView(researchDocs[openIndex].id) : null}
        onClose={() => setOpenIndex(null)}
        onNavigate={openIndex !== null ? (dir) => setOpenIndex((openIndex + dir + researchDocs.length) % researchDocs.length) : undefined}
        navLabel={openIndex !== null ? `${openIndex + 1}/${researchDocs.length}` : undefined}
      />
    </section>
  );
}
