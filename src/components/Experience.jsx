import { motion, useScroll, useTransform } from 'framer-motion';
import { GiTrophyCup } from 'react-icons/gi';
import { RiRocketLine, RiCodeSSlashLine, RiTeamLine, RiAwardLine } from 'react-icons/ri';
import GlitchText from './GlitchText';

const timeline = [
  {
    id: 'ndvtechsys',
    badge: 'Internship',
    badgePulse: true,
    title: 'Frontend Developer Intern',
    sub: 'NDVTechsys Solutions LLP',
    color: '#a0a0a0',
    glow: 'rgba(160,160,160,0.25)',
    icon: RiCodeSSlashLine,
    points: [
      'Built multi-agent and Generative AI products end to end, including cloud deployment.',
      'Developed frontends for around 5 production products using React.js and JavaScript.',
      'Completed backend development and end-to-end deployment for 2 products.',
    ],
    tags: ['React.js', 'JavaScript', 'Multi-Agent Systems', 'Generative AI', 'Cloud Deployment'],
  },
  {
    id: 'c4gt',
    badge: 'Internship',
    badgePulse: false,
    title: 'Developer Intern',
    sub: 'C4GT Hub',
    color: '#888888',
    glow: 'rgba(136,136,136,0.25)',
    icon: RiTeamLine,
    points: [
      'Built full-stack products end to end as part of product development work.',
      'Translated user and system requirements into application components and workflows for a Child Learning Support System architecture design.',
    ],
    tags: ['Full-Stack', 'System Architecture', 'Product Development'],
  },
  {
    id: 'kill-program',
    badge: 'March 2025 – July 2025',
    badgePulse: false,
    title: 'Computer Vision Intern',
    sub: 'KILL Program',
    color: '#727272',
    glow: 'rgba(114,114,114,0.25)',
    icon: RiRocketLine,
    points: [
      'Developed a computer-vision activity-recognition project targeting more than 400 human activity classes.',
      'Prepared and preprocessed datasets, then experimented with and evaluated models.',
    ],
    tags: ['Computer Vision', 'Activity Recognition', '400+ Classes', 'Model Evaluation'],
  },
];

const achievements = [
  {
    id: 'tackathon',
    highlight: true,
    badge: 'Runner-Up',
    icon: GiTrophyCup,
    title: 'Communication Competition (Tackathon)',
    desc: 'Runner-up in a communication competition (Tackathon); conducted and participated in college technical expos.',
    stat: '2nd Place',
    statLabel: 'Recognition',
    color: '#a0a0a0',
    glow: 'rgba(160,160,160,0.3)',
  },
  {
    id: 'hackathons',
    highlight: true,
    badge: 'Active Participant',
    icon: RiRocketLine,
    title: '10+ College & Unstop Hackathons',
    desc: 'Participated in 10+ college hackathons and an Unstop hackathon.',
    stat: '10+ Events',
    statLabel: 'Hackathons',
    color: '#888888',
    glow: 'rgba(136,136,136,0.25)',
  },
];

const smallCards = [
  { icon: RiCodeSSlashLine, badge: 'Coordinator', title: 'Google Coding Club (GCC)', desc: 'Coordinated Google Coding Club (GCC) activities and supported technical events.', color: '#a0a0a0' },
  { icon: RiTeamLine,       badge: 'Volunteer',   title: 'AI Summits & AI Fusion',    desc: 'Volunteered at three AI summits and coordinated AI Fusion activities.', color: '#888888' },
];

const certifications = [
  { title: 'Fundamentals of AI Agents', issuer: 'Higgsfield' },
  { title: 'Future Forward: AI for Innovation', issuer: 'IBM SkillsBuild' },
  { title: 'Foundations of Modern Machine Learning (FMML)', issuer: 'IIIT' },
  { title: 'Artificial Intelligence and Machine Learning Virtual Internship', issuer: 'EduSkills' },
  { title: 'Python Development Training', issuer: 'EduSkills' },
  { title: 'Full Stack Development', issuer: 'EduSkills' },
];

