import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DocView } from './dossierViews';

interface Props {
  doc: DocView | null;
  onClose: () => void;
  onNavigate?: (dir: -1 | 1) => void;
  navLabel?: string;
}

const KIND_META: Record<DocView['kind'], { label: string; color: string }> = {
  quest: { label: 'QUEST DOSSIER', color: 'var(--color-hot)' },
  research: { label: 'RESEARCH DOSSIER', color: 'var(--color-blue)' },
  concept: { label: 'CONCEPT NOTE', color: 'var(--color-grape)' },
  secret: { label: 'CLASSIFIED', color: 'var(--color-coin)' },
  info: { label: 'TERMINAL', color: 'var(--color-lime)' },
};

function Section({ label, children, color }: { label: string; children: ReactNode; color: string }) {
  return (
    <section className="mt-5">
      <h4 className="font-pixel mb-2 text-[8px]" style={{ color }}>
        {label}
      </h4>
      <div className="text-sm leading-relaxed text-ink">{children}</div>
    </section>
  );
}

function Bullets({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm text-ink">
          <span className="font-pixel text-[8px]" style={{ color }}>
            ◆
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Links({ links }: { links: { label: string; url: string; kind: string }[] }) {
  if (!links.length) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((l) => (
        <a
          key={l.label + l.url}
          href={l.url}
          target="_blank"
          rel="noreferrer"
          download={l.kind === 'doc' ? '' : undefined}
          className="pixel-border bg-ink px-4 py-2.5 font-pixel text-[8px] text-cream transition-transform hover:-translate-y-1"
        >
          {l.label.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

function Body({ doc }: { doc: DocView }) {
  switch (doc.kind) {
    case 'quest':
      return (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1" aria-label={`Difficulty ${doc.difficulty} of 5`}>
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="block h-2.5 w-2.5 border-2 border-ink"
                  style={{ background: i <= doc.difficulty ? 'var(--color-hot)' : 'transparent' }}
                />
              ))}
            </span>
            <span className="font-pixel text-[8px] text-ink-soft">+{doc.xp} XP</span>
            <span className="flex flex-wrap gap-1.5">
              {doc.techStack.map((t) => (
                <span key={t} className="pixel-border-sm bg-grape px-1.5 py-1 font-mono text-[10px] font-bold text-cream">
                  {t}
                </span>
              ))}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">{doc.summary}</p>
          <div className="mt-5 border-[3px] border-ink">
            <img src={doc.image} alt={`${doc.title} screenshot`} className="block w-full" style={{ imageRendering: 'pixelated' }} />
          </div>
          <Section label="PROBLEM & MOTIVATION" color="var(--color-hot)">{doc.problem}</Section>
          <Section label="APPROACH" color="var(--color-blue)">{doc.approach}</Section>
          {doc.architecture && (
            <Section label="ARCHITECTURE" color="var(--color-grape)">{doc.architecture}</Section>
          )}
          <Section label="MY CONTRIBUTIONS" color="var(--color-lime)">
            <Bullets items={doc.contributions} color="var(--color-lime)" />
          </Section>
          {doc.results && <Section label="RESULTS" color="var(--color-coin)">{doc.results}</Section>}
          <div className="pixel-border mt-6 bg-grape p-4">
            <p className="font-pixel text-[8px] text-coin">{doc.boss.title.toUpperCase()}</p>
            <p className="mt-2 text-sm leading-relaxed text-cream">{doc.boss.description}</p>
          </div>
          <Section label="LOOT ACQUIRED" color="var(--color-coin)">
            <Bullets items={doc.learnings} color="var(--color-coin)" />
          </Section>
          <Links links={doc.links} />
        </>
      );
    case 'research':
      return (
        <>
          <p className="mt-3 font-mono text-xs font-bold text-hot">{doc.subtitle}</p>
          <p className="mt-0.5 font-mono text-[11px] text-ink-soft">{doc.period}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {doc.techStack.map((t) => (
              <span key={t} className="pixel-border-sm bg-blue px-1.5 py-1 font-mono text-[10px] font-bold text-cream">
                {t}
              </span>
            ))}
          </div>
          <Section label="PROBLEM" color="var(--color-hot)">{doc.problem}</Section>
          <Section label="APPROACH" color="var(--color-blue)">{doc.approach}</Section>
          <Section label="ARCHITECTURE" color="var(--color-grape)">{doc.architecture}</Section>
          <Section label="RESULTS" color="var(--color-coin)">{doc.results}</Section>
          <Section label="MY CONTRIBUTIONS" color="var(--color-lime)">
            <Bullets items={doc.contributions} color="var(--color-lime)" />
          </Section>
          <Links links={doc.links} />
        </>
      );
    case 'concept':
      return (
        <>
          <span className="pixel-border-sm mt-4 inline-block bg-grape px-2 py-1 font-pixel text-[7px] text-cream">
            {doc.note}
          </span>
          <p className="mt-4 text-sm leading-relaxed text-ink">{doc.detail}</p>
          <Section label="USED IN" color="var(--color-lime)">
            <Bullets items={doc.usedIn} color="var(--color-lime)" />
          </Section>
        </>
      );
    case 'secret':
      return (
        <>
          <p className="font-pixel mt-4 text-[8px] text-coin">{doc.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink">{doc.body}</p>
          <div className="pixel-border mt-4 bg-ink p-5">
            <p className="font-mono text-sm text-lime">{doc.quote}</p>
          </div>
          <div className="pixel-border mt-4 bg-paper p-4">
            <p className="font-pixel mb-2 text-[8px] text-hot">PLACEHOLDER — AWAITING CONTENT</p>
            <p className="text-sm leading-relaxed text-ink-soft">{doc.placeholder}</p>
          </div>
          <Section label="DEV JOKE CHEST" color="var(--color-grape)">
            <Bullets items={doc.devJokes} color="var(--color-coin)" />
          </Section>
        </>
      );
    case 'info':
      return (
        <>
          <div className="mt-4 flex flex-col gap-3">
            {doc.lines.map((line, i) => (
              <p key={i} className="text-sm leading-relaxed text-ink">
                {line.startsWith('HINT LOG') || line.startsWith('[') ? (
                  <span className="text-hot">{line}</span>
                ) : (
                  line
                )}
              </p>
            ))}
          </div>
          {doc.links && <Links links={doc.links} />}
        </>
      );
  }
}

export default function DossierModal({ doc, onClose, onNavigate, navLabel }: Props) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onNavigate) onNavigate(-1);
      if (e.key === 'ArrowRight' && onNavigate) onNavigate(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, onClose, onNavigate]);

  const meta = doc ? KIND_META[doc.kind] : null;

  return (
    <AnimatePresence>
      {doc && meta && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto overscroll-contain bg-ink/70 p-4 sm:items-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={doc.title}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <motion.div
            initial={{ scale: 0.85, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="pixel-border scanlines relative my-auto max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain bg-cream"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b-[3px] border-ink bg-cream px-6 py-2.5 md:px-8">
              <span className="font-pixel text-[8px]" style={{ color: meta.color }}>
                {meta.label}
              </span>
              <div className="flex items-center gap-2">
                {onNavigate && (
                  <>
                    <button
                      onClick={() => onNavigate(-1)}
                      className="pixel-border-sm bg-paper px-2 py-0.5 font-pixel text-[8px] text-ink"
                      aria-label="Previous dossier"
                    >
                      ←
                    </button>
                    {navLabel && <span className="font-pixel text-[8px] text-ink-soft">{navLabel}</span>}
                    <button
                      onClick={() => onNavigate(1)}
                      className="pixel-border-sm bg-paper px-2 py-0.5 font-pixel text-[8px] text-ink"
                      aria-label="Next dossier"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  onClick={onClose}
                  className="pixel-border-sm bg-ink px-2 py-0.5 font-pixel text-[8px] text-cream"
                  aria-label="Close dossier"
                >
                  X
                </button>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <h3 className="font-pixel text-sm leading-relaxed text-ink">{doc.title.toUpperCase()}</h3>
              {doc.kind === 'info' && doc.tag && (
                <span className="pixel-border-sm mt-2 inline-block bg-paper px-2 py-1 font-pixel text-[7px] text-ink-soft">
                  {doc.tag}
                </span>
              )}
              <Body doc={doc} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
