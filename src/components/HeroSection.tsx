import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail, Sparkles } from 'lucide-react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

const HeroCanvas = lazy(() =>
  import('./three/HeroCanvas').then((m) => ({ default: m.HeroCanvas })),
);

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.heroRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-24 pb-16"
    >
      {/* Interactive 3D Universe Background */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      {/* Subtle radial readability vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#03050c]/90 via-[#03050c]/55 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-2xl space-y-6"
        >
          {/* Futuristic Status Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono-code text-xs uppercase tracking-widest text-cyan-200">
              {PERSONAL_INFO.location}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient-cosmic block sm:inline">
              {PERSONAL_INFO.name}.
            </span>
          </h1>

          {/* Animated Role Cycling */}
          <div className="flex flex-wrap items-center gap-2.5 text-lg sm:text-2xl">
            <span className="font-mono-code text-sm uppercase tracking-wider text-slate-400">
              &gt;
            </span>
            <div className="relative h-8 min-w-[260px] overflow-hidden sm:h-9">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PERSONAL_INFO.heroRoles[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0 font-display font-semibold text-cyan-300"
                >
                  {PERSONAL_INFO.heroRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtitle */}
          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PERSONAL_INFO.heroSubtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,211,238,0.55)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-slate-800/80"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>Let&apos;s Connect</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs uppercase tracking-widest text-slate-400 transition hover:text-cyan-300"
      >
        <span className="font-mono-code text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-cyan-400" />
        </motion.div>
      </motion.button>
    </section>
  );
}