/* ── Timeline Node ─────────────────────── */
function TimelineEntry({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="relative flex gap-6"
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center">
        {/* Node */}
        <div
          className="w-4 h-4 rounded-full flex-shrink-0 mt-1.5 z-10"
          style={{
            background: item.color,
            boxShadow: `0 0 0 4px rgba(4,4,4,0.8), 0 0 16px ${item.glow}`,
            animation: 'node-pulse 3s ease-in-out infinite',
          }}
        />
        {/* Line */}
        <div className="w-px flex-1 mt-2" style={{ background: `linear-gradient(to bottom, ${item.color}40, transparent)`, minHeight: '100%' }} />
      </div>

      {/* Card */}
      <div
        className="flex-1 mb-10 rounded-2xl overflow-hidden transition-all duration-300 group"
        style={{
          background: 'linear-gradient(135deg, rgba(20,20,20,0.9), rgba(11,11,11,0.95))',
          border: `1px solid rgba(114,114,114,0.1)`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `${item.color}40`;
          e.currentTarget.style.boxShadow = `0 0 30px ${item.glow}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(114,114,114,0.1)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Top accent */}
        <div className="h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${item.color}80, transparent)` }} />

        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold"
              style={{ background: `${item.color}15`, border: `1px solid ${item.color}35`, color: item.color }}
            >
              {item.badgePulse && (
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: item.color, boxShadow: `0 0 6px ${item.color}`, animation: 'blink-cursor 1.5s ease-in-out infinite' }} />
              )}
              {item.badge}
            </span>
          </div>

          <h4 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-neutral-200 transition-colors" style={{ fontFamily: 'Space Grotesk' }}>
            {item.title}
          </h4>
          <div className="text-sm font-medium mb-5" style={{ color: 'rgba(229,229,229,0.7)' }}>{item.sub}</div>

          <ul className="space-y-3 mb-5">
            {item.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'rgba(229,229,229,0.8)' }}>
                <span className="mt-1 flex-shrink-0" style={{ color: item.color }}>▹</span>
                {pt}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {item.tags.map(tag => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full font-mono text-[10px]"
                style={{ background: `${item.color}10`, border: `1px solid ${item.color}25`, color: `${item.color}cc` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Achievement Highlight Card ────────── */
function AchievementCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="relative overflow-hidden rounded-2xl transition-all duration-300 group cursor-default"
      style={{
        background: `linear-gradient(135deg, rgba(20,20,20,0.98), ${item.color}18, rgba(11,11,11,0.98))`,
        border: `1px solid ${item.color}25`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${item.color}55`;
        e.currentTarget.style.boxShadow = `0 8px 40px ${item.glow}`;
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${item.color}25`;
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = '';
      }}
    >
      {/* Top gradient line */}
      <div className="h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />

      {/* Watermark icon */}
      <div className="absolute -right-4 -top-4 opacity-[0.06] pointer-events-none" style={{ color: item.color }}>
        <Icon style={{ fontSize: '8rem' }} />
      </div>

      <div className="relative z-10 p-6 md:p-7">
        <span
          className="inline-block px-3 py-1 rounded-full font-mono text-xs font-bold mb-4"
          style={{ background: `${item.color}15`, border: `1px solid ${item.color}35`, color: item.color }}
        >
          {item.badge}
        </span>

        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="text-xl font-black text-white mb-2" style={{ fontFamily: 'Space Grotesk' }}>{item.title}</h4>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(229,229,229,0.8)' }}>{item.desc}</p>
          </div>
          <div className="flex-shrink-0 text-right px-4 py-3 rounded-xl" style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}>
            <div className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: 'rgba(229,229,229,0.5)' }}>{item.statLabel}</div>
            <div className="text-base font-black" style={{ color: item.color }}>{item.stat}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { scrollYProgress } = useScroll();
  const yLeft = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);
  const yRight = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  return (
    <section id="experience" className="relative py-24 md:py-36 px-6 md:px-12 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 50% at 80% 50%, rgba(39,39,39,0.12) 0%, transparent 60%)',
      }} />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1 max-w-[40px]" style={{ background: 'linear-gradient(to right, transparent, rgba(114,114,114,0.6))' }} />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-neutral-400/70">03 — Journey</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold flex flex-wrap gap-3" style={{ fontFamily: 'Space Grotesk' }}>
            <GlitchText text="Experience &" className="text-white" />
            <span className="text-transparent bg-clip-text" style={{ background: 'linear-gradient(135deg, #a0a0a0, #727272)', WebkitBackgroundClip: 'text' }}>
              Achievements
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* LEFT: Timeline */}
          <motion.div style={{ y: yLeft }}>
            <h3 className="font-mono text-sm tracking-[0.2em] uppercase mb-8 flex items-center gap-3" style={{ color: 'rgba(229,229,229,0.7)' }}>
              <span style={{ color: '#727272' }}>/</span> Experience
            </h3>
            {timeline.map((item, i) => (
              <TimelineEntry key={item.id} item={item} index={i} />
            ))}
          </motion.div>

          {/* RIGHT: Achievements & Leadership */}
          <motion.div style={{ y: yRight }}>
            <h3 className="font-mono text-sm tracking-[0.2em] uppercase mb-8 flex items-center gap-3" style={{ color: 'rgba(229,229,229,0.7)' }}>
              <span style={{ color: '#727272' }}>/</span> Achievements & Leadership
            </h3>

            <div className="space-y-4 mb-6">
              {achievements.map((item, i) => (
                <AchievementCard key={item.id} item={item} index={i} />
              ))}
            </div>

            {/* Small cards grid */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {smallCards.map(({ icon: Icon, badge, title, desc, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08 }}
                  className="p-4 rounded-xl transition-all duration-300 cursor-default"
                  style={{
                    background: 'rgba(20,20,20,0.7)',
                    border: '1px solid rgba(114,114,114,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${color}40`;
                    e.currentTarget.style.boxShadow = `0 0 20px ${color}15`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(114,114,114,0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono" style={{ background: `${color}12`, border: `1px solid ${color}30`, color }}>{badge}</span>
                    <Icon style={{ fontSize: '1.2rem', color, opacity: 0.6 }} />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{title}</h4>
                  <p className="text-[11px] leading-relaxed" style={{ color: 'rgba(229,229,229,0.6)' }}>{desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="font-mono text-sm tracking-[0.2em] uppercase mb-5 flex items-center gap-3" style={{ color: 'rgba(229,229,229,0.7)' }}>
              <span style={{ color: '#727272' }}>/</span> Certifications
            </h3>
            <div className="grid gap-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl"
                  style={{
                    background: 'rgba(20,20,20,0.72)',
                    border: '1px solid rgba(114,114,114,0.14)',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <RiAwardLine className="flex-shrink-0 text-neutral-400" size={16} />
                    <span className="text-sm font-medium text-white/90 leading-snug">{cert.title}</span>
                  </div>
                  <span className="flex-shrink-0 px-2.5 py-1 rounded-full font-mono text-[10px]" style={{ background: 'rgba(114,114,114,0.12)', border: '1px solid rgba(114,114,114,0.25)', color: '#b7b7b7' }}>
                    {cert.issuer}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
