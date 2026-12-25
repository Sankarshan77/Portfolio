import { useRef, useState, type ReactNode } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  cursorText?: string;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  cursorText,
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const style: React.CSSProperties = {
    transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
    transition: pos.x === 0 && pos.y === 0 ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.1s ease-out',
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        aria-label={ariaLabel}
        data-cursor-text={cursorText}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      aria-label={ariaLabel}
      data-cursor-text={cursorText}
      className={className}
    >
      {children}
    </button>
  );
}
