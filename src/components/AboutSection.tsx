import { motion } from 'framer-motion';
import { Cpu, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_STATS, PERSONAL_INFO } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 space-y-3"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-cyan-400">
            01 // Identity &amp; Vision
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            About <span className="text-gradient-cosmic">Me</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-10 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-200">
                <GraduationCap className="h-3.5 w-3.5 text-purple-300" />
                {PERSONAL_INFO.education.degree}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-200">
                <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-6">
              {PERSONAL_INFO.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 font-mono-code text-xs text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: University + Editable Stats */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono-code text-xs uppercase tracking-wider text-cyan-400">
                    Education
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.education.institution}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-300">
                {PERSONAL_INFO.education.degree}
              </p>
            </motion.div>

            {/* Animated Statistics (Editable Placeholders) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {ABOUT_STATS.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-300">{stat.label}</p>
                    <p className="mt-0.5 font-mono-code text-[11px] text-slate-500">
                      {stat.value !== null ? 'Verified' : stat.helperText}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-purple-400/70" />
                    <span className="font-display text-2xl font-bold tracking-tight text-gradient-cosmic">
                      {stat.value !== null ? stat.value : stat.placeholder}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
