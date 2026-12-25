import { Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { personalData } from '../../data/personal';
import { editorialEase } from '../../animations/variants';
import { TiltCard } from '../UI/TiltCard';

export function Certifications() {
  return (
    <section id="certifications" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-indigo-400 uppercase">
                05 / Credentials
              </span>
              <span className="h-[1px] w-12 bg-white/15" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#FAFAFA] sm:text-3xl">
              Certifications
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {personalData.certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: editorialEase }}
            >
              <TiltCard maxTilt={5} className="group relative h-full rounded-2xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-300 hover:border-indigo-400/40">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300 transition-colors group-hover:bg-indigo-500/25">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-indigo-300 uppercase">
                    {cert.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#FAFAFA]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{cert.description}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-[#71717A]">
                <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400/80" />
                <span>Verified Skill Track</span>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
