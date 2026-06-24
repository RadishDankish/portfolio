import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, spiralNodes } from '../../data/portfolio';
import { useTypewriter, useMousePosition, useMediaQuery } from '../../hooks/useScrollSpy';
import { scrollToSection } from '../../utils/helpers';

export default function Hero() {
  const typewriterText = useTypewriter(personalInfo.taglines);
  const mouse = useMousePosition();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
  const centerY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
  const mouseOffsetX = isMobile ? 0 : (mouse.x - centerX) * 0.015;
  const mouseOffsetY = isMobile ? 0 : (mouse.y - centerY) * 0.015;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 pb-16"
      aria-label="Hero section"
    >
      <motion.div
        className="relative z-0 flex items-center justify-center"
        style={{ x: mouseOffsetX, y: mouseOffsetY }}
      >
        <Spiral
          hoveredNode={hoveredNode}
          onHoverNode={setHoveredNode}
          isMobile={isMobile}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative max-w-xl rounded-3xl px-6 py-8"
          style={{
            background: 'radial-gradient(ellipse 90% 80% at 50% 50%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
          }}
        >
          <p className="mb-2 text-sm font-medium tracking-[0.3em] text-gray-500 uppercase">
            Welcome to my universe
          </p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-gradient">{personalInfo.fullName}</span>
          </h1>
          <p className="mb-4 text-lg text-gray-400 md:text-xl">{personalInfo.role}</p>
          <div className="flex h-8 items-center justify-center gap-1 font-mono text-base text-neon-blue md:text-lg">
            <span aria-hidden="true">&gt;</span>
            <span>{typewriterText}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block h-5 w-0.5 bg-neon-blue"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          <div className="h-8 w-5 rounded-full border border-gray-600 p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto h-2 w-1 rounded-full bg-neon-blue"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

interface SpiralProps {
  hoveredNode: string | null;
  onHoverNode: (id: string | null) => void;
  isMobile: boolean;
}

function Spiral({ hoveredNode, onHoverNode, isMobile }: SpiralProps) {
  const isLarge = useMediaQuery('(min-width: 1024px)');
  const radius = isMobile ? 200 : isLarge ? 340 : 280;
  const containerSize = radius * 2 + 160;

  return (
    <div
      className="relative z-0"
      style={{ width: containerSize, height: containerSize }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 rounded-full border border-neon-blue/10"
          style={{
            boxShadow: '0 0 80px rgba(0, 212, 255, 0.15), inset 0 0 80px rgba(168, 85, 247, 0.05)',
          }}
        />
        <div
          className="absolute rounded-full border border-dashed border-neon-purple/20"
          style={{
            inset: '15%',
          }}
        />
        <div
          className="absolute rounded-full border border-neon-blue/5"
          style={{
            inset: '30%',
          }}
        />

        {spiralNodes.map((node) => {
          const angle = (node.angle * Math.PI) / 180;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const isHovered = hoveredNode === node.id;

          return (
            <div
              key={node.id}
              className="absolute top-1/2 left-1/2"
              style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
            >
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
              <motion.button
                onClick={() => scrollToSection(node.section)}
                onMouseEnter={() => onHoverNode(node.id)}
                onMouseLeave={() => onHoverNode(null)}
                onFocus={() => onHoverNode(node.id)}
                onBlur={() => onHoverNode(null)}
                animate={{
                  scale: isHovered ? 1.25 : 1,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative flex cursor-pointer flex-col items-center"
                aria-label={`Navigate to ${node.label}`}
              >
                <motion.div
                  animate={{
                    boxShadow: isHovered
                      ? '0 0 30px rgba(0, 212, 255, 0.6), 0 0 60px rgba(168, 85, 247, 0.3)'
                      : '0 0 15px rgba(0, 212, 255, 0.2)',
                  }}
                  className="glass flex h-12 min-w-12 items-center justify-center rounded-xl px-2 md:h-14 md:min-w-14"
                >
                  <span className="text-[10px] font-semibold text-white md:text-xs">{node.shortLabel}</span>
                </motion.div>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 5, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5, scale: 0.9 }}
                      className="glass absolute -bottom-14 z-20 w-44 rounded-lg px-3 py-2 text-center"
                    >
                      <p className="text-xs font-medium text-white">{node.label}</p>
                      <p className="mt-0.5 text-[10px] text-gray-400">{node.preview}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{
            boxShadow: [
              '0 0 40px rgba(0, 212, 255, 0.3)',
              '0 0 60px rgba(168, 85, 247, 0.4)',
              '0 0 40px rgba(0, 212, 255, 0.3)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="h-4 w-4 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple"
        />
      </div>
    </div>
  );
}
