import { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, sectionMeta } from '../../data/portfolio';
import { sound } from '../../game/sounds';
import SectionHeader from '../ui/SectionHeader';
import { PixelHeart } from './Hero';

const AVATAR = [
  '..gggg..',
  '.gggggg.',
  'gggggggg',
  'ggwwwwgg',
  'gwkwwkwg',
  'gwwwwwwg',
  'gwwmmwwg',
  '.gwwwwg.',
  '..gggg..',
  '..bbbb..',
];

const COLOR_MAP: Record<string, string> = {
  g: 'var(--color-grape)',
  w: 'var(--color-cream)',
  k: 'var(--color-ink)',
  m: 'var(--color-ink)',
  b: 'var(--color-blue)',
};

const TABS = [
  { key: 'story', label: 'STORY', color: 'var(--color-hot)' },
  { key: 'experience', label: 'EXPERIENCE', color: 'var(--color-blue)' },
  { key: 'goals', label: 'GOALS', color: 'var(--color-lime)' },
] as const;

export default function CharacterSelect() {
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('story');

  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 py-24"
      aria-label="Character select"
    >
      <SectionHeader
        id="about"
        level={sectionMeta('about').level}
        codename={sectionMeta('about').codename}
        title="CHARACTER SELECT"
        subtitle="Choose your fighter."
      />

      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[320px_1fr]">
        {/* Character card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="pixel-border scanlines relative bg-paper p-6"
        >
          <div className="absolute -top-3 left-4 bg-paper px-2 font-pixel text-[8px] text-hot">P1 — READY</div>
          <div className="flex flex-col items-center">
            <div className="pixel-border-sm bg-cream p-3">
              <div className="grid" style={{ gridTemplateColumns: 'repeat(8, 18px)' }}>
                {AVATAR.flatMap((row, y) =>
                  row.split('').map((ch, x) => (
                    <div
                      key={`${x}-${y}`}
                      style={{ width: 18, height: 18, background: COLOR_MAP[ch] ?? 'transparent' }}
                    />
                  )),
                )}
              </div>
            </div>

            <p className="font-pixel mt-5 text-sm text-ink">{personalInfo.name.toUpperCase()}</p>
            <p className="font-pixel mt-2 text-[8px] text-ink-soft">{personalInfo.fullName.toUpperCase()}</p>

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <span className="pixel-border-sm bg-grape px-2 py-1 font-pixel text-[8px] text-cream">
                {personalInfo.class}
              </span>
              <span className="pixel-border-sm bg-cream px-2 py-1 font-pixel text-[8px] text-ink">
                {'★'.repeat(personalInfo.difficulty)}
                {'☆'.repeat(5 - personalInfo.difficulty)}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <PixelHeart className="h-5 w-5" />
              <span className="font-mono text-xs text-ink-soft">x 3</span>
              <span className="font-mono text-xs text-ink-soft">|</span>
              <span className="font-mono text-xs text-ink-soft">{personalInfo.location}</span>
            </div>
          </div>
        </motion.div>

        {/* Dialogue + stats */}
        <div className="flex flex-col gap-8">
          {/* RPG dialogue box */}
          <div className="pixel-border relative bg-cream p-6 pt-8">
            <div className="absolute -top-3 left-4 flex gap-2 bg-cream px-1">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => { setTab(t.key); sound.play('select'); }}
                  className={`pixel-border-sm px-2 py-1 font-pixel text-[8px] transition-transform hover:-translate-y-0.5 ${
                    tab === t.key ? 'text-cream' : 'bg-paper text-ink'
                  }`}
                  style={tab === t.key ? { background: t.color } : undefined}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <motion.p
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="min-h-[7rem] text-sm leading-relaxed text-ink md:text-[15px]"
            >
              {tab === 'story' && personalInfo.about.story}
              {tab === 'experience' && personalInfo.about.experience}
              {tab === 'goals' && personalInfo.about.goals}
              <span className="ml-1 inline-block h-3.5 w-2 bg-hot align-middle blink" aria-hidden="true" />
            </motion.p>
          </div>

          {/* Stats */}
          <div className="pixel-border bg-paper p-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-pixel text-[9px] text-hot">BASE STATS</p>
              {/* <p className="font-mono text-[10px] text-ink-soft">counted from real work, not self-rated</p> */}
            </div>
            <div className="flex flex-col gap-3">
              {personalInfo.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <span
                    className="pixel-border-sm w-11 shrink-0 py-1 text-center font-pixel text-[8px] text-ink"
                    style={{ background: stat.color }}
                  >
                    {stat.label}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-ink">{stat.name}</span>
                      <span className="shrink-0 font-pixel text-[8px] text-ink">
                        {stat.score} <span className="text-ink-soft">{stat.unit}</span>
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] leading-snug text-ink-soft">{stat.proof.join(' · ')}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={() => {
                sound.play('click');
                const a = document.createElement('a');
                a.href = personalInfo.resumeUrl;
                a.download = 'Danish-Nazib-Ansari-Resume.pdf';
                a.click();
              }}
              className="pixel-border mt-5 bg-lime px-4 py-2.5 font-pixel text-[9px] text-ink transition-transform hover:-translate-y-1 active:translate-y-0.5"
            >
              ▼ DOWNLOAD SAVE FILE (RESUME)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
