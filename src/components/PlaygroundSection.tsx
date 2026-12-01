import { motion } from 'framer-motion';
import { Atom, Orbit, Shapes, Sliders, Sparkles } from 'lucide-react';
import { Suspense, lazy, useState } from 'react';
import type { PlaygroundMode } from './three/PlaygroundCanvas';

const PlaygroundCanvas = lazy(() =>
  import('./three/PlaygroundCanvas').then((m) => ({
    default: m.PlaygroundCanvas,
  })),
);

const MODES: { id: PlaygroundMode; label: string; icon: typeof Atom; desc: string }[] = [
  {
    id: 'vortex',
    label: 'Particle Vortex',
    icon: Sparkles,
    desc: '1,800 interactive particles reacting to cursor gravity & orbital wave motion.',
  },
  {
    id: 'quantum-wave',
    label: 'Quantum Wave Shader',
    icon: Atom,
    desc: 'Custom GLSL two-source wave interference shader with cursor ripple perturbation.',
  },
  {
    id: 'morph-lattice',
    label: 'Geometric Morph',
    icon: Shapes,
    desc: 'Mouse-tracked 3D torus knot & orbiting polyhedral satellites.',
  },
];

export function PlaygroundSection() {
  const [mode, setMode] = useState<PlaygroundMode>('vortex');
  const [energy, setEnergy] = useState<number>(1.1);
  const [wireframe, setWireframe] = useState<boolean>(false);

  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <section id="playground" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 space-y-3"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-cyan-400">
            05 // Interactive WebGL Lab
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Experiment with My{' '}
            <span className="text-gradient-cosmic">Digital World</span>
          </h2>
          <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
            Move your cursor across the canvas, drag to orbit in 3D, or switch between real-time WebGL experiments below.
          </p>
        </motion.div>

        <div className="glass-panel overflow-hidden rounded-3xl border-cyan-400/20">
          {/* Controls Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-slate-950/60 p-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex flex-wrap gap-2">
              {MODES.map((item) => {
                const Icon = item.icon;
                const isActive = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                        : 'border border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2.5 text-xs text-slate-300">
                <Sliders className="h-3.5 w-3.5 text-cyan-400" />
                <span className="font-mono-code">Energy</span>
                <input
                  type="range"
                  min={0.3}
                  max={2.4}
                  step={0.1}
                  value={energy}
                  onChange={(e) => setEnergy(parseFloat(e.target.value))}
                  className="h-1.5 w-24 cursor-pointer accent-cyan-400"
                />
              </label>

              {mode !== 'vortex' && (
                <button
                  type="button"
                  onClick={() => setWireframe((w) => !w)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-code text-xs transition ${
                    wireframe
                      ? 'border-purple-400/50 bg-purple-500/20 text-purple-200'
                      : 'border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <Orbit className="h-3.5 w-3.5" />
                  Wireframe: {wireframe ? 'ON' : 'OFF'}
                </button>
              )}
            </div>
          </div>

          {/* 3D Canvas Stage */}
          <div className="relative h-[400px] w-full bg-[#040712] sm:h-[480px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center font-mono-code text-xs text-cyan-300">
                  INITIALIZING_WEBGL_LAB...
                </div>
              }
            >
              <PlaygroundCanvas mode={mode} energy={energy} wireframe={wireframe} />
            </Suspense>

            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="rounded-xl border border-white/10 bg-slate-950/75 px-3.5 py-2 backdrop-blur-md">
                <p className="text-xs text-slate-300">{activeMode.desc}</p>
              </div>
              <div className="rounded-xl border border-cyan-400/20 bg-slate-950/75 px-3 py-1.5 font-mono-code text-[11px] text-cyan-300 backdrop-blur-md">
                DRAG_TO_ORBIT • MOVE_CURSOR
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
