import { motion } from 'framer-motion';
import {
  AlertCircle,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { useState, type FormEvent } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (PERSONAL_INFO.socials.email) {
      const mailto = `mailto:${PERSONAL_INFO.socials.email}?subject=${encodeURIComponent(
        formData.subject || 'Portfolio Inquiry',
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
      )}`;
      window.location.href = mailto;
      setNotice('Opening your default email client to send this message.');
      return;
    }

    setNotice(
      'Form backend / email service is not configured yet. Add your email or backend endpoint in src/data/portfolio.ts & ContactSection.tsx to enable live submissions.',
    );
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle animated cosmic background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 space-y-3 text-center"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-cyan-400">
            06 // Transmission
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Have an idea?{' '}
            <span className="text-gradient-cosmic">
              Let&apos;s build something extraordinary.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Connect With Me
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Open to collaborating on AR/VR experiences, WebXR experiments, creative coding, and AI/ML explorations.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <MapPin className="h-5 w-5 text-cyan-400" />
                  <div>
                    <p className="font-mono-code text-[11px] uppercase text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-400/45 hover:bg-slate-800/70"
                >
                  <GithubIcon className="h-5 w-5 text-cyan-300" />
                  <div>
                    <p className="font-mono-code text-[11px] uppercase text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      @PrathameshZarekar09
                    </p>
                  </div>
                </a>

                {/* LinkedIn (Editable Placeholder) */}
                {PERSONAL_INFO.socials.linkedin ? (
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-400/45"
                  >
                    <LinkedinIcon className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="font-mono-code text-[11px] uppercase text-slate-400">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-900/35 p-4">
                    <LinkedinIcon className="h-5 w-5 text-slate-500" />
                    <div>
                      <p className="font-mono-code text-[11px] uppercase text-slate-500">
                        LinkedIn
                      </p>
                      <p className="text-xs text-slate-400">
                        Placeholder — add URL in src/data/portfolio.ts
                      </p>
                    </div>
                  </div>
                )}

                {/* Email (Editable Placeholder) */}
                {PERSONAL_INFO.socials.email ? (
                  <a
                    href={`mailto:${PERSONAL_INFO.socials.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-400/45"
                  >
                    <Mail className="h-5 w-5 text-purple-400" />
                    <div>
                      <p className="font-mono-code text-[11px] uppercase text-slate-400">
                        Email
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        {PERSONAL_INFO.socials.email}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-900/35 p-4">
                    <Mail className="h-5 w-5 text-slate-500" />
                    <div>
                      <p className="font-mono-code text-[11px] uppercase text-slate-500">
                        Email
                      </p>
                      <p className="text-xs text-slate-400">
                        Placeholder — add email in src/data/portfolio.ts
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass-panel space-y-5 rounded-3xl p-7 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="Project collaboration, WebXR, AI/ML..."
                className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about your idea..."
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            {notice && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{notice}</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.3)] transition hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)] sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
