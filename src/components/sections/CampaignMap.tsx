import { motion } from 'framer-motion';
import { timeline, sectionMeta, type TimelineItem } from '../../data/portfolio';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import SectionHeader from '../ui/SectionHeader';

const TYPE_STYLE: Record<TimelineItem['type'], { color: string; label: string; glyph: string }> = {
  education: { color: 'var(--color-blue)', label: 'TUTORIAL', glyph: '▤' },
  experience: { color: 'var(--color-hot)', label: 'MAIN STAGE', glyph: '⚔' },
  achievement: { color: 'var(--color-coin)', label: 'BONUS', glyph: '★' },
  certification: { color: 'var(--color-lime)', label: 'TROPHY', glyph: '✦' },
};

function PathNode({ item, index }: { item: TimelineItem; index: number }) {
  const style = TYPE_STYLE[item.type];
  const side = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: side ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className={`relative flex w-full items-center md:w-1/2 ${
        side ? 'md:pr-12 md:justify-self-start' : 'md:ml-auto md:pl-12'
      }`}
    >
      {/* Node dot on the path */}
      <span
        className="absolute top-6 hidden h-5 w-5 -translate-y-1/2 border-[3px] border-ink md:block"
        style={{ background: style.color, [side ? 'right' : 'left']: '-0.7rem' }}
        aria-hidden="true"
      />

      <div className="pixel-card ml-8 w-full bg-cream p-5 md:ml-0" onMouseEnter={() => sound.play('hover')}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="pixel-border-sm px-2 py-1 font-pixel text-[8px] text-cream" style={{ background: style.color }}>
            {style.glyph} {style.label}
          </span>
          <span className="font-pixel text-[8px] text-ink-soft">STAGE {String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="font-pixel mt-3 text-[10px] leading-relaxed text-ink">{item.title.toUpperCase()}</h3>
        <p className="mt-1.5 font-mono text-xs font-bold text-hot">{item.organization}</p>
        <p className="mt-0.5 font-mono text-[11px] text-ink-soft">{item.period}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.description}</p>
        {index < timeline.length - 1 && (
          <p className="mt-3 text-right font-pixel text-[10px] text-lime" aria-hidden="true">▼ CLEARED</p>
        )}
      </div>
    </motion.div>
  );
}

export default function CampaignMap() {
  return (
    <section id="timeline" className="relative flex min-h-screen flex-col items-center px-4 py-24" aria-label="Campaign map">
      <SectionHeader
        id="timeline"
        level={sectionMeta('timeline').level}
        codename={sectionMeta('timeline').codename}
        title="ORIGIN STORY"
        subtitle={`The campaign map so far — ${timeline.length} stages cleared, more to unlock.`}
        accent="var(--color-lime)"
      />

      <div className="relative w-full max-w-3xl">
        {/* Winding path */}
        <div
          className="absolute inset-y-0 left-4 w-[3px] md:left-1/2 md:-translate-x-1/2"
          style={{
            background: 'repeating-linear-gradient(180deg, var(--color-ink) 0px, var(--color-ink) 10px, transparent 10px, transparent 20px)',
          }}
          aria-hidden="true"
        />
        <span className="absolute -top-2 left-4 -translate-x-1/2 border-[3px] border-ink bg-hot px-1.5 py-0.5 font-pixel text-[8px] text-cream md:left-1/2">
          START
        </span>
        <span className="absolute -bottom-2 left-4 -translate-x-1/2 border-[3px] border-ink bg-lime px-1.5 py-0.5 font-pixel text-[8px] text-ink md:left-1/2">
          END?
        </span>

        <div className="flex flex-col gap-12 pt-8 pb-8">
          {timeline.map((item, i) => (
            <PathNode key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onClick={() => { sound.play('click'); scrollToSection('devverse'); }}
        className="pixel-border mt-12 bg-grape px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
      >
        NEXT LEVEL: ENTER THE DEVVERSE ▶
      </motion.button>
    </section>
  );
}
