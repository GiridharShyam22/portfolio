import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectDetailModal from './ProjectDetailModal';
import TiltSurface from './TiltSurface';
import { useCyberSounds } from '../context/SoundContext';

const CATEGORY_LABELS = {
  1: 'AI Agent Platform',
  2: 'Multi-Agent · Cloud',
  3: 'Video AI · WebRTC',
  4: 'FinTech SaaS',
};

function ProjectCard({ project, onOpen }) {
  const { playHover, playClick } = useCyberSounds();

  const handleOpen = () => {
    playClick();
    onOpen(project);
  };

  return (
    <TiltSurface
      maxTilt={6}
      lift={5}
      className="surface-panel h-full cursor-pointer"
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      ariaLabel={`View details for ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
    >
      <div
        className="p-7 md:p-8 flex flex-col h-full"
        onMouseEnter={playHover}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="surface-chip inline-block px-3 py-1 text-[11px] font-medium mb-3">
              {CATEGORY_LABELS[project.id] || 'Product'}
            </span>
            <h3 className="text-2xl md:text-[1.65rem] font-bold text-[#EEF1F7] leading-tight">
              {project.title}
            </h3>
            <p className="text-xs text-[#7F889B] mt-1.5">
              {project.year} · {project.role}
            </p>
          </div>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open live site for ${project.title}`}
              className="w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0 transition-colors"
              style={{
                background: 'rgba(238, 241, 247, 0.07)',
                border: '1px solid var(--line-strong)',
                color: 'var(--ink)',
              }}
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>

        <p className="text-sm md:text-base leading-relaxed text-[#B8C0D0] flex-1 mb-6">
          {project.description}
        </p>

        {/* Bottom row: calm chips + clear button */}
        <div className="flex items-center justify-between gap-4 flex-wrap pt-4 border-t border-[rgba(238,241,247,0.08)]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] text-[#B8C0D0]"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(238, 241, 247, 0.05)',
                  border: '1px solid var(--line)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="btn-primary !py-2 !px-4 !text-xs !rounded-full"
          >
            View Details
          </button>
        </div>
      </div>
    </TiltSurface>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section id="projects" className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-14"
          >
            <div>
              <span className="chapter-label mb-4">Chapter 03 — Selected Work</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#EEF1F7] leading-tight">
                AI & product{' '}
                <span className="text-[#B8C0D0]">projects.</span>
              </h2>
            </div>
            <p className="text-sm text-[#7F889B] max-w-sm">
              Select any card to read the full overview, responsibilities, and outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="h-full"
              >
                <ProjectCard project={project} onOpen={setSelected} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <ProjectDetailModal
            key={selected.id}
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
