import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Cloud, Container, Globe, Server } from 'lucide-react';
import { motion } from 'motion/react';
import { personalData } from '../../data/personal';
import { editorialEase } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const phaseIcons = [Cloud, Server, Container];

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="mb-14"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-indigo-400 uppercase">
              03 / Experience
            </span>
            <span className="h-[1px] w-12 bg-white/15" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
            Hands-on Cloud &amp; DevOps internship
          </h2>
        </motion.div>

        {personalData.experience.map((exp) => (
          <div key={exp.id} className="relative pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-[2px] bg-white/[0.08]"
            >
              <div
                ref={lineRef}
                className="h-full w-full origin-top bg-gradient-to-b from-indigo-400 via-violet-400 to-indigo-400/20"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: editorialEase }}
              className="relative rounded-2xl border border-white/[0.08] bg-[#111115] p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-indigo-400 bg-[#09090B] sm:-left-[47px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              </span>

              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 md:flex-row md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-bold text-[#FAFAFA]">{exp.role}</h3>
                    <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-0.5 font-mono text-xs text-indigo-200">
                      {exp.company}
                    </span>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {exp.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 font-mono text-xs text-[#A1A1AA] md:items-end md:text-right">
                  <span className="inline-flex items-center gap-1.5 text-[#FAFAFA]">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#71717A]">
                    <Globe className="h-3.5 w-3.5 text-indigo-400/70" />
                    {exp.mode} · 16 Weeks
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {exp.phases.map((phase, idx) => {
                  const Icon = phaseIcons[idx] ?? Cloud;
                  return (
                    <motion.div
                      key={phase.phase}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: editorialEase }}
                      className="rounded-xl border border-white/[0.06] bg-[#09090B]/75 p-5 transition-colors hover:border-indigo-400/40"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-wider text-indigo-300 uppercase">
                          {phase.phase}
                        </span>
                        <Icon className="h-4 w-4 text-[#71717A]" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                        {phase.title}
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {phase.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#A1A1AA]"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400/80" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
