import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiDownload, FiBook, FiBriefcase, FiAward, FiShield } from 'react-icons/fi';
import { timeline, personalInfo, skills } from '../../data/portfolio';

const typeIcons = {
  education: FiBook,
  experience: FiBriefcase,
  achievement: FiAward,
  certification: FiShield,
};

const typeColors = {
  education: '#00d4ff',
  experience: '#a855f7',
  achievement: '#ec4899',
  certification: '#10b981',
};

export default function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="resume" className="relative px-4 py-24 md:py-32" aria-label="Resume">
      <div className="mx-auto max-w-4xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block text-sm font-medium tracking-[0.2em] text-neon-blue uppercase">
            04 — Resume
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            <span className="text-gradient">Mission Log</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            An interactive timeline of my journey through education, experience, and achievements.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass mb-12 rounded-2xl p-6"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-sm text-neon-blue">
            <span className="h-2 w-2 animate-pulse rounded-full bg-neon-blue" />
            <span>resume.exe — interactive mode</span>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Experience', value: '5+ yrs' },
              { label: 'Projects', value: '20+' },
              { label: 'Technologies', value: `${skills.length}+` },
              { label: 'Certifications', value: '2' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/5 bg-white/3 p-4 text-center">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="absolute top-0 left-6 h-full w-px bg-gradient-to-b from-neon-blue via-neon-purple to-transparent md:left-1/2 md:-translate-x-px" />

            {timeline.map((item, i) => {
              const Icon = typeIcons[item.type];
              const color = typeColors[item.type];
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className={`relative mb-8 flex items-start gap-4 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="glass rounded-xl p-5">
                      <div className="mb-2 flex items-center gap-2 md:hidden">
                        <Icon size={14} style={{ color }} />
                        <span className="text-xs font-medium uppercase" style={{ color }}>
                          {item.type}
                        </span>
                      </div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="text-sm text-neon-blue">{item.organization}</p>
                      <p className="mt-1 font-mono text-xs text-gray-500">{item.period}</p>
                      <p className="mt-2 text-sm text-gray-400">{item.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex shrink-0 items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 bg-black"
                      style={{ borderColor: color, boxShadow: `0 0 20px ${color}40` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </motion.div>
                  </div>

                  <div className="hidden flex-1 md:block" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center"
        >
          <motion.a
            href={personalInfo.resumeUrl}
            download
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 rounded-xl border border-neon-blue/30 bg-neon-blue/10 px-8 py-4 font-medium text-neon-blue transition-colors hover:bg-neon-blue/20"
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <FiDownload size={20} />
            </motion.span>
            Download Resume
            <span className="text-xs text-gray-500 group-hover:text-gray-400">PDF</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
