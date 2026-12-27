import { motion } from 'framer-motion';
import { Send, ArrowUpRight, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { useResumeModal } from '../context/ResumeModalContext';
import TiltSurface from './TiltSurface';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Contact() {
  const { open } = useResumeModal();

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="mb-12"
        >
          <span className="chapter-label-dark mb-4">Chapter 05 — Contact</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          <TiltSurface maxTilt={2.5} lift={2} className="surface-elevated-dark">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              {/* Left CTA */}
              <div className="p-8 md:p-12 lg:p-16">
                <span className="surface-chip-dark inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium mb-7">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#EEF1F7]"
                    style={{ animation: 'pulse-soft 2.2s ease-in-out infinite' }}
                  />
                  Available for Internships & Roles
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#EEF1F7] leading-tight mb-5">
                  Let's build something{' '}
                  <span className="text-[#9AA5BA]">meaningful together.</span>
                </h2>

                <p className="text-base md:text-lg leading-relaxed text-[#CBD3E1] max-w-lg mb-9">
                  Open to AI Engineer internships, full-stack product roles, and thoughtful collaborations. Reach out directly and I'll respond promptly.
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <a
                    href="mailto:giridharsyamsamsani@gmail.com"
                    id="contact-email-btn"
                    className="btn-primary w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={open}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold w-full sm:w-auto transition-all duration-200 hover:bg-white/15"
                    style={{
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(238, 241, 247, 0.08)',
                      border: '1px solid rgba(238, 241, 247, 0.16)',
                      color: '#EEF1F7',
                    }}
                  >
                    <FileText className="w-4 h-4" />
                    View Resume
                  </button>
                </div>
              </div>

              {/* Right Direct Details */}
              <div className="p-8 md:p-12 lg:p-12 border-t lg:border-t-0 lg:border-l border-[rgba(238,241,247,0.10)] bg-[#0C1018]/60 flex flex-col justify-between gap-6">
                <div className="surface-panel-dark p-5 space-y-3.5" style={{ borderRadius: 'var(--radius-md)' }}>
                  <div className="text-xs font-medium uppercase tracking-widest text-[#9AA5BA]">
                    Direct Details
                  </div>
                  <a
                    href="mailto:giridharsyamsamsani@gmail.com"
                    className="flex items-center gap-3 text-sm font-medium text-[#EEF1F7] hover:text-[#CBD3E1] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#9AA5BA] flex-shrink-0" />
                    giridharsyamsamsani@gmail.com
                  </a>
                  <a
                    href="tel:+919705384535"
                    className="flex items-center gap-3 text-sm font-medium text-[#CBD3E1] hover:text-[#EEF1F7] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#9AA5BA] flex-shrink-0" />
                    +91 9705384535
                  </a>
                  <div className="flex items-center gap-3 text-sm text-[#9AA5BA]">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    Amalapuram, Andhra Pradesh
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      id: 'contact-linkedin',
                      href: 'https://www.linkedin.com/in/giridharshyam/',
                      icon: LinkedinIcon,
                      label: 'LinkedIn',
                      sub: 'linkedin.com/in/giridharshyam',
                    },
                    {
                      id: 'contact-github',
                      href: 'https://github.com/GiridharShyam',
                      icon: GithubIcon,
                      label: 'GitHub',
                      sub: 'github.com/GiridharShyam',
                    },
                  ].map(({ id, href, icon: Icon, label, sub }) => (
                    <a
                      key={id}
                      id={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-white/10"
                      style={{
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(238, 241, 247, 0.05)',
                        border: '1px solid rgba(238, 241, 247, 0.10)',
                      }}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="text-[#EEF1F7] flex-shrink-0"><Icon /></span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[#EEF1F7]">{label}</span>
                          <span className="block text-xs text-[#9AA5BA] truncate">{sub}</span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#9AA5BA] group-hover:text-[#EEF1F7] transition-colors flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </TiltSurface>
        </motion.div>
      </div>
    </section>
  );
}
