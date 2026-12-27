import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, FileText } from 'lucide-react';
import { useResumeModal } from '../context/ResumeModalContext';

export default function ResumeModal() {
  const { isOpen, close } = useResumeModal();

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="resume-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-md"
            onClick={close}
            aria-hidden="true"
          />

          <motion.div
            key="resume-modal"
            role="dialog"
            aria-modal="true"
            aria-label="View resume"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[520px] top-1/2 -translate-y-1/2 z-[201] surface-elevated p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#7F889B] mb-1.5">
                  Resume
                </p>
                <h2 className="text-2xl font-bold text-[#EEF1F7] leading-tight">
                  View my resume
                </h2>
              </div>
              <button
                onClick={close}
                aria-label="Close resume modal"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors flex-shrink-0"
                style={{
                  background: 'rgba(238, 241, 247, 0.08)',
                  border: '1px solid var(--line-strong)',
                  color: 'var(--ink)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="surface-panel p-5 mb-6" style={{ borderRadius: 'var(--radius-md)' }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 flex items-center justify-center flex-shrink-0"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(238, 241, 247, 0.08)',
                    border: '1px solid var(--line-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#EEF1F7]">
                    Giridhar Shyam Samsani — AI Engineer
                  </h3>
                  <p className="text-xs text-[#7F889B] mt-1">
                    Multi-Agent Systems · Generative AI · Full-Stack
                  </p>
                  <p className="text-sm text-[#B8C0D0] mt-2 leading-relaxed">
                    Latest resume highlighting internships, AI and product projects, education, skills, and certifications.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/giridhar_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="btn-primary flex-1"
              >
                Open PDF Resume
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button type="button" onClick={close} className="btn-secondary">
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
