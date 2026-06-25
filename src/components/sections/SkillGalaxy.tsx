import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiPython, SiTensorflow, SiPytorch, SiCplusplus, SiJavascript, SiTypescript, SiTailwindcss, SiGit, SiGithub } from 'react-icons/si';
import { skills, personalInfo } from '../../data/portfolio';
import type { Skill } from '../../data/portfolio';
import { useMediaQuery } from '../../hooks/useScrollSpy';

// Helper to easily add or map icons to skills later
const getSkillIcon = (name: string, className: string) => {
  switch (name.toLowerCase()) {
    case 'react': return <SiReact className={className} />;
    case 'node.js': return <SiNodedotjs className={className} />;
    case 'express': return <SiExpress className={className} />;
    case 'mongodb': return <SiMongodb className={className} />;
    case 'python': return <SiPython className={className} />;
    case 'tensorflow': return <SiTensorflow className={className} />;
    case 'pytorch': return <SiPytorch className={className} />;
    case 'c++': return <SiCplusplus className={className} />;
    case 'javascript': return <SiJavascript className={className} />;
    case 'typescript': return <SiTypescript className={className} />;
    case 'tailwind css': return <SiTailwindcss className={className} />;
    case 'git': return <SiGit className={className} />;
    case 'github': return <SiGithub className={className} />;
    default: return null;
  }
};

export default function SkillGalaxy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [time, setTime] = useState(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    isHoveredRef.current = !!hoveredSkill;
  }, [hoveredSkill]);

  useEffect(() => {
    if (!isInView) return;
    let frame: number;
    const animate = () => {
      if (!isHoveredRef.current) {
        setTime((t) => t + 0.016);
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView]);

  const containerRef = useRef<HTMLDivElement>(null);

  const scale = isMobile ? 0.55 : 1;

  return (
    <section id="skills" className="relative px-4 py-24 md:py-32" aria-label="Skills galaxy">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          {/* <span className="mb-2 inline-block text-sm font-medium tracking-[0.2em] text-neon-purple uppercase">
            02 — Skills
          </span> */}
          <h2 className="text-3xl font-bold md:text-5xl">
            <span className="text-gradient">Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            Explore my technology ecosystem
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="relative mx-auto flex items-center justify-center overflow-hidden"
          style={{ height: isMobile ? 400 : 600 }}
        >
          <div
            className="relative"
            style={{
              width: 600 * scale,
              height: 600 * scale,
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
            {skills.map((skill) => {
              const angle =
                skill.orbitOffset * (Math.PI / 180) + time * skill.orbitSpeed;
              const x = Math.cos(angle) * skill.orbitRadius;
              const y = Math.sin(angle) * skill.orbitRadius;
              const isHovered = hoveredSkill?.name === skill.name;

              return (
                <div key={skill.name}>
                  <svg
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    width={skill.orbitRadius * 2 + 40}
                    height={skill.orbitRadius * 2 + 40}
                    style={{ marginLeft: -(skill.orbitRadius + 20), marginTop: -(skill.orbitRadius + 20) }}
                  >
                    <circle
                      cx={skill.orbitRadius + 20}
                      cy={skill.orbitRadius + 20}
                      r={skill.orbitRadius}
                      fill="none"
                      stroke="rgba(0, 212, 255, 0.06)"
                      strokeWidth="1"
                      strokeDasharray="4 8"
                    />
                  </svg>

                  <motion.button
                    className="absolute top-1/2 left-1/2 cursor-pointer"
                    style={{
                      x: `calc(-50% + ${x}px)`,
                      y: `calc(-50% + ${y}px)`,
                    }}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onClick={() => setSelectedSkill(skill)}
                    animate={{ scale: isHovered ? 1.3 : 1 }}
                    whileTap={{ scale: 0.9 }}
                    // aria-label={`${skill.name} — ${skill.proficiency}% proficiency`}
                  >
                    <motion.div
                      animate={{
                        boxShadow: isHovered
                          ? `0 0 25px ${skill.color}80`
                          : `0 0 10px ${skill.color}40`,
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/80 md:h-12 md:w-12"
                      style={{ borderColor: `${skill.color}40` }}
                    >
                      {getSkillIcon(skill.name, "h-4 w-4 md:h-5 md:w-5 text-white") || (
                        <span className="text-[9px] font-bold text-white md:text-[10px]">
                          {skill.name.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </motion.div>

                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="glass absolute -bottom-20 left-1/2 z-20 w-36 -translate-x-1/2 rounded-lg p-2 text-center"
                        >
                          <p className="text-xs font-semibold text-white">{skill.name}</p>
                          {/* <p className="text-[10px] text-neon-blue">{skill.proficiency}% proficiency</p> */}
                          {/* <p className="text-[10px] text-gray-400">{skill.years} yrs experience</p> */}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              );
            })}

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 50px rgba(0, 212, 255, 0.4)',
                    '0 0 80px rgba(168, 85, 247, 0.5)',
                    '0 0 50px rgba(0, 212, 255, 0.4)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-neon-blue/30 bg-black/90 md:h-24 md:w-24"
              >
                <span className="text-lg font-bold text-white md:text-xl">
                  {personalInfo.name.charAt(0)}
                </span>
                <span className="text-[8px] tracking-widest text-gray-500 uppercase md:text-[9px]">
                  Core
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedSkill && (
          <SkillPanel skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function SkillPanel({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${skill.name} projects`}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass w-full max-w-sm rounded-2xl p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold" style={{ color: skill.color }}>
            {skill.name}
          </h3>
          <button
            onClick={onClose}
            className="cursor-pointer text-gray-400 transition-colors hover:text-white"
            aria-label="Close panel"
          >
            ✕
          </button>
        </div>

        {/* <div className="mb-4">
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-gray-400">Proficiency</span>
            <span className="text-neon-blue">{skill.proficiency}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.proficiency}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: skill.color }}
            />
          </div>
        </div> */}

        {/* <p className="mb-4 text-sm text-gray-400">{skill.years} years of experience</p> */}

        <h4 className="mb-2 text-sm font-medium text-white">Related Projects</h4>
        <ul className="space-y-2">
          {skill.projects.map((project) => (
            <li
              key={project}
              className="rounded-lg border border-white/5 bg-white/3 px-3 py-2 text-sm text-gray-300"
            >
              {project}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
