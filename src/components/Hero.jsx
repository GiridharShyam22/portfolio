import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, Brain, Layers, Database, Eye, MapPin } from 'lucide-react';
import { useResumeModal } from '../context/ResumeModalContext';
import TiltSurface from './TiltSurface';
import GradientASCII from '../reactbits/GradientASCII';
import heroImg from '../assets/hero.jpg';

function useTypewriter(words, speed = 75, pause = 2000) {
  const [displayed, setDisplayed] = useState(words[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(words[0]);
      return;
    }

    const word = words[wordIdx];
    let timeout;
    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
    setDisplayed(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

const roles = [
  'AI Engineer',
  'Multi-Agent Systems Builder',
  'Generative AI Developer',
  'Full-Stack Engineer',
];

const capabilities = [
  { icon: Brain, label: 'AI & Agents', sub: 'LLMs · Multi-Agent · RAG' },
  { icon: Layers, label: 'Product Delivery', sub: 'End-to-End · Cloud Deploy' },
  { icon: Database, label: 'Data Systems', sub: 'PostgreSQL · Telemetry' },
  { icon: Eye, label: 'Computer Vision', sub: 'Activity · Proctoring' },
];

function PortraitCard({ imgSrc }) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanTilt(hoverQuery.matches && !motionQuery.matches);
    update();
    hoverQuery.addEventListener?.('change', update);
    motionQuery.addEventListener?.('change', update);
    return () => {
      hoverQuery.removeEventListener?.('change', update);
      motionQuery.removeEventListener?.('change', update);
    };
  }, []);

  const handleMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 16;
    cardRef.current.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px)`;
    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle 280px at ${px * 100}% ${py * 100}%, rgba(238, 241, 247, 0.14), transparent 68%)`;
    }
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    if (glareRef.current) glareRef.current.style.opacity = '0';
  };

  return (
    <div
      className="relative mx-auto"
      style={{ width: 'clamp(260px, 31vw, 370px)', height: 'clamp(360px, 44vw, 500px)' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {/* Back depth plane */}
      <div
        aria-hidden="true"
        className="absolute inset-3 -z-10"
        style={{
          borderRadius: 'var(--radius-xl)',
          background: '#E6EAF2',
          border: '1px solid rgba(20, 25, 35, 0.08)',
          transform: 'translate(14px, 16px)',
        }}
      />

      {/* Tilting portrait frame */}
      <div
        ref={cardRef}
        className="relative w-full h-full overflow-hidden transition-transform duration-200 ease-out"
        style={{
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--line-strong)',
          boxShadow: 'var(--shadow-deep)',
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={imgSrc}
          alt="Giridhar Shyam Samsani"
          className="w-full h-full object-cover object-[78%_42%] scale-105 grayscale-[0.25] contrast-[1.03]"
        />

        {/* Gentle bottom vignette for floating caption readability */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(20, 25, 35, 0.42), transparent)' }}
        />

        {/* Specular cursor glare */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{ opacity: 0 }}
        />

        {/* Minimal grounded identity chip */}
        <div
          className="absolute left-4 right-4 bottom-4 px-4 py-3 flex items-center justify-between gap-3"
          style={{
            borderRadius: 'var(--radius-md)',
            background: 'rgba(255, 255, 255, 0.90)',
            border: '1px solid rgba(20, 25, 35, 0.10)',
            boxShadow: '0 8px 24px rgba(20, 25, 35, 0.12)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#141923] truncate">Giridhar Shyam</div>
            <div className="text-xs text-[#647087] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">Amalapuram, India</span>
            </div>
          </div>
          <span className="surface-chip px-3 py-1 text-[11px] font-medium flex items-center gap-1.5 flex-shrink-0">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#141923]"
              style={{ animation: 'pulse-soft 2.4s ease-in-out infinite' }}
            />
            2027 Grad
          </span>
        </div>
      </div>

      {/* Subtle floating stat card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="absolute -top-4 -right-4 sm:-right-6 px-4 py-2.5 surface-panel"
        style={{ borderRadius: 'var(--radius-md)', animation: 'float-gentle 5s ease-in-out infinite' }}
      >
        <div className="text-lg font-bold text-[#141923] leading-none">3</div>
        <div className="text-[11px] text-[#647087] mt-1">Internships</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="absolute top-1/2 -left-4 sm:-left-7 -translate-y-1/2 px-4 py-2.5 surface-panel"
        style={{ borderRadius: 'var(--radius-md)', animation: 'float-gentle 6s ease-in-out infinite 0.6s' }}
      >
        <div className="text-lg font-bold text-[#141923] leading-none">10+</div>
        <div className="text-[11px] text-[#647087] mt-1">Hackathons</div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const role = useTypewriter(roles, 75, 2200);
  const { open } = useResumeModal();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [0.9, 0.25]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-6 md:px-12 overflow-hidden"
    >
      {/* GradientASCII Interactive Background */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ opacity: bgOpacity }}
      >
        <GradientASCII
          colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glyphOpacity={0.35}
          gradientOpacity={0.42}
          glow={0.08}
          lightMode={true}
          mouseInteraction={true}
          clickEffect="wave"
        />
        {/* Seamless blend into page background */}
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{ background: 'linear-gradient(to bottom, transparent, #F5F7FA)' }}
        />
      </motion.div>

      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center relative z-10">
        {/* Left: Editorial Intro */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 order-2 lg:order-1"
        >
          <div className="flex items-center gap-3 flex-wrap">
            <span className="surface-chip px-3.5 py-1.5 text-xs font-medium inline-flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#141923]"
                style={{ animation: 'pulse-soft 2.2s ease-in-out infinite' }}
              />
              Open to Opportunities
            </span>
            <span className="chapter-label">Chapter 01 — Introduction</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] text-[#141923]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Giridhar Shyam
            <span className="block text-[#647087] mt-1">Samsani.</span>
          </h1>

          <div className="h-7 flex items-center text-base md:text-lg font-medium text-[#3B4457]">
            <span>{role}</span>
            <span
              className="inline-block w-0.5 h-5 bg-[#141923] ml-1.5 rounded-full"
              style={{ animation: 'blink-cursor 1s step-end infinite' }}
            />
          </div>

          <p className="text-base md:text-lg leading-relaxed max-w-xl text-[#3B4457]">
            B.Tech CSE (AI & ML) student graduating in 2027, with internship experience building multi-agent, Generative AI, and full-stack products end to end, including cloud deployment.
          </p>

          {/* Compact 3D tilt capability cards */}
          <div className="grid grid-cols-2 gap-3 max-w-xl">
            {capabilities.map(({ icon: Icon, label, sub }) => (
              <TiltSurface
                key={label}
                maxTilt={6}
                lift={3}
                className="surface-panel p-4"
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      background: '#ECEFF5',
                      border: '1px solid rgba(20, 25, 35, 0.08)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#141923] leading-tight">{label}</div>
                    <div className="text-xs text-[#647087] mt-1 leading-snug">{sub}</div>
                  </div>
                </div>
              </TiltSurface>
            ))}
          </div>

          {/* Actions — primary button uses the single reserved cobalt color */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button onClick={open} id="hero-resume-btn" className="btn-primary">
              <Download className="w-4 h-4" />
              View Resume
            </button>
            <a href="#projects" id="hero-projects-link" className="btn-secondary group">
              Explore Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Right: Curved 3D Portrait */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <PortraitCard imgSrc={heroImg} />
        </motion.div>
      </div>
    </section>
  );
}
