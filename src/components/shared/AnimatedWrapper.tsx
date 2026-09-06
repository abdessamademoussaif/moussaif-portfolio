'use client';

import { motion, useReducedMotion } from 'motion/react';

type Direction = 'left' | 'right' | 'bottom' | 'top';

interface AnimatedWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: Direction;
}

const offsets: Record<Direction, { x?: number; y?: number }> = {
  left: { x: -24 },
  right: { x: 24 },
  bottom: { y: 24 },
  top: { y: -24 },
};

export const AnimatedWrapper = ({
  children,
  className,
  from = 'bottom',
  delay = 0,
}: AnimatedWrapperProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};
