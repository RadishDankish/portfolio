import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';
import { projects } from '../../data/portfolio';
import type { Project } from '../../data/portfolio';

export default function ProjectNexus() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Generate connections based on shared tech stack
  const connections = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < projects.length; i++) {
      for (let j = i + 1; j < projects.length; j++) {
        const shared = projects[i].techStack.some((t) => projects[j].techStack.includes(t));
        if (shared) {
          lines.push({
            x1: projects[i].x,
            y1: projects[i].y,
            x2: projects[j].x,
            y2: projects[j].y,
          });
        }
      }
    }
    return lines;
  }, []);

  return (
    <section id="projects" className="relative px-4 py-24 md:py-32" aria-label="Projects Nexus">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-2 inline-block text-sm font-medium tracking-[0.2em] text-neon-blue uppercase">
            03 — Projects
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            <span className="text-gradient">Project Nexus</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Navigate my digital universe. These interconnected portals represent my featured projects and the technologies that bind them.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto aspect-[4/5] md:aspect-[16/10] w-full max-w-5xl rounded-3xl border border-white/5 bg-black/40 shadow-2xl"
        >
          {/* Grid Background Effect */}
          <div className="absolute inset-0 rounded-3xl bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

          {/* SVG Connections with Energy Streams */}
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="nexus-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(0, 212, 255, 0.8)" />
                <stop offset="100%" stopColor="rgba(168, 85, 247, 0.8)" />
              </linearGradient>
            </defs>
            {connections.map((line, i) => {
              // Create a nice curve for the connection
              const dx = line.x2 - line.x1;
              const dy = line.y2 - line.y1;
              const distance = Math.sqrt(dx * dx + dy * dy);
              const curve = distance * 0.15;
              const midX = (line.x1 + line.x2) / 2;
              const midY = (line.y1 + line.y2) / 2 - curve;
              const pathData = `M ${line.x1} ${line.y1} Q ${midX} ${midY} ${line.x2} ${line.y2}`;
              
              return (
                <g key={i}>
                  {/* Faint background path */}
                  <path
                    d={pathData}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="0.2"
                  />
                  {/* Animated energy stream */}
                  <motion.path
                    d={pathData}
                    fill="none"
                    stroke="url(#nexus-gradient)"
                    strokeWidth="0.4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={isInView ? { 
                      pathLength: 1, 
                      opacity: 0.6,
                      strokeDashoffset: [0, -20]
                    } : {}}
                    transition={{ 
                      pathLength: { duration: 1.5, delay: i * 0.2 },
                      strokeDashoffset: { duration: 20, repeat: Infinity, ease: "linear" }
                    }}
                    style={{
                      strokeDasharray: '2 4',
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Planet / Portal Nodes */}
          {projects.map((project, i) => {
            const isHovered = hoveredId === project.id;
            const sizePx = Math.max(70, project.size * 90);
            
            return (
              <motion.div
                key={project.id}
                className="absolute z-10"
                style={{
                  left: `${project.x}%`,
                  top: `${project.y}%`,
                  x: '-50%',
                  y: '-50%'
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 + i * 0.1 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative group flex flex-col items-center">
                  <motion.button
                    onClick={() => setSelectedProject(project)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative flex items-center justify-center rounded-full overflow-hidden border-2 cursor-pointer shadow-2xl"
                    style={{
                      width: sizePx,
                      height: sizePx,
                      borderColor: isHovered ? '#00d4ff' : 'rgba(255,255,255,0.1)'
                    }}
                    animate={{
                      boxShadow: isHovered 
                        ? '0 0 30px rgba(0, 212, 255, 0.6), inset 0 0 20px rgba(0, 212, 255, 0.4)' 
                        : '0 0 15px rgba(0,0,0,0.5), inset 0 0 5px rgba(0,0,0,0.5)',
                    }}
                  >
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent mix-blend-overlay" />
                    
                    {/* Inner glowing ring */}
                    <div className="absolute inset-0 rounded-full border border-white/20" />
                  </motion.button>

                  {/* Floating Title Label */}
                  <motion.div 
                    className="absolute top-full mt-3 flex flex-col items-center pointer-events-none whitespace-nowrap"
                    animate={{ 
                      opacity: isHovered ? 1 : 0.8,
                      y: isHovered ? 0 : -5 
                    }}
                  >
                    <span className="px-3 py-1.5 rounded-full bg-black/80 border border-white/10 text-[10px] md:text-xs font-bold text-white shadow-lg backdrop-blur-md">
                      {project.title}
                    </span>
                    <AnimatePresence>
                      {isHovered && (
                        <motion.span 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="mt-2 text-[10px] text-neon-blue max-w-[150px] text-center whitespace-normal leading-tight"
                        >
                          {project.summary}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="glass my-8 w-full max-w-2xl overflow-hidden rounded-2xl"
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 cursor-pointer rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/80"
            aria-label="Close modal"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="space-y-5 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-2 text-gray-400">{project.description}</p>
          </div>

          <div>
            <h4 className="mb-2 text-sm font-semibold text-neon-blue">Features</h4>
            <ul className="grid gap-1 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neon-blue" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-sm font-semibold text-neon-purple">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="mb-2 text-sm font-semibold text-white">Challenges Solved</h4>
              <ul className="space-y-1">
                {project.challenges.map((c) => (
                  <li key={c} className="text-sm text-gray-400">
                    • {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold text-white">Learnings</h4>
              <ul className="space-y-1">
                {project.learnings.map((l) => (
                  <li key={l} className="text-sm text-gray-400">
                    • {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition-colors hover:border-neon-blue/50 hover:text-neon-blue"
              >
                <FiGithub size={16} />
                GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-neon-blue/10 px-4 py-2 text-sm text-neon-blue transition-colors hover:bg-neon-blue/20"
              >
                <FiExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
