

import { useState, useId, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiZap } from 'react-icons/fi';
import { projects } from '../../data/portfolio';
import type { Project } from '../../data/portfolio';

/* ─────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────── */

const ACCENT = '#22D3EE';       // cyan
const BLUE   = '#3B82F6';       // blue
const PURPLE = '#7C3AED';       // purple

/* ─────────────────────────────────────────────────
   ANIMATED BACKGROUND GRID
───────────────────────────────────────────────── */

function BackgroundGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.035]"
      style={{
        backgroundImage:
          `linear-gradient(${BLUE} 1px, transparent 1px),
           linear-gradient(90deg, ${BLUE} 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }}
    />
  );
}

/* ─────────────────────────────────────────────────
   FLOATING PARTICLES
───────────────────────────────────────────────── */

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: `${(i * 37 + 11) % 100}%`,
  y: `${(i * 53 + 7) % 100}%`,
  size: (i % 3) + 1,
  dur: 4 + (i % 5),
  delay: i * 0.4,
  color: i % 3 === 0 ? ACCENT : i % 3 === 1 ? BLUE : PURPLE,
}));

function FloatingParticles() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────
   SECTION HEADER
───────────────────────────────────────────────── */

function SectionHeader() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="text-center mb-16"
    >
      {/* label */}
      <div className="inline-flex items-center gap-2 mb-4">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
        <span
          className="text-[10px] uppercase tracking-[0.25em] font-semibold"
          style={{ color: ACCENT }}
        >
          Selected Work
        </span>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400" />
      </div>

      {/* title */}
      <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
        Projects
      </h2>
      <p className="mt-4 text-sm text-gray-400 max-w-md mx-auto">
        Click any project to explore details, tech stack, and source code.
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────
   TECH BADGE
───────────────────────────────────────────────── */

function TechBadge({ tech, variant = 'default' }: { tech: string; variant?: 'default' | 'glow' }) {
  return (
    <span
      className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide"
      style={
        variant === 'glow'
          ? {
              background: `rgba(34,211,238,0.08)`,
              border: `1px solid rgba(34,211,238,0.25)`,
              color: ACCENT,
              boxShadow: `0 0 8px rgba(34,211,238,0.12)`,
            }
          : {
              background: `rgba(59,130,246,0.08)`,
              border: `1px solid rgba(59,130,246,0.2)`,
              color: '#93C5FD',
            }
      }
    >
      {tech}
    </span>
  );
}

/* ─────────────────────────────────────────────────
   EXPANDED PROJECT CARD (overlay)
───────────────────────────────────────────────── */

function ExpandedCard({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      key="backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      {/* Frosted overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(6px)' }}
      />

      <motion.div
        layoutId={`card-${project.id}`}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl"
        style={{
          background: 'rgba(8,8,16,0.95)',
          border: '1px solid rgba(34,211,238,0.18)',
          boxShadow: '0 0 60px rgba(34,211,238,0.08), 0 40px 80px rgba(0,0,0,0.7)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image header */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-black/30 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full transition-all cursor-pointer"
            style={{
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
            }}
            aria-label="Close"
          >
            <FiX size={15} />
          </button>

          {/* Title over image */}
          <div className="absolute bottom-5 left-6">
            <motion.h3
              layoutId={`title-${project.id}`}
              className="text-2xl font-bold text-white"
            >
              {project.title}
            </motion.h3>
            <motion.p
              layoutId={`summary-${project.id}`}
              className="text-sm mt-1"
              style={{ color: ACCENT }}
            >
              {project.summary}
            </motion.p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <p className="text-sm text-gray-300 leading-relaxed">
            {project.description}
          </p>

          {/* Features */}
          {project.features.length > 0 && (
            <div>
              <h4
                className="text-[10px] uppercase tracking-widest font-bold mb-3"
                style={{ color: BLUE }}
              >
                Key Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-gray-400">
                    <FiZap size={10} className="mt-0.5 shrink-0" style={{ color: ACCENT }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech stack */}
          <div>
            <h4
              className="text-[10px] uppercase tracking-widest font-bold mb-3"
              style={{ color: PURPLE }}
            >
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <TechBadge key={t} tech={t} variant="glow" />
              ))}
            </div>
          </div>

          {/* Challenges & Wins */}
          <div className="grid grid-cols-2 gap-4">
            {project.challenges.length > 0 && (
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2 text-purple-400">
                  Challenges
                </h4>
                <ul className="space-y-1.5">
                  {project.challenges.slice(0, 2).map((c) => (
                    <li key={c} className="text-xs text-gray-500 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.learnings.length > 0 && (
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2 text-emerald-400">
                  Wins
                </h4>
                <ul className="space-y-1.5">
                  {project.learnings.slice(0, 2).map((l) => (
                    <li key={l} className="text-xs text-gray-500 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-gray-200 hover:text-white transition-all"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <FiGithub size={14} />
                GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: 'rgba(34,211,238,0.1)',
                  border: '1px solid rgba(34,211,238,0.3)',
                  color: '#67E8F9',
                  boxShadow: '0 0 20px rgba(34,211,238,0.1)',
                }}
              >
                <FiExternalLink size={14} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────
   PROJECT CARD (grid item)
───────────────────────────────────────────────── */

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: 'easeOut' as const },
  }),
};

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      layoutId={`card-${project.id}`}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4 }}
      transition={{ layout: { type: 'spring', stiffness: 280, damping: 28 } }}
      className="relative cursor-pointer rounded-2xl overflow-hidden group"
      style={{
        background: hovered
          ? 'rgba(12,12,24,0.95)'
          : 'rgba(8,8,16,0.7)',
        border: hovered
          ? `1px solid rgba(34,211,238,0.35)`
          : `1px solid rgba(255,255,255,0.07)`,
        boxShadow: hovered
          ? `0 0 30px rgba(34,211,238,0.07), 0 20px 40px rgba(0,0,0,0.5)`
          : '0 4px 20px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(20px)',
        transition: 'background 0.3s, border 0.3s, box-shadow 0.3s',
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onSelect}
      aria-label={`Open ${project.title}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect()}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080810] to-transparent"
          style={{ opacity: hovered ? 0.6 : 0.8 }}
        />

        {/* Glow accent on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at top, rgba(34,211,238,0.08), transparent 65%)`,
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <motion.h3
            layoutId={`title-${project.id}`}
            className="text-base font-bold text-white leading-snug"
          >
            {project.title}
          </motion.h3>

          {/* Arrow icon */}
          <motion.div
            animate={{ x: hovered ? 2 : 0, opacity: hovered ? 1 : 0.4 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 mt-0.5"
            style={{ color: ACCENT }}
          >
            <FiExternalLink size={14} />
          </motion.div>
        </div>

        <motion.p
          layoutId={`summary-${project.id}`}
          className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2"
        >
          {project.summary}
        </motion.p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((t) => (
            <TechBadge key={t} tech={t} />
          ))}
          {project.techStack.length > 4 && (
            <span className="text-[10px] text-gray-500 self-center">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Bottom connection indicator */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        animate={{
          opacity: hovered ? 1 : 0,
          scaleX: hovered ? 1 : 0,
        }}
        initial={{ opacity: 0, scaleX: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
          transformOrigin: 'center',
        }}
      />
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────
   FILTER TABS
───────────────────────────────────────────────── */

const ALL_TAGS = [''];

function FilterTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (t: string) => void;
}) {
  const tabId = useId();
  return (
    <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
      {ALL_TAGS.map((tag) => {
        const isActive = active === tag;
        return (
          <button
            key={tag}
            id={`${tabId}-${tag}`}
            onClick={() => onChange(tag)}
            className="relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            style={{
              color: isActive ? '#fff' : 'rgba(255,255,255,0.4)',
              border: isActive
                ? `1px solid rgba(34,211,238,0.4)`
                : `1px solid rgba(255,255,255,0.07)`,
              background: isActive ? 'rgba(34,211,238,0.1)' : 'transparent',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full -z-10"
                style={{ background: 'rgba(34,211,238,0.06)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {tag}
          </button>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────────
   TAG CLASSIFIER
   (assigns a display-tag to each project by looking
    at its tech stack / id — no schema change needed)
───────────────────────────────────────────────── */

function getProjectTag(p: Project): string {
  const ml = ['TensorFlow', 'PyTorch', 'Python'];
  const fs = ['Node.js', 'Express', 'MongoDB'];
  if (p.techStack.some((t) => ml.includes(t))) return 'AI/ML';
  if (p.techStack.some((t) => fs.includes(t))) return 'Full Stack';
  return 'Frontend';
}

/* ─────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────── */

export default function ProjectConstellation() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const activeProject = projects.find((p) => p.id === activeId) ?? null;

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => getProjectTag(p) === filter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen px-4 py-24 md:py-32 overflow-hidden"
      aria-label="Projects"
    >
      {/* Ambient fog */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 40%, rgba(59,130,246,0.04) 0%, transparent 70%),
            radial-gradient(ellipse 60% 40% at 80% 60%, rgba(124,58,237,0.04) 0%, transparent 70%)
          `,
        }}
      />

      <BackgroundGrid />
      <FloatingParticles />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeader />

        {/* Filter tabs */}
        <FilterTabs active={filter} onChange={setFilter} />

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-10 mb-14"
        >
          {[
            { label: 'Total Projects', value: projects.length },
            { label: 'Open Source', value: 4 },
            { label: 'AI / ML', value: projects.filter((p) => getProjectTag(p) === 'AI/ML').length },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div
                className="text-2xl font-black tabular-nums"
                style={{ color: ACCENT }}
              >
                {String(value).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-0.5">
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Project grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onSelect={() => setActiveId(project.id)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-center text-gray-600 text-sm mt-16">
            No projects in this category yet.
          </p>
        )}
      </div>

      {/* Expanded overlay */}
      <AnimatePresence>
        {activeProject && (
          <ExpandedCard
            project={activeProject}
            onClose={() => setActiveId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
