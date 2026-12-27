import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import ScreenshotReel from './ScreenshotReel';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      <motion.div
        key="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-[100] bg-[#141923]/35 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        key="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} details`}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-4 md:inset-8 lg:inset-x-24 xl:inset-x-40 z-[101] flex flex-col surface-elevated overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start sm:items-center justify-between gap-4 px-6 md:px-10 py-6 border-b border-[rgba(20,25,35,0.09)] bg-white/90 backdrop-blur-xl">
          <div className="min-w-0">
            <div className="text-xs font-medium uppercase tracking-widest text-[#647087] mb-1">
              {project.year} · {project.role}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#141923] leading-tight">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !py-2 !px-4 !text-xs !rounded-full hidden sm:inline-flex"
              >
                Visit Site <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-[#E4E9F2]"
              style={{
                background: '#ECEFF5',
                border: '1px solid rgba(20, 25, 35, 0.10)',
                color: 'var(--ink)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8 space-y-8 bg-[#F5F7FA]/55">
          <p className="text-base md:text-lg leading-relaxed text-[#141923] max-w-3xl">
            {project.overview}
          </p>

          {project.screenshots?.length > 0 && (
            <div className="overflow-hidden" style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--line)' }}>
              <ScreenshotReel
                images={project.screenshots.map((src, i) => ({
                  src,
                  alt: `${project.title} screenshot ${i + 1}`,
                }))}
                speed={40}
                height={260}
                gap={18}
                fadeColor="#F5F7FA"
                borderClass="border border-[rgba(20,25,35,0.08)]"
                glowColor="rgba(20,25,35,0.08)"
                ariaLabel={`Screenshots for ${project.title}`}
              />
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="surface-chip px-3 py-1.5 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="surface-panel p-6" style={{ borderRadius: 'var(--radius-md)' }}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#647087] mb-4">
                Key Contributions
              </h3>
              <ul className="space-y-3">
                {project.keyFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B4457]">
                    <CheckCircle2 className="w-4 h-4 text-[#141923] mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="surface-panel p-6" style={{ borderRadius: 'var(--radius-md)' }}>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#647087] mb-3">
                  Approach & Design
                </h3>
                <p className="text-sm leading-relaxed text-[#3B4457]">
                  {project.architectureNotes}
                </p>
              </div>

              <div className="surface-panel p-6" style={{ borderRadius: 'var(--radius-md)' }}>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#647087] mb-3">
                  Outcome
                </h3>
                <p className="text-sm leading-relaxed text-[#3B4457]">
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>

          {project.demoUrl && (
            <div className="sm:hidden pt-2">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                Visit Site <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
