import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Award, Users, ChevronDown, ChevronUp } from 'lucide-react';
import TiltSurface from './TiltSurface';

const INTERNSHIPS = [
  {
    id: 'ndvtechsys',
    period: 'Internship',
    title: 'Frontend Developer Intern',
    org: 'NDVTechsys Solutions LLP',
    points: [
      'Built multi-agent and Generative AI products end to end, including cloud deployment.',
      'Developed frontends for around 5 production products using React.js and JavaScript.',
      'Completed backend development and end-to-end deployment for 2 products.',
    ],
  },
  {
    id: 'c4gt',
    period: 'Internship',
    title: 'Developer Intern',
    org: 'C4GT Hub',
    points: [
      'Built full-stack products end to end as part of product development work.',
      'Translated user and system requirements into application components and workflows for a Child Learning Support System architecture design.',
    ],
  },
  {
    id: 'kill-program',
    period: 'March 2025 – July 2025',
    title: 'Computer Vision Intern',
    org: 'KILL Program',
    points: [
      'Developed a computer-vision activity-recognition project targeting more than 400 human activity classes.',
      'Prepared and preprocessed datasets, then experimented with and evaluated models.',
    ],
  },
];

const ACHIEVEMENTS = [
  {
    title: '10+ College & Unstop Hackathons',
    desc: 'Participated in 10+ college hackathons and an Unstop hackathon.',
    label: 'Hackathons',
  },
  {
    title: 'AI Summits & AI Fusion',
    desc: 'Volunteered at three AI summits and coordinated AI Fusion activities.',
    label: 'Community',
  },
  {
    title: 'Google Coding Club (GCC)',
    desc: 'Coordinated Google Coding Club (GCC) activities and supported technical events.',
    label: 'Leadership',
  },
  {
    title: 'Tackathon & Technical Expos',
    desc: 'Runner-up in a communication competition (Tackathon); conducted and participated in college technical expos.',
    label: 'Runner-Up',
  },
];

const CERTIFICATIONS = [
  { title: 'Fundamentals of AI Agents', issuer: 'Higgsfield' },
  { title: 'Future Forward: AI for Innovation', issuer: 'IBM SkillsBuild' },
  { title: 'Foundations of Modern Machine Learning (FMML)', issuer: 'IIIT' },
  { title: 'Artificial Intelligence and Machine Learning Virtual Internship', issuer: 'EduSkills' },
  { title: 'Python Development Training', issuer: 'EduSkills' },
  { title: 'Full Stack Development', issuer: 'EduSkills' },
];

export default function Experience() {
  const [showAllCerts, setShowAllCerts] = useState(true);

  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <span className="chapter-label-dark mb-4">Chapter 04 — Experience</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#EEF1F7] leading-tight">
            Internships, leadership{' '}
            <span className="text-[#9AA5BA]">& recognition.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
          {/* Left: Internships Timeline */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#EEF1F7] mb-2">
              <Briefcase className="w-4 h-4 text-[#9AA5BA]" />
              Experience
            </div>

            {INTERNSHIPS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <TiltSurface maxTilt={4} lift={3} className="surface-panel-dark p-6 md:p-7">
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                    <span className="surface-chip-dark px-3 py-1 text-xs font-medium">
                      {item.period}
                    </span>
                    <span className="text-xs font-medium text-[#9AA5BA]">{item.org}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#EEF1F7] mb-3">{item.title}</h3>

                  <ul className="space-y-2.5">
                    {item.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD3E1]">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9AA5BA] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </TiltSurface>
              </motion.div>
            ))}
          </div>

          {/* Right: Achievements & Certifications */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#EEF1F7] mb-4">
                <Users className="w-4 h-4 text-[#9AA5BA]" />
                Achievements & Leadership
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.06, duration: 0.55 }}
                    className="h-full"
                  >
                    <TiltSurface
                      maxTilt={5}
                      lift={3}
                      className="surface-panel-dark p-5 h-full"
                      style={{ borderRadius: 'var(--radius-md)' }}
                    >
                      <span className="surface-chip-dark inline-block px-2.5 py-0.5 text-[11px] font-medium mb-3">
                        {item.label}
                      </span>
                      <h4 className="text-sm font-semibold text-[#EEF1F7] leading-snug mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#9AA5BA]">{item.desc}</p>
                    </TiltSurface>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications with gentle collapse toggle */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#EEF1F7]">
                  <Award className="w-4 h-4 text-[#9AA5BA]" />
                  Certifications ({CERTIFICATIONS.length})
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllCerts((prev) => !prev)}
                  className="text-xs font-medium text-[#9AA5BA] hover:text-[#EEF1F7] inline-flex items-center gap-1 transition-colors"
                >
                  {showAllCerts ? 'Collapse' : 'Expand'}
                  {showAllCerts ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {showAllCerts && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="surface-panel-dark divide-y divide-[rgba(238,241,247,0.08)]" style={{ borderRadius: 'var(--radius-md)' }}>
                      {CERTIFICATIONS.map((cert) => (
                        <div key={cert.title} className="flex items-center justify-between gap-4 px-5 py-3.5">
                          <span className="text-sm text-[#EEF1F7]/90 leading-snug">{cert.title}</span>
                          <span className="surface-chip-dark px-2.5 py-1 text-[11px] font-medium flex-shrink-0">
                            {cert.issuer}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
