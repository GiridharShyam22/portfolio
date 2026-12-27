import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import TiltSurface from './TiltSurface';
import SkillGraph from './3d/SkillGraph';

const SKILL_CATEGORIES = [
  {
    category: 'AI & Agentic Systems',
    items: ['Generative AI', 'Large Language Models', 'AI Agents', 'Multi-Agent Systems', 'Retrieval-Augmented Generation', 'Prompt Engineering', 'Natural Language Processing'],
  },
  {
    category: 'Machine Learning',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'MediaPipe', 'Pandas', 'NumPy'],
  },
  {
    category: 'Programming',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C'],
  },
  {
    category: 'Backend & APIs',
    items: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'API Integration'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Databases & Platforms',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'SQLite', 'Git', 'GitHub', 'Vercel', 'Render', 'LiveKit'],
  },
];

const SUMMARY_STATS = [
  { value: '8.00 / 10', label: 'CGPA at KIET (2023–2027)' },
  { value: '3', label: 'Product & AI Internships' },
  { value: '10+', label: 'College & Unstop Hackathons' },
  { value: '6', label: 'Verified Certifications' },
];

export default function About() {
  const [showSkills, setShowSkills] = useState(false);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const graphY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="mb-14 md:mb-18"
        >
          <span className="chapter-label mb-4">Chapter 02 — Profile</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#EEF1F7] leading-tight">
            Turning complex ideas into{' '}
            <span className="text-[#B8C0D0]">working products.</span>
          </h2>
        </motion.div>

        {/* Main Split: Summary + Education | Interactive 3D Graph */}
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-base md:text-lg leading-relaxed text-[#EEF1F7]/90">
              I'm <strong className="font-semibold text-[#EEF1F7]">Giridhar Shyam Samsani</strong>, a B.Tech Computer Science and Engineering (AI & Machine Learning) student graduating in 2027.
            </p>
            <p className="text-base leading-relaxed text-[#B8C0D0]">
              Across my internships, I've built multi-agent, Generative AI, and full-stack products end to end—including cloud deployment. My core strengths span Python, TypeScript, React, FastAPI, Node.js, PostgreSQL, and Google Agent Development Kit.
            </p>

            {/* Curved Education Card */}
            <TiltSurface maxTilt={5} lift={3} className="surface-panel p-6">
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
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium uppercase tracking-widest text-[#7F889B] mb-1">
                    Education
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-[#EEF1F7] leading-snug">
                    B.Tech, Computer Science and Engineering (AI & Machine Learning)
                  </h3>
                  <p className="text-sm text-[#B8C0D0] mt-1">
                    Kakinada Institute of Engineering and Technology (KIET)
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="surface-chip px-3 py-1 text-xs font-medium">2023–2027</span>
                    <span className="surface-chip px-3 py-1 text-xs font-medium">CGPA: 8.00/10</span>
                  </div>
                </div>
              </div>
            </TiltSurface>

            {/* Progressive disclosure trigger for full Technical Skills */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowSkills((prev) => !prev)}
                aria-expanded={showSkills}
                className="btn-secondary"
              >
                {showSkills ? 'Hide Technical Skills' : 'View All Technical Skills'}
                {showSkills ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Right: 3D Interactive Sphere */}
          <motion.div
            style={{ y: graphY }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75 }}
            className="surface-panel p-4 md:p-6"
          >
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-xs font-medium uppercase tracking-widest text-[#7F889B]">
                Interactive Skill Sphere
              </span>
              <span className="text-xs text-[#7F889B]">Drag or hover</span>
            </div>
            <SkillGraph />
          </motion.div>
        </div>

        {/* Expandable Technical Skills Panel */}
        <AnimatePresence initial={false}>
          {showSkills && (
            <motion.div
              key="skills-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden mb-14"
            >
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {SKILL_CATEGORIES.map(({ category, items }) => (
                  <TiltSurface
                    key={category}
                    maxTilt={4}
                    lift={2}
                    className="surface-panel p-5"
                    style={{ borderRadius: 'var(--radius-md)' }}
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#EEF1F7] mb-3">
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-xs text-[#B8C0D0]"
                          style={{
                            borderRadius: 'var(--radius-sm)',
                            background: 'rgba(238, 241, 247, 0.05)',
                            border: '1px solid var(--line)',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </TiltSurface>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Real-Fact Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SUMMARY_STATS.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
            >
              <TiltSurface maxTilt={5} lift={3} className="surface-panel p-6 text-center h-full">
                <div className="text-2xl md:text-3xl font-bold text-[#EEF1F7]">{value}</div>
                <div className="text-xs text-[#7F889B] mt-1.5 leading-snug">{label}</div>
              </TiltSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
