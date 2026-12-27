import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_LINES = [
  'Initializing portfolio',
  'Loading profile & experience',
  'Preparing AI & product projects',
  'Ready.',
];

export default function LoadingScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers = [];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return undefined;
    }

    let lineIdx = 0;
    const lineInterval = setInterval(() => {
      if (lineIdx < BOOT_LINES.length) {
        const nextLine = BOOT_LINES[lineIdx];
        const nextProgress = Math.round(((lineIdx + 1) / BOOT_LINES.length) * 100);
        lineIdx += 1;
        if (nextLine) {
          setVisibleLines((prev) => [...prev, nextLine]);
        }
        setProgress(nextProgress);
      } else {
        clearInterval(lineInterval);
        const finishTimer = setTimeout(() => {
          setDone(true);
          const completeTimer = setTimeout(() => {
            onComplete?.();
          }, 350);
          timers.push(completeTimer);
        }, 180);
        timers.push(finishTimer);
      }
    }, 150);

    return () => {
      clearInterval(lineInterval);
      timers.forEach(clearTimeout);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6"
          style={{ background: '#0A0B0E' }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm surface-elevated p-8 text-center"
          >
            <div
              className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-[#EEF1F7]"
              style={{
                background: 'rgba(238, 241, 247, 0.09)',
                border: '1px solid rgba(238, 241, 247, 0.18)',
                fontFamily: 'var(--font-display)',
              }}
            >
              GS
            </div>

            <div className="min-h-[24px] mb-5">
              {visibleLines.length > 0 && (
                <p className="text-sm text-[#B8C0D0]">
                  {visibleLines[visibleLines.length - 1]}
                </p>
              )}
            </div>

            <div
              className="relative h-1.5 rounded-full overflow-hidden"
              style={{ background: 'rgba(238, 241, 247, 0.10)' }}
            >
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: '#EEF1F7' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              />
            </div>

            <div className="flex justify-between mt-3 text-xs text-[#7F889B]">
              <span>Giridhar Shyam</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
