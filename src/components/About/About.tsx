import { GraduationCap, Layers, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { personalData } from '../../data/personal';
import { editorialEase, fadeUpVariant } from '../../animations/variants';

export function About() {
  return (
    <section id="about" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Eyebrow */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-12 flex items-center gap-3"
        >
          <span className="font-mono text-xs tracking-[0.2em] text-indigo-400 uppercase">01 / About</span>
          <span className="h-[1px] w-12 bg-white/15" />
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl leading-[1.15] font-bold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
              Designing practical software from{' '}
              <span className="text-indigo-300">backend logic</span> to{' '}
              <span className="text-amber-200">cloud runtime</span>.
            </h2>

            {/* Education Card (No college/university name per constraints) */}
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#111115] p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[#71717A] uppercase">
                    Education · Class of {personalData.education.year}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#FAFAFA]">
                    {personalData.education.degree}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: editorialEase }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {personalData.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Primary Professional Focus */}
            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[#71717A] uppercase">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                <span>Primary Technical Focus</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {personalData.about.focusAreas.map((area) => (
                  <motion.span
                    key={area}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111115] px-3.5 py-1.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-indigo-400/50 hover:text-indigo-200"
                  >
                    <Layers className="h-3 w-3 text-indigo-400/80" />
                    {area}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
