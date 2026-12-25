import { useState } from 'react';
import { ArrowUpRight, Cpu, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { projectsData, type ProjectItem } from '../../data/projects';
import { editorialEase } from '../../animations/variants';
import { GithubIcon } from '../UI/BrandIcons';
import { MagneticButton } from '../UI/MagneticButton';
import { TiltCard } from '../UI/TiltCard';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const flagship = projectsData.find((p) => p.featured) ?? projectsData[0];
  const secondaryProjects = projectsData.filter((p) => p.id !== flagship.id);

  return (
    <section id="projects" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-indigo-400 uppercase">
                04 / Selected Work
              </span>
              <span className="h-[1px] w-12 bg-white/15" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
              Featured engineering projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            From local-first AI agent runtime infrastructure to Terraform cloud automation and
            high-concurrency backend microservices.
          </p>
        </motion.div>

        {/* FLAGSHIP PROJECT — AgesOS Full-Width 3D Tilt Presentation */}
        <motion.article
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: editorialEase }}
          className="mb-10"
        >
          <TiltCard
            maxTilt={3}
            className="group relative rounded-3xl border border-indigo-400/25 bg-gradient-to-br from-[#111115] via-[#0D0D12] to-[#09090B] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-200">
                    <Cpu className="h-3.5 w-3.5" />
                    FLAGSHIP PROJECT · {flagship.number}
                  </span>
                  <span className="font-mono text-xs text-[#71717A]">{flagship.category}</span>
                </div>

                <h3 className="font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
                  {flagship.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-indigo-300/90 sm:text-sm">
                  {flagship.tagline}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {flagship.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {flagship.highlights.slice(0, 4).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs text-[#FAFAFA] sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {flagship.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-indigo-400/45 hover:text-[#FAFAFA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={() => setSelectedProject(flagship)}
                    cursorText="DETAILS"
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
                  >
                    <Maximize2 className="h-4 w-4" />
                    <span>Inspect Architecture</span>
                  </MagneticButton>

                  {flagship.githubUrl && (
                    <MagneticButton
                      href={flagship.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      cursorText="CODE"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-indigo-400/50"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-indigo-300" />
                    </MagneticButton>
                  )}
                </div>
              </div>

              <div
                onClick={() => setSelectedProject(flagship)}
                data-cursor-text="OPEN"
                className="cursor-pointer transition-transform duration-500 group-hover:scale-[1.01] lg:col-span-6"
              >
                <ProjectVisual type={flagship.visualType} />
              </div>
            </div>
          </TiltCard>
        </motion.article>

        {/* SECONDARY PROJECTS — 3D Tilt Asymmetric Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: editorialEase }}
              className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <TiltCard
                maxTilt={5}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-300 hover:border-indigo-400/40"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs text-indigo-300">
                      {project.number} · {project.category}
                    </span>
                  </div>

                  <div
                    onClick={() => setSelectedProject(project)}
                    data-cursor-text="OPEN"
                    className="mb-5 cursor-pointer transition-transform duration-300 group-hover:scale-[1.01]"
                  >
                    <ProjectVisual type={project.visualType} />
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#FAFAFA] transition-colors group-hover:text-indigo-200">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      data-cursor-text="VIEW"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200"
                    >
                      <span>Project Details</span>
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        data-cursor-text="CODE"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Repo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
