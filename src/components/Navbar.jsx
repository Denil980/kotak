import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenSupport }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand-group" aria-label="Kotak Education Foundation Home">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
            <circle cx="22" cy="22" r="21" fill="#073763" />
            <circle cx="15" cy="22" r="6.5" stroke="#FFFFFF" strokeWidth="3.2" />
            <circle cx="29" cy="22" r="6.5" stroke="#FFFFFF" strokeWidth="3.2" />
            <path d="M22 10.5V33.5" stroke="#ED1C24" strokeWidth="3.6" strokeLinecap="round" />
          </svg>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.3rem', color: '#ED1C24', lineHeight: 1 }}>
              kotak
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.78rem', color: '#073763', lineHeight: 1.2 }}>
              Education Foundation
            </div>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            About Us
          </NavLink>

          <div
            className="nav-item"
            onMouseEnter={() => setDropdown('work')}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              className={`nav-link ${
                location.pathname === '/school-education' ||
                location.pathname === '/scholarship' ||
                location.pathname === '/vocational-education'
                  ? 'active'
                  : ''
              }`}
              onClick={() => setDropdown((prev) => (prev === 'work' ? null : 'work'))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
            >
              What We Do <ChevronDown size={15} />
            </button>
            <AnimatePresence>
              {dropdown === 'work' && (
                <motion.div
                  className="nav-dropdown"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link to="/school-education">
                    <strong>School Education</strong>
                    <span>Capacity building &amp; school ecosystems</span>
                  </Link>
                  <Link to="/scholarship">
                    <strong>Scholarship</strong>
                    <span>Financial aid, mentoring &amp; career support</span>
                  </Link>
                  <Link to="/vocational-education">
                    <strong>Vocational Education &amp; Livelihood</strong>
                    <span>Youth skilling &amp; 100% placement support</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="nav-item"
            onMouseEnter={() => setDropdown('news')}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              className={`nav-link ${location.pathname === '/blogs' ? 'active' : ''}`}
              onClick={() => setDropdown((prev) => (prev === 'news' ? null : 'news'))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
            >
              News and Events <ChevronDown size={15} />
            </button>
            <AnimatePresence>
              {dropdown === 'news' && (
                <motion.div
                  className="nav-dropdown"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link to="/blogs">
                    <strong>Blogs</strong>
                    <span>Leadership blogs &amp; impact stories</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className="nav-item"
            onMouseEnter={() => setDropdown('involved')}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              className={`nav-link ${location.pathname === '/volunteering-partnership' ? 'active' : ''}`}
              onClick={() => setDropdown((prev) => (prev === 'involved' ? null : 'involved'))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
            >
              Get Involved <ChevronDown size={15} />
            </button>
            <AnimatePresence>
              {dropdown === 'involved' && (
                <motion.div
                  className="nav-dropdown"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link to="/volunteering-partnership">
                    <strong>Volunteering, Partnership &amp; Collaboration</strong>
                    <span>Dedicate time or partner for community impact</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Contact Us
          </NavLink>
        </nav>

        <button
          type="button"
          className="hamburger-btn"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <NavLink to="/" end className="mobile-link">Home</NavLink>
            <NavLink to="/about" className="mobile-link">About Us</NavLink>
            <NavLink to="/school-education" className="mobile-link">School Education</NavLink>
            <NavLink to="/scholarship" className="mobile-link">Scholarship</NavLink>
            <NavLink to="/vocational-education" className="mobile-link">Vocational Education &amp; Livelihood</NavLink>
            <NavLink to="/blogs" className="mobile-link">Blogs</NavLink>
            <NavLink to="/volunteering-partnership" className="mobile-link">Volunteering &amp; Partnership</NavLink>
            <NavLink to="/contact" className="mobile-link">Contact Us</NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
