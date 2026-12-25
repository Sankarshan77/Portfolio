import { useEffect, useRef, useState } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();
  const disabled = isTouch || reducedMotion;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (disabled) {
      document.body.classList.remove('custom-cursor-enabled');
      return;
    }

    document.body.classList.add('custom-cursor-enabled');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-cursor="pointer"], [data-cursor-text]') as HTMLElement | null;

      if (interactive) {
        setHovering(true);
        const label = interactive.getAttribute('data-cursor-text');
        setCursorText(label || null);
      } else {
        setHovering(false);
        setCursorText(null);
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);
    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, [disabled, visible]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Subtle ambient mouse-following glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 -ml-44 -mt-44 h-88 w-88 rounded-full bg-indigo-500/[0.06] blur-3xl will-change-transform"
      />

      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-out -translate-x-1/2 -translate-y-1/2 ${
            cursorText
              ? 'h-16 w-16 border-indigo-400/75 bg-indigo-500/15 backdrop-blur-xs'
              : hovering
                ? 'h-11 w-11 border-indigo-400/60 bg-indigo-500/10'
                : 'h-8 w-8 border-white/25 bg-transparent'
          } ${isPressed ? 'scale-90' : 'scale-100'}`}
        >
          {cursorText && (
            <span className="font-mono text-[9px] font-semibold tracking-widest text-indigo-200 uppercase">
              {cursorText}
            </span>
          )}
        </div>
      </div>

      {/* Central dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400 transition-all duration-150 ${
            cursorText ? 'h-0 w-0 opacity-0' : hovering ? 'h-1.5 w-1.5 opacity-90' : 'h-1.5 w-1.5 opacity-100'
          }`}
        />
      </div>
    </div>
  );
}
