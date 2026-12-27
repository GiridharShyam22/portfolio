export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-6 md:px-12 pb-24 md:pb-12 pt-4">
      <div
        className="max-w-7xl mx-auto px-8 py-10 md:px-12 md:py-12"
        style={{
          background: 'linear-gradient(160deg, #0D1119, #06080C)',
          border: '1px solid rgba(238, 241, 247, 0.10)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.6)',
        }}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_0.9fr] gap-8 pb-8 border-b border-[rgba(238,241,247,0.10)]">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: 'rgba(238, 241, 247, 0.08)',
                  border: '1px solid rgba(238, 241, 247, 0.16)',
                  color: '#EEF1F7',
                  fontFamily: 'var(--font-display)',
                }}
              >
                GS
              </div>
              <span className="text-base font-bold text-[#EEF1F7]" style={{ fontFamily: 'var(--font-display)' }}>
                Giridhar Shyam Samsani
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#9AA5BA] max-w-xs">
              AI Engineer building multi-agent, Generative AI, and full-stack products from concept to cloud deployment.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#EEF1F7] mb-3.5">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#9AA5BA]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#EEF1F7] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#EEF1F7] mb-3.5">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-[#9AA5BA]">
              <li>
                <a href="mailto:giridharsyamsamsani@gmail.com" className="hover:text-[#EEF1F7] transition-colors break-all">
                  giridharsyamsamsani@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919705384535" className="hover:text-[#EEF1F7] transition-colors">
                  +91 9705384535
                </a>
              </li>
              <li>Amalapuram, Andhra Pradesh</li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#EEF1F7] mb-3.5">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-[#9AA5BA]">
              <li>
                <a
                  href="https://www.linkedin.com/in/giridharshyam/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EEF1F7] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/GiridharShyam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EEF1F7] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://giridharshyam.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EEF1F7] transition-colors"
                >
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AA5BA]">
          <p>© {year} Giridhar Shyam Samsani. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#privacy-placeholder" className="hover:text-[#EEF1F7] transition-colors" title="Placeholder — link Privacy Policy here">
              Privacy Policy
            </a>
            <a href="#terms-placeholder" className="hover:text-[#EEF1F7] transition-colors" title="Placeholder — link Terms of Use here">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
