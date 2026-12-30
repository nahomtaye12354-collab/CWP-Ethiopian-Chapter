import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
  wait?: boolean;
}

const EASE_STUDIO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
  wait = false,
}: MaskedRevealProps) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={{ y: '108%', opacity: 0 }}
          animate={wait ? { y: '108%', opacity: 0 } : { y: '0%', opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: EASE_STUDIO }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '104%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.82, delay, ease: EASE_STUDIO }}
      >
        {children}
      </motion.span>
    </span>
  );
}
