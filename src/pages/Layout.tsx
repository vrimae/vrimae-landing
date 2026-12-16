import { useEffect, useState, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Logo from '../components/Logo';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageCircle, Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import MaeAI from '../components/MaeAI';

export default function Layout() {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top & close menus on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
    setIsContactOpen(false);
  }, [location.pathname]);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsContactOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsContactOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : '');
  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `mobile-nav-link ${isActive ? 'active' : ''}`;

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
        <div className="nav-container">
          <Link to="/" className="nav-logo" aria-label="Vrimae Home">
            <Logo width={32} height={28} />
            <span className="logo-text">Vrimae</span>
          </Link>

          <div className="nav-links">
            <NavLink to="/" end className={navLinkClass}>{t('navbar.home')}</NavLink>
            <NavLink to="/services" className={navLinkClass}>{t('navbar.services')}</NavLink>
            <NavLink to="/process" className={navLinkClass}>{t('navbar.process')}</NavLink>
            <NavLink to="/contact" className={navLinkClass}>{t('navbar.contact')}</NavLink>
          </div>

          <div className="nav-actions">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="btn btn-outline nav-lang-btn"
              aria-label={language === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              {language.toUpperCase()}
            </button>

            <div className="nav-contact-wrap">
              <button
                type="button"
                onClick={() => {
                  setIsContactOpen((prev) => !prev);
                  setIsMobileMenuOpen(false);
                }}
                className="btn btn-primary"
                aria-expanded={isContactOpen}
                aria-haspopup="true"
              >
                {t('navbar.contact_btn')}
              </button>
              <AnimatePresence>
                {isContactOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="nav-contact-dropdown"
                    role="menu"
                  >
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=vrimae23@gmail.com&su=Halo%20Vrimae,%20Saya%20tertarik%20dengan%20layanan%20Anda"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline nav-dropdown-link"
                      role="menuitem"
                    >
                      <Mail size={18} />
                      Email
                    </a>
                    <a
                      href="https://wa.me/85545832075"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline nav-dropdown-link"
                      role="menuitem"
                    >
                      <MessageCircle size={18} />
                      WhatsApp
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="https://matcha-saas-demo.vercel.app"
              className="btn btn-outline hide-on-mobile"
              target="_blank"
              rel="noreferrer"
            >
              {t('navbar.demo_btn')}
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => {
                setIsMobileMenuOpen((prev) => !prev);
                setIsContactOpen(false);
              }}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mobile-nav-dropdown"
            >
              <NavLink to="/" end className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>
                {t('navbar.home')}
              </NavLink>
              <NavLink to="/services" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>
                {t('navbar.services')}
              </NavLink>
              <NavLink to="/process" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>
                {t('navbar.process')}
              </NavLink>
              <NavLink to="/contact" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>
                {t('navbar.contact')}
              </NavLink>

              <div className="mobile-nav-divider" />

              <div className="mobile-nav-lang">
                <span style={{ fontWeight: 500, color: 'var(--color-text)' }}>Bahasa / Language</span>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage(language === 'id' ? 'en' : 'id');
                    setIsMobileMenuOpen(false);
                  }}
                  className="btn btn-outline"
                  style={{ minHeight: '44px', fontWeight: 700 }}
                >
                  {language === 'id' ? 'ID' : 'EN'}
                </button>
              </div>

              <div className="mobile-nav-cta-row">
                <a
                  href="https://wa.me/85545832075"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a
                  href="https://matcha-saas-demo.vercel.app"
                  className="btn btn-outline"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('navbar.demo_pos_btn')}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer-dark">
        <div className="footer-dark-content">
          <div className="footer-dark-brand">
            <div className="nav-logo" style={{ marginBottom: '1rem', paddingInline: 0 }}>
              <Logo width={28} height={24} />
              <span className="logo-text">Vrimae</span>
            </div>
            <p className="footer-dark-desc">{t('footer.desc')}</p>
            <div className="footer-socials">
              <a href="https://instagram.com/vrimae.id" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://wa.me/85545832075" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle size={18} />
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=vrimae23@gmail.com" target="_blank" rel="noreferrer" aria-label="Email Vrimae">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="footer-dark-links">
            <div className="f-dark-column">
              <h4>{t('footer.solutions')}</h4>
              <Link to="/services">{t('footer.web_dev')}</Link>
              <Link to="/services">{t('footer.pos')}</Link>
              <Link to="/services">{t('footer.inventory')}</Link>
              <Link to="/services">{t('footer.ecommerce')}</Link>
              <Link to="/services">{t('footer.mobile')}</Link>
            </div>
            <div className="f-dark-column">
              <h4>{t('footer.company')}</h4>
              <Link to="/">{t('footer.about')}</Link>
              <Link to="/process">{t('navbar.process')}</Link>
              <Link to="/services">{t('footer.cases')}</Link>
              <Link to="/contact">{t('footer.contact')}</Link>
            </div>
            <div className="f-dark-column">
              <h4>{t('footer.resources')}</h4>
              <Link to="/services">{t('footer.docs')}</Link>
              <Link to="/contact">{t('footer.help')}</Link>
              <a href="https://matcha-saas-demo.vercel.app" target="_blank" rel="noreferrer">{t('navbar.demo_pos_btn')}</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Vrimae. All rights reserved.
        </div>
      </footer>

      {/* Mae AI Assistant */}
      <MaeAI />
    </div>
  );
}
