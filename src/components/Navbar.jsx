import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useCyberSounds } from '../context/SoundContext';

const NAV_ITEMS = [
  { id: 'home',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'projects',   label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const { soundEnabled, toggleSound, playClick, playHover } = useCyberSounds();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollY) current = sec.id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Curved Top Bar */}
      <motion.nav
        initial={{ y: -48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main navigation"
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1.5 px-3 py-2 rounded-full transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.78)',
          border: '1px solid rgba(20, 25, 35, 0.10)',
          boxShadow: scrolled
            ? '0 14px 36px rgba(20, 25, 35, 0.10), 0 2px 8px rgba(20, 25, 35, 0.04)'
            : '0 8px 24px rgba(20, 25, 35, 0.06)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {/* Brand monogram */}
        <a
          href="#home"
          id="nav-logo"
          className="mr-2 flex items-center justify-center w-9 h-9 rounded-full text-xs font-bold tracking-wide transition-transform duration-200 hover:scale-105"
          style={{
            background: '#ECEFF5',
            border: '1px solid rgba(20, 25, 35, 0.10)',
            color: 'var(--ink)',
            fontFamily: 'var(--font-display)',
          }}
        >
          GS
        </a>

        {/* Nav links */}
        <div className="flex items-center gap-0.5">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                id={`nav-${id}`}
                onClick={() => { playClick(); setActive(id); }}
                onMouseEnter={playHover}
                className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                style={{ color: isActive ? 'var(--ink)' : 'var(--ink-mid)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: '#ECEFF5',
                      border: '1px solid rgba(20, 25, 35, 0.08)',
                    }}
                    transition={{ type: 'spring', bounce: 0.22, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            );
          })}
        </div>

        {/* Sound toggle */}
        <button
          onClick={() => { playClick(); toggleSound(); }}
          onMouseEnter={playHover}
          aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
          className="ml-1 flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-200"
          style={{
            background: soundEnabled ? '#ECEFF5' : 'transparent',
            color: soundEnabled ? 'var(--ink)' : 'var(--ink-dim)',
          }}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {/* Primary CTA button — uses reserved cobalt color */}
        <a
          href="#contact"
          id="nav-hire-cta"
          onClick={playClick}
          className="btn-primary ml-1.5 !py-2 !px-4 !text-sm !rounded-full"
        >
          Get in Touch
        </a>
      </motion.nav>

      {/* Mobile Curved Bottom Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden w-[calc(100%-1.5rem)] max-w-md">
        <motion.nav
          initial={{ y: 64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.55 }}
          aria-label="Mobile navigation"
          className="flex items-center justify-between gap-1 px-2 py-2 rounded-full"
          style={{
            background: 'rgba(255, 255, 255, 0.94)',
            border: '1px solid rgba(20, 25, 35, 0.10)',
            boxShadow: '0 12px 32px rgba(20, 25, 35, 0.12)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                id={`mobile-nav-${id}`}
                onClick={() => { playClick(); setActive(id); }}
                className="relative flex-1 text-center px-2 py-2 rounded-full text-xs font-medium transition-colors"
                style={{ color: isActive ? 'var(--ink)' : 'var(--ink-dim)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: '#ECEFF5',
                      border: '1px solid rgba(20, 25, 35, 0.08)',
                    }}
                    transition={{ type: 'spring', bounce: 0.22, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            );
          })}
        </motion.nav>
      </div>
    </>
  );
}
