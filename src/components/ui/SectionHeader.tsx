import { motion } from 'framer-motion';

interface Props {
  id?: string;
  level: number;
  codename: string;
  title: string;
  subtitle?: string;
  accent?: string;
}

export default function SectionHeader({ level, codename, title, subtitle, accent = 'var(--color-hot)' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
      className="mb-10 text-center"
    >
      <p className="font-pixel mb-3 text-[9px]" style={{ color: accent }}>
        LEVEL {String(level).padStart(2, '0')} — {codename}
      </p>
      <h2 className="font-pixel text-lg text-ink md:text-2xl" style={{ textShadow: '3px 3px 0 var(--color-coin)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-sm text-ink-soft md:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
