import { motion } from 'motion/react';
import { editorialEase } from '../../animations/variants';

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  ready?: boolean;
  highlightFrom?: number;
}

export function KineticText({
  text,
  className = '',
  delay = 0,
  ready = true,
  highlightFrom = -1,
}: KineticTextProps) {
  const words = text.split(' ');

  return (
    <span className={`inline-block [perspective:900px] ${className}`}>
      {words.map((word, idx) => {
        const isHighlighted = highlightFrom >= 0 && idx >= highlightFrom;
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top">
            <motion.span
              initial={{ opacity: 0, y: '110%', rotateX: -45 }}
              animate={
                ready
                  ? { opacity: 1, y: '0%', rotateX: 0 }
                  : { opacity: 0, y: '110%', rotateX: -45 }
              }
              transition={{
                duration: 0.72,
                delay: delay + idx * 0.055,
                ease: editorialEase,
              }}
              className={`inline-block origin-bottom ${
                isHighlighted
                  ? 'animate-gradient-pan bg-gradient-to-r from-indigo-300 via-violet-300 to-amber-200 bg-clip-text text-transparent'
                  : ''
              }`}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </span>
  );
}
