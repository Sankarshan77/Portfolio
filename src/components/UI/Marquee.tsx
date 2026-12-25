import { useReducedMotion } from '../../hooks/useReducedMotion';

const marqueeItems = [
  'Backend Engineering',
  'Autonomous AI Agents',
  'Python & FastAPI',
  'Java & Spring Boot',
  'Terraform IaC',
  'AWS Cloud & Docker',
  'Redis & PostgreSQL',
  'System Architecture',
];

export function Marquee() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#111115]/80 py-4 select-none"
    >
      {/* Left/Right fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#09090B] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#09090B] to-transparent sm:w-32" />

      <div
        className={`flex w-max items-center gap-8 ${
          reducedMotion ? '' : 'animate-[marquee_34s_linear_infinite] hover:[animation-play-state:paused]'
        }`}
      >
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs tracking-[0.22em] text-[#A1A1AA] uppercase transition-colors hover:text-indigo-300">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-indigo-400/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
