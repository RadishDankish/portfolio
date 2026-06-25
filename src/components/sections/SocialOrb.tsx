import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { socialLinks } from '../../data/portfolio';
import type { SocialLink } from '../../data/portfolio';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  instagram: FaInstagram,
  email: HiMail,
};

export default function SocialOrb() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const positions = [
    { x: 0, y: -80, delay: 0 },
    { x: 76, y: -25, delay: 0.1 },
    { x: 47, y: 65, delay: 0.2 },
    { x: -47, y: 65, delay: 0.3 },
    { x: -76, y: -25, delay: 0.4 },
  ];

  return (
    <section id="socials" className="relative px-4 py-24 md:py-32" aria-label="Social links">
      <div className="mx-auto max-w-4xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          {/* <span className="mb-2 inline-block text-sm font-medium tracking-[0.2em] text-neon-blue uppercase">
            06 — Connect
          </span> */}
          <h2 className="text-3xl font-bold md:text-5xl">
            <span className="text-gradient">Social Orb</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            Floating nodes across the digital cosmos — click to connect.
          </p>
        </motion.div>

        <div className="relative mx-auto flex h-72 items-center justify-center md:h-80">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="absolute h-16 w-16 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 blur-xl"
          />

          {socialLinks.map((link, i) => (
            <OrbNode
              key={link.name}
              link={link}
              position={positions[i]}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function OrbNode({
  link,
  position,
  isInView,
}: {
  link: SocialLink;
  position: { x: number; y: number; delay: number };
  isInView: boolean;
}) {
  const Icon = iconMap[link.icon];

  return (
    <motion.a
      href={link.url}
      target={link.icon === 'email' ? undefined : '_blank'}
      rel={link.icon === 'email' ? undefined : 'noopener noreferrer'}
      initial={{ opacity: 0, scale: 0 }}
      animate={
        isInView
          ? {
              opacity: 1,
              scale: 1,
              x: position.x,
              y: [position.y, position.y - 10, position.y],
            }
          : {}
      }
      transition={{
        opacity: { duration: 0.5, delay: position.delay },
        scale: { duration: 0.5, delay: position.delay },
        x: { duration: 0.5, delay: position.delay },
        y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: position.delay },
      }}
      whileHover="hover"
      variants={{
        hover: { scale: 1.2 }
      }}
      className="group absolute flex h-16 w-16 items-center justify-center rounded-full md:h-20 md:w-20 hover:z-50"
      style={{ perspective: 600 }}
      aria-label={`Visit ${link.name}`}
    >
      <motion.div
        variants={{
          hover: {
            rotateY: 360,
            boxShadow: `0 0 40px ${link.color}80`,
            transition: { duration: 1, ease: 'easeInOut' }
          }
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full border border-white/10 bg-black/80 backdrop-blur-sm"
      >
        <Icon
          size={24}
          className="transition-colors group-hover:text-white"
          style={{ color: link.color }}
        />
      </motion.div>

      <span className="pointer-events-none absolute -bottom-8 rounded-full bg-black/80 px-3 py-1 text-xs font-medium text-gray-300 opacity-0 transition-opacity group-hover:opacity-100 z-10">
        {link.name}
      </span>
    </motion.a>
  );
}
