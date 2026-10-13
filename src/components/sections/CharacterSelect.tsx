import { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, navLinks } from '../../data/portfolio';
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
        level={navLinks[1].level}
        codename={navLinks[1].codename}
        title="CHARACTER SELECT"
        subtitle="Choose your fighter. Stats below are final."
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
            <p className="font-pixel mb-4 text-[9px] text-hot">BASE STATS</p>
            <div className="flex flex-col gap-3">
              {personalInfo.stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <span className="font-pixel w-9 shrink-0 text-[8px] text-ink">{stat.label}</span>
                  <span className="w-20 shrink-0 font-mono text-xs text-ink-soft sm:w-28">{stat.name}</span>
                  <div className="h-4 flex-1 border-2 border-ink bg-cream p-[2px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full"
                      style={{
                        background: `repeating-linear-gradient(90deg, ${stat.color} 0px, ${stat.color} 6px, rgba(0,0,0,0.15) 6px, rgba(0,0,0,0.15) 8px)`,
                      }}
                    />
                  </div>
                  <span className="font-pixel w-8 shrink-0 text-right text-[8px] text-ink">{stat.value}</span>
                </div>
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
