import React from 'react';
import { motion } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export const EditorialReveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  y = 18,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface SectionEyebrowProps {
  index: string;
  label: string;
}

export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({ index, label }) => (
  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-cream-subtle">
    <span className="text-ember-bright">{index}</span>
    <span className="h-px w-8 bg-cream/25" aria-hidden="true" />
    <span>{label}</span>
  </div>
);
