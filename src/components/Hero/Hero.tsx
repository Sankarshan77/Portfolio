import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Download,
  MapPin,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { personalData } from '../../data/personal';
import { editorialEase } from '../../animations/variants';
import { GithubIcon, LinkedinIcon } from '../UI/BrandIcons';
import { KineticText } from '../UI/KineticText';
import { MagneticButton } from '../UI/MagneticButton';
import { TiltCard } from '../UI/TiltCard';
import { AuroraCanvas } from './AuroraCanvas';

interface HeroProps {
  ready: boolean;
  onNavigate: (target: string) => void;
}

const architectureTabs = [
  {
    id: 'agents',
    label: 'Agent Runtime',
    icon: Cpu,
    title: 'AgesOS Core',
    subtitle: 'Local-first autonomous agent execution',
    specs: [
      { k: 'Scheduler', v: 'Async Task Queue' },
      { k: 'Memory', v: 'SQLite + ChromaDB' },
      { k: 'Safety', v: 'Permission & Policy Engine' },
      { k: 'Recovery', v: 'Checkpointing & Observability' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & IaC',
    icon: Cloud,
    title: 'AWS + Terraform',
    subtitle: 'Declarative two-tier & container infra',
    specs: [
      { k: 'Network', v: 'VPC · Public / Private Subnets' },
      { k: 'Compute', v: 'EC2 · Docker · Amazon ECR' },
      { k: 'Security', v: 'IAM Roles · Security Groups' },
      { k: 'Storage', v: 'S3 · Terraform State' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend APIs',
    icon: Database,
    title: 'Python & Java',
    subtitle: 'High-concurrency services & guardrails',
    specs: [
      { k: 'Frameworks', v: 'FastAPI · Flask · Spring Boot' },
      { k: 'Concurrency', v: 'Atomic Redis INCR Guardrails' },
      { k: 'Databases', v: 'PostgreSQL · MySQL · MongoDB' },
      { k: 'ORM', v: 'SQLAlchemy · Alembic' },
    ],
  },
];

export function Hero({ ready, onNavigate }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const currentSpec = architectureTabs[activeTab];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-24"
    >
      {/* Flowing Aurora Ribbon Canvas + Grid */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-50" />
      <AuroraCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-600/[0.12] blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-violet-600/[0.09] blur-[150px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, ease: editorialEase }}
              className="mb-7 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 font-mono text-xs text-indigo-200">
                <MapPin className="h-3.5 w-3.5 text-indigo-300" />
                {personalData.shortLocation}
              </span>

              <div className="inline-flex h-8 items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.03] px-3.5 font-mono text-xs text-[#A1A1AA]">
                <span className="mr-2 h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalData.roles[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: editorialEase }}
                  >
                    {personalData.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ duration: 0.6, delay: 0.08, ease: editorialEase }}
              className="mb-3 font-mono text-xs tracking-[0.24em] text-[#A1A1AA] uppercase sm:text-sm"
            >
              {personalData.name}
            </motion.p>

            {/* 3D Perspective Word-by-Word Kinetic Headline */}
            <h1 className="font-display text-4xl leading-[1.03] font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-6xl xl:text-[4.25rem]">
              <KineticText
                text="Building intelligent systems. Engineering what comes next."
                ready={ready}
                delay={0.14}
                highlightFrom={3}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.45, ease: editorialEase }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {personalData.subHeadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.55, ease: editorialEase }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                onClick={() => onNavigate('#projects')}
                cursorText="VIEW"
                className="group inline-flex items-center gap-2.5 rounded-full bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(99,102,241,0.35)] transition-all hover:bg-indigo-400 hover:shadow-[0_0_44px_rgba(129,140,248,0.5)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                onClick={() => onNavigate('#contact')}
                cursorText="TALK"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#FAFAFA] backdrop-blur-sm transition-all hover:border-indigo-400/60 hover:bg-white/[0.07]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowDownRight className="h-4 w-4 text-indigo-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              {personalData.resumeUrl && (
                <MagneticButton
                  href={personalData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#FAFAFA]"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume</span>
                </MagneticButton>
              )}

              <div className="flex items-center gap-2.5 sm:ml-2">
                <MagneticButton
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="Sankarshan Mule on GitHub"
                  cursorText="GH"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-indigo-400/60 hover:text-indigo-300"
                >
                  <GithubIcon className="h-4.5 w-4.5" />
                </MagneticButton>
                <MagneticButton
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="Sankarshan Mule on LinkedIn"
                  cursorText="IN"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-indigo-400/60 hover:text-indigo-300"
                >
                  <LinkedinIcon className="h-4.5 w-4.5" />
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          {/* Right Column — 3D Tilt Interactive Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.96 }}
            transition={{ duration: 0.85, delay: 0.32, ease: editorialEase }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-indigo-500/15 via-violet-500/10 to-amber-300/10 blur-2xl"
            />

            <TiltCard
              maxTilt={5}
              className="rounded-2xl border border-white/[0.12] bg-[#111115]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                  <span className="ml-2 font-mono text-[11px] text-[#71717A]">
                    architecture.spec
                  </span>
                </div>
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
                  B.TECH CS &apos;{personalData.education.year.slice(-2)}
                </span>
              </div>

              <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.06] bg-[#09090B] p-1">
                {architectureTabs.map((tab, idx) => {
                  const Icon = tab.icon;
                  const active = idx === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`relative flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 font-mono text-[11px] transition-colors ${
                        active ? 'text-indigo-200' : 'text-[#71717A] hover:text-[#A1A1AA]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-tab-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-indigo-500/20"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                      <span className="relative z-10 truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSpec.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: editorialEase }}
                  className="space-y-4"
                >
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#FAFAFA]">
                      {currentSpec.title}
                    </h2>
                    <p className="font-mono text-xs text-[#71717A]">{currentSpec.subtitle}</p>
                  </div>

                  <div className="space-y-2">
                    {currentSpec.specs.map((row) => (
                      <div
                        key={row.k}
                        className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.06] bg-[#09090B]/85 px-3.5 py-2.5"
                      >
                        <span className="font-mono text-[11px] text-[#71717A]">{row.k}</span>
                        <span className="text-right font-mono text-xs text-[#FAFAFA]">{row.v}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#71717A]">
                <span>Flagship: AgesOS</span>
                <button
                  type="button"
                  onClick={() => onNavigate('#projects')}
                  className="inline-flex items-center gap-1 text-indigo-300 transition-colors hover:text-indigo-200"
                >
                  <span>Inspect projects</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => onNavigate('#about')}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#71717A] transition-colors hover:text-indigo-300 sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <span className="relative h-7 w-[1px] overflow-hidden bg-white/15">
          <span className="absolute top-0 left-0 h-3 w-full animate-bounce bg-indigo-400" />
        </span>
      </motion.button>
    </section>
  );
}
