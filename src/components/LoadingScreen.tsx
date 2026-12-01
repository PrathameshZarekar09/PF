import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';
import { usePrefersReducedMotion } from '../utils/webgl';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(() => (reducedMotion ? 100 : 0));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 200);
      return () => clearTimeout(timer);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = prev < 70 ? 7 : 12;
        return Math.min(100, prev + increment);
      });
    }, 38);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (progress >= 100) {
      const doneTimer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 320);
      return () => clearTimeout(doneTimer);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03050c] px-6"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-500/20 border-t-cyan-400" />
              <div
                className="absolute inset-2 animate-spin rounded-full border-2 border-purple-500/20 border-b-purple-400"
                style={{ animationDirection: 'reverse', animationDuration: '1.6s' }}
              />
              <span className="font-display text-lg font-bold tracking-wider text-cyan-300">
                {PERSONAL_INFO.shortName}
              </span>
            </div>

            <div className="w-64 space-y-2 text-center">
              <div className="flex items-center justify-between font-mono-code text-xs text-slate-400">
                <span>INITIALIZING_UNIVERSE</span>
                <span className="text-cyan-300">{progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
