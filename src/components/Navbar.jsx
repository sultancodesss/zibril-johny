import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import './Navbar.css';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Music', path: '/music' },
  { name: 'Videos', path: '/videos' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
  { name: 'Upload', path: '/admin' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const { pathname } = useLocation();
  const mobileMenuOpen = openPath === pathname;

  const closeMenu = () => setOpenPath(null);
  const toggleMenu = () => setOpenPath((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isHidden = isScrolled && !mobileMenuOpen;

  return (
    <>
      <motion.header
        className={`navbar ${mobileMenuOpen ? 'navbar--menu-open' : ''}`}
        initial={prefersReducedMotion ? false : { y: '-100%', opacity: 0 }}
        animate={{ y: isHidden ? '-100%' : '0%', opacity: isHidden ? 0 : 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
        style={{ pointerEvents: isHidden ? 'none' : 'auto' }}
        aria-hidden={isHidden}
      >
        <div className="container navbar-inner">
          <NavLink
            to="/"
            className="navbar-brand"
            onClick={closeMenu}
          >
            <span className="navbar-brand__mark" aria-hidden="true" />
            <span className="navbar-brand__name">Zibril Johny</span>
          </NavLink>

          <nav className="navbar-desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="navbar-toggle"
            onClick={toggleMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="container mobile-drawer__nav" aria-label="Mobile links">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.04 * index,
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `mobile-drawer__link ${isActive ? 'is-active' : ''}`
                    }
                    onClick={closeMenu}
                  >
                    <span className="mobile-drawer__index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-drawer__label">{link.name}</span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
