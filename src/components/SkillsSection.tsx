import { AnimatePresence, motion } from 'framer-motion';
import { Boxes, Brain, Code2, Globe, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES, type SkillItem } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'ar-vr-3d': Boxes,
  'ai-ml': Brain,
  'web-dev': Globe,
};

export function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(
    SKILL_CATEGORIES[1].skills[1], // Three.js as initial highlight
  );

  const visibleCategories =
    activeCategoryId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategoryId);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="space-y-3">
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-cyan-400">
              02 // Technical Constellation
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Skills &amp; <span className="text-gradient-cosmic">Technologies</span>
            </h2>
            <p className="max-w-xl text-sm text-slate-400 sm:text-base">
              Hover or tap any technology node to inspect how I use it across spatial computing, simulations, and software.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategoryId('all')}
              className={`rounded-xl px-3.5 py-2 font-mono-code text-xs uppercase tracking-wider transition ${
                activeCategoryId === 'all'
                  ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                  : 'border border-white/10 bg-slate-900/60 text-slate-400 hover:border-white/25 hover:text-slate-200'
              }`}
            >
              All Systems
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`rounded-xl px-3.5 py-2 font-mono-code text-xs uppercase tracking-wider transition ${
                  activeCategoryId === cat.id
                    ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                    : 'border border-white/10 bg-slate-900/60 text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Live Inspector Banner */}
        <div className="glass-panel mb-10 flex min-h-[92px] flex-col justify-between gap-4 rounded-2xl border-cyan-400/20 p-5 sm:flex-row sm:items-center">
          <AnimatePresence mode="wait">
            {hoveredSkill && (
              <motion.div
                key={hoveredSkill.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: hoveredSkill.accent,
                      boxShadow: `0 0 14px ${hoveredSkill.accent}`,
                    }}
                  />
                  <span className="font-display text-lg font-bold text-white">
                    {hoveredSkill.name}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono-code text-[11px] text-cyan-300">
                    {hoveredSkill.stage}
                  </span>
                </div>
                <p className="text-sm text-slate-300">{hoveredSkill.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="hidden items-center gap-1.5 font-mono-code text-[11px] text-slate-500 lg:flex">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>HOVER_NODE_TO_INSPECT</span>
          </div>
        </div>

        {/* Floating Interactive Category Orbit Grids */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-3xl"
                  style={{ backgroundColor: category.accentColor }}
                />

                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p
                      className="font-mono-code text-xs font-semibold tracking-widest"
                      style={{ color: category.accentColor }}
                    >
                      {category.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70"
                    style={{ color: category.accentColor }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const isSelected = hoveredSkill?.name === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onFocus={() => setHoveredSkill(skill)}
                        onClick={() => setHoveredSkill(skill)}
                        className={`group relative flex items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-sm font-medium transition ${
                          isSelected
                            ? 'border-cyan-400/60 bg-cyan-500/15 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                            : 'border-white/10 bg-slate-900/65 text-slate-300 hover:border-cyan-400/35 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                          style={{ backgroundColor: skill.accent }}
                        />
                        <span>{skill.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
