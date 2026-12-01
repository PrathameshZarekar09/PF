import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { LEARNING_JOURNEY } from '../data/portfolio';
import { usePrefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.journey-node-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 space-y-3"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-cyan-400">
            04 // Evolution
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Learning <span className="text-gradient-cosmic">Journey</span>
          </h2>
          <p className="max-w-xl text-sm text-slate-400 sm:text-base">
            A continuous progression across computer science, spatial computing, 3D web, and intelligent systems.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-0.5 bg-slate-800 sm:left-5"
          />
          {/* Animated glowing line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.6)] sm:left-5"
          />

          <div className="space-y-8">
            {LEARNING_JOURNEY.map((item, idx) => (
              <div key={item.id} className="journey-node-card relative">
                {/* Glowing Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-slate-950 sm:-left-[34px]"
                  style={{
                    backgroundColor: item.accent,
                    boxShadow: `0 0 18px ${item.accent}`,
                  }}
                />

                <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-code text-xs font-semibold uppercase tracking-widest"
                      style={{ color: item.accent }}
                    >
                      0{idx + 1} // {item.phase}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-slate-900/70 px-2.5 py-1 font-mono-code text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
