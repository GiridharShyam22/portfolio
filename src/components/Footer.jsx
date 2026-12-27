export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-6 md:px-12 pb-24 md:pb-12 pt-4">
      <div
        className="max-w-7xl mx-auto px-8 py-10 md:px-12 md:py-12"
        style={{
          background: 'linear-gradient(150deg, #1E3FD8 0%, #152D9C 55%, #0F2070 100%)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: '0 24px 60px rgba(21, 45, 156, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
        }}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_0.9fr] gap-8 pb-8 border-b border-white/15">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: 'rgba(255, 255, 255, 0.14)',
                  border: '1px solid rgba(255, 255, 255, 0.24)',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-display)',
                }}
              >
                GS
              </div>
              <span className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Giridhar Shyam Samsani
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#DCE4FF] max-w-xs">
              AI Engineer building multi-agent, Generative AI, and full-stack products from concept to cloud deployment.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-3.5">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#DCE4FF]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-3.5">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-[#DCE4FF]">
              <li>
                <a href="mailto:giridharsyamsamsani@gmail.com" className="hover:text-white transition-colors break-all">
                  giridharsyamsamsani@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919705384535" className="hover:text-white transition-colors">
                  +91 9705384535
                </a>
              </li>
              <li>Amalapuram, Andhra Pradesh</li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-3.5">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-[#DCE4FF]">
              <li>
                <a
                  href="https://www.linkedin.com/in/giridharshyam/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/GiridharShyam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://giridharshyam.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C7D4FF]">
          <p>© {year} Giridhar Shyam Samsani. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#privacy-placeholder" className="hover:text-white transition-colors" title="Placeholder — link Privacy Policy here">
              Privacy Policy
            </a>
            <a href="#terms-placeholder" className="hover:text-white transition-colors" title="Placeholder — link Terms of Use here">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
