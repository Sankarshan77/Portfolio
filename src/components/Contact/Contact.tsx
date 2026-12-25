import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { personalData } from '../../data/personal';
import { editorialEase } from '../../animations/variants';
import { GithubIcon, LinkedinIcon } from '../UI/BrandIcons';
import { MagneticButton } from '../UI/MagneticButton';

const subjects = ['Project Inquiry', 'Internship / Role', 'Collaboration', 'General'];

export function Contact() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'mailto' | 'error'>('idle');
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(subjects[0]);
  const [message, setMessage] = useState('');

  const hasEndpoint = Boolean(personalData.contactFormEndpoint.trim());
  const hasEmail = Boolean(personalData.email.trim());
  const canSend = hasEndpoint || hasEmail;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(personalData.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSend) return;

    if (hasEndpoint) {
      setFormState('submitting');
      try {
        const res = await fetch(personalData.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email: senderEmail,
            subject: `[Portfolio] ${subject}`,
            message,
          }),
        });
        if (res.ok) {
          setFormState('success');
          setName('');
          setSenderEmail('');
          setMessage('');
        } else {
          setFormState('error');
        }
      } catch {
        setFormState('error');
      }
      return;
    }

    // Genuine mailto fallback when personalData.email is configured without a form API endpoint
    if (hasEmail) {
      const mailtoSubject = encodeURIComponent(`[Portfolio · ${subject}] from ${name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
      );
      window.location.href = `mailto:${personalData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setFormState('mailto');
    }
  };

  return (
    <section id="contact" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left CTA & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="lg:col-span-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-indigo-400 uppercase">
                06 / Contact
              </span>
              <span className="h-[1px] w-12 bg-white/15" />
            </div>

            <h2 className="font-display text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl lg:text-5xl">
              Have an interesting idea?{' '}
              <span className="text-indigo-300">Let&apos;s build something meaningful.</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A1A1AA]">
              Whether it&apos;s backend architecture, cloud infrastructure, or AI agent systems,
              reach out directly or send a message using the form.
            </p>

            {/* Direct Info Cards */}
            <div className="mt-8 space-y-3">
              {/* Phone Card */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <a
                  href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 text-[#FAFAFA] transition-colors hover:text-indigo-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] text-[#71717A] uppercase">Phone</p>
                    <p className="font-display text-sm font-semibold">{personalData.phone}</p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  data-cursor-text="COPY"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-indigo-400/40 hover:text-indigo-200"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Email Card */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-indigo-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#71717A] uppercase">Email</p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${personalData.email}`}
                        className="block truncate font-display text-sm font-semibold text-[#FAFAFA] transition-colors hover:text-indigo-300"
                      >
                        {personalData.email}
                      </a>
                    ) : (
                      <p className="truncate font-mono text-xs text-[#71717A]">
                        Set in <code className="text-[#A1A1AA]">src/data/personal.ts</code>
                      </p>
                    )}
                  </div>
                </div>

                {hasEmail && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    data-cursor-text="COPY"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-indigo-400/40 hover:text-indigo-200"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-indigo-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] text-[#71717A] uppercase">Location</p>
                  <p className="font-display text-sm font-semibold text-[#FAFAFA]">
                    {personalData.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Connect Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                cursorText="IN"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                cursorText="GH"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-indigo-400/50"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Complete Emailing System */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: editorialEase }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#111115] p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                    Send a Direct Message
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#71717A]">
                    {hasEndpoint
                      ? 'Direct API delivery enabled'
                      : hasEmail
                        ? 'Opens your email client pre-filled'
                        : 'Configure email or form endpoint in src/data/personal.ts'}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                    canSend
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-amber-400/30 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      canSend ? 'bg-emerald-400' : 'bg-amber-300'
                    }`}
                  />
                  {canSend ? 'Ready' : 'Setup Required'}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Topic / Subject Selector */}
                <div>
                  <label className="mb-2 block font-mono text-[11px] tracking-wider text-[#71717A] uppercase">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {subjects.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSubject(item)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
                          subject === item
                            ? 'border border-indigo-400/60 bg-indigo-500/20 text-indigo-200'
                            : 'border border-white/10 bg-[#09090B] text-[#A1A1AA] hover:border-white/25 hover:text-[#FAFAFA]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#71717A] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-[#FAFAFA] placeholder-[#52525B] transition-colors focus:border-indigo-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#71717A] uppercase"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-[#FAFAFA] placeholder-[#52525B] transition-colors focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#71717A] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell me about the project, role, or architecture challenge..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-[#FAFAFA] placeholder-[#52525B] transition-colors focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                {!canSend && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-3.5 font-mono text-xs text-amber-200/90">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>
                      To activate sending, add your <code className="text-white">email</code> or{' '}
                      <code className="text-white">contactFormEndpoint</code> (e.g., Formspree /
                      Web3Forms) in <code className="text-white">src/data/personal.ts</code>.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!canSend || formState === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {formState === 'submitting'
                      ? 'Sending Message...'
                      : hasEndpoint
                        ? 'Send Message'
                        : hasEmail
                          ? 'Compose Email'
                          : 'Configure Email in personal.ts'}
                  </span>
                </button>

                {formState === 'success' && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 font-mono text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Message delivered successfully. Thank you for reaching out!</span>
                  </div>
                )}
                {formState === 'mailto' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 p-3 font-mono text-xs text-indigo-200">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 shrink-0" />
                      <span>Email draft opened in your default mail client.</span>
                    </div>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
                        personalData.email
                      )}&su=${encodeURIComponent(
                        `[Portfolio · ${subject}] from ${name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-3 py-1 text-[11px] text-white transition-colors hover:bg-indigo-500/35"
                    >
                      <span>Open in Gmail</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                )}
                {formState === 'error' && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>Unable to deliver right now. Please try LinkedIn or Phone directly.</span>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
