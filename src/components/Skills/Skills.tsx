import { useState } from 'react';
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { skillCategories, type SkillItem } from '../../data/skills';
import { editorialEase } from '../../animations/variants';
import { TiltCard } from '../UI/TiltCard';

const categoryMeta: Record<string, { icon: typeof Code2; tag: string }> = {
  languages: { icon: Code2, tag: 'CORE' },
  backend: { icon: Server, tag: 'API' },
  frontend: { icon: Layers, tag: 'UI' },
  databases: { icon: Database, tag: 'DATA' },
  cloud: { icon: Cloud, tag: 'INFRA' },
  tools: { icon: Wrench, tag: 'WORKFLOW' },
};

const stackLayers = [
  { id: 'frontend', label: 'Client Layer', detail: 'React · TypeScript · Tailwind' },
  { id: 'backend', label: 'Service Layer', detail: 'FastAPI · Spring Boot · Flask' },
  { id: 'databases', label: 'Persistence', detail: 'PostgreSQL · Redis · ChromaDB' },
  { id: 'cloud', label: 'Cloud & IaC', detail: 'AWS · Terraform · Docker' },
];

function CustomSkillBadge({ name, slug }: { name: string; slug: string }) {
  const [errored, setErrored] = useState(false);

  // Reliable crisp inline SVGs for cloud/IDE/API items where CDN slugs vary
  if (name.startsWith('AWS') || name === 'Amazon ECR') {
    return <Cloud className="h-4.5 w-4.5 text-amber-300" />;
  }
  if (name === 'VS Code') {
    return <Terminal className="h-4.5 w-4.5 text-indigo-300" />;
  }
  if (name === 'REST APIs') {
    return <Server className="h-4.5 w-4.5 text-indigo-300" />;
  }
  if (name === 'ChromaDB') {
    return <Cpu className="h-4.5 w-4.5 text-violet-300" />;
  }

  if (errored) {
    return <Code2 className="h-4.5 w-4.5 text-indigo-300" />;
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/e4e4e7`}
      alt={`${name} icon`}
      loading="lazy"
      onError={() => setErrored(true)}
      className="h-4.5 w-4.5 object-contain opacity-85 transition-all duration-200 group-hover/skill:scale-110 group-hover/skill:opacity-100"
    />
  );
}

function SkillTile({ skill }: { skill: SkillItem }) {
  return (
    <motion.div
      title={`${skill.name} — ${skill.role}`}
      whileHover={{ y: -2, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className="group/skill relative flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#09090B]/90 px-3.5 py-2.5 transition-colors duration-200 hover:border-indigo-400/50 hover:bg-[#18181F]"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] transition-colors group-hover/skill:border-indigo-400/35 group-hover/skill:bg-indigo-500/15">
        <CustomSkillBadge name={skill.name} slug={skill.slug} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-xs font-semibold text-[#FAFAFA] transition-colors group-hover/skill:text-indigo-200 sm:text-sm">
          {skill.name}
        </p>
        <p className="truncate font-mono text-[10px] text-[#71717A]">{skill.role}</p>
      </div>

      {/* Hover Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 rounded-md border border-indigo-400/35 bg-[#09090B] px-2.5 py-1 font-mono text-[10px] whitespace-nowrap text-indigo-200 opacity-0 shadow-xl transition-opacity duration-200 group-hover/skill:opacity-100"
      >
        {skill.name}
      </span>
    </motion.div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  const totalCount = skillCategories.reduce((acc, c) => acc + c.skills.length, 0);

  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Filter Bar */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: editorialEase }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-indigo-400 uppercase">
                02 / Tech Stack
              </span>
              <span className="h-[1px] w-12 bg-white/15" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
              Tools, languages &amp; infrastructure
            </h2>
          </motion.div>

          {/* Animated Sliding Pill Filter */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#111115] p-1.5" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                activeCategory === 'all' ? 'text-white' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              {activeCategory === 'all' && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-indigo-500/25 ring-1 ring-indigo-400/40"
                />
              )}
              <span className="relative z-10">All ({totalCount})</span>
            </button>
            {skillCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    isSelected ? 'text-white' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-indigo-500/25 ring-1 ring-indigo-400/40"
                    />
                  )}
                  <span className="relative z-10">{cat.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive End-to-End Stack Synergy Flow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.08] bg-[#111115]/70 p-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stackLayers.map((layer, idx) => {
            const isActive = activeCategory === layer.id || hoveredLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onMouseEnter={() => setHoveredLayer(layer.id)}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() =>
                  setActiveCategory((prev) => (prev === layer.id ? 'all' : layer.id))
                }
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                  isActive
                    ? 'border-indigo-400/50 bg-indigo-500/10'
                    : 'border-white/[0.06] bg-[#09090B]/60 hover:border-white/15'
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] tracking-wider text-indigo-300 uppercase">
                    0{idx + 1} · {layer.label}
                  </span>
                  <p className="mt-0.5 font-mono text-xs text-[#FAFAFA]">{layer.detail}</p>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Categorized 3D Tilt Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const meta = categoryMeta[category.id] ?? { icon: Code2, tag: 'TECH' };
              const Icon = meta.icon;
              const isHighlighted = hoveredLayer === category.id;

              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: editorialEase }}
                  className={visibleCategories.length === 1 ? 'md:col-span-2 lg:col-span-3' : ''}
                >
                  <TiltCard
                    maxTilt={4}
                    className={`h-full rounded-2xl border p-6 transition-colors duration-300 ${
                      isHighlighted
                        ? 'border-indigo-400/55 bg-[#15151C]'
                        : 'border-white/[0.08] bg-[#111115]'
                    }`}
                  >
                    <div className="mb-5 flex items-start justify-between border-b border-white/[0.07] pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#FAFAFA] sm:text-lg">
                            {category.title}
                          </h3>
                          <p className="font-mono text-[11px] text-[#71717A]">{category.subtitle}</p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                        {category.skills.length}
                      </span>
                    </div>

                    <div
                      className={`grid gap-2.5 ${
                        visibleCategories.length === 1
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                          : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2'
                      }`}
                    >
                      {category.skills.map((skill) => (
                        <SkillTile key={skill.name} skill={skill} />
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
