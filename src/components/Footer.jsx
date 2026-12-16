import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Facebook, Instagram, Linkedin, Mail, MapPin, Youtube } from 'lucide-react';

export default function Footer() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (key) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="kef-footer">
      {/* Top Schoolhouse Roof & Clouds */}
      <div className="kef-footer-roof-band" aria-hidden="true">
        {/* Left Teal Cloud */}
        <svg className="kef-cloud-left" width="110" height="72" viewBox="0 0 110 72" fill="none">
          <circle cx="32" cy="44" r="24" fill="#48C4C2" />
          <circle cx="58" cy="30" r="28" fill="#48C4C2" />
          <circle cx="82" cy="46" r="20" fill="#48C4C2" />
        </svg>

        {/* Right Teal Cloud */}
        <svg className="kef-cloud-right" width="136" height="84" viewBox="0 0 136 84" fill="none">
          <circle cx="36" cy="48" r="26" fill="#48C4C2" />
          <circle cx="72" cy="34" r="32" fill="#48C4C2" />
          <circle cx="106" cy="50" r="24" fill="#48C4C2" />
        </svg>

        {/* Scalloped Roof Pattern */}
        <div className="kef-roof-tiles" />
      </div>

      {/* Left Schoolhouse Gable with Yellow Arched Door & Coral Steps */}
      <div className="kef-schoolhouse-gable" aria-hidden="true">
        <div className="kef-gable-triangle" />
        <div className="kef-gable-wall">
          <div className="kef-yellow-door">
            <div className="kef-door-steps">
              <span style={{ width: '48%' }} />
              <span style={{ width: '72%' }} />
              <span style={{ width: '96%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="kef-footer-main">
        <div className="container kef-footer-grid">
          {/* Left Column: White Logo Card + Circular Social Icons */}
          <div className="kef-footer-brand-col">
            <Link to="/" className="kef-footer-logo-card" aria-label="Kotak Education Foundation Home">
              <svg width="42" height="36" viewBox="0 0 46 38" fill="none" aria-hidden="true">
                <circle cx="15" cy="19" r="11" stroke="#073763" strokeWidth="4.5" />
                <circle cx="31" cy="19" r="11" stroke="#073763" strokeWidth="4.5" />
                <path d="M23 7V31" stroke="#ED1C24" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.22rem', color: '#ED1C24', lineHeight: 1 }}>
                  kotak
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.74rem', color: '#073763', lineHeight: 1.25 }}>
                  Education Foundation
                </div>
              </div>
            </Link>

            <div className="kef-footer-socials">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="kef-social-circle">
                <Linkedin size={16} />
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="kef-social-circle">
                <Facebook size={16} />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="kef-social-circle">
                <Youtube size={16} />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="kef-social-circle">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Middle Box: 2-Column Navigation Links */}
          <div className="kef-footer-box">
            <div className="kef-footer-links-grid">
              <div className="kef-footer-link-col">
                <Link to="/about" className="kef-footer-link">About Us</Link>

                <div>
                  <button type="button" className="kef-footer-link kef-footer-drop-btn" onClick={() => toggleMenu('news')}>
                    News and Events <ChevronDown size={15} style={{ transform: openMenu === 'news' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {openMenu === 'news' && (
                    <div className="kef-footer-sublinks">
                      <Link to="/blogs">Blogs &amp; News</Link>
                      <Link to="/impact">Annual Reports</Link>
                    </div>
                  )}
                </div>

                <Link to="/stories" className="kef-footer-link">Poetry Recitation Competition</Link>
                <Link to="/about" className="kef-footer-link">Child Protection Policy</Link>
              </div>

              <div className="kef-footer-link-col">
                <div>
                  <button type="button" className="kef-footer-link kef-footer-drop-btn" onClick={() => toggleMenu('work')}>
                    What We Do <ChevronDown size={15} style={{ transform: openMenu === 'work' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {openMenu === 'work' && (
                    <div className="kef-footer-sublinks">
                      <Link to="/our-work">All Programs</Link>
                      <Link to="/scholarships">Scholarships</Link>
                    </div>
                  )}
                </div>

                <div>
                  <button type="button" className="kef-footer-link kef-footer-drop-btn" onClick={() => toggleMenu('involved')}>
                    Get Involved <ChevronDown size={15} style={{ transform: openMenu === 'involved' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {openMenu === 'involved' && (
                    <div className="kef-footer-sublinks">
                      <Link to="/scholarships">Apply for Scholarship</Link>
                      <Link to="/contact">Partner With Us</Link>
                    </div>
                  )}
                </div>

                <Link to="/contact" className="kef-footer-link">Contact Us</Link>
              </div>
            </div>
          </div>

          {/* Right Box: Contact Information */}
          <div className="kef-footer-box">
            <h4 className="kef-footer-contact-title">Contact Information</h4>
            <div className="kef-contact-row">
              <span className="kef-yellow-icon">
                <MapPin size={16} color="#052B50" />
              </span>
              <p>
                Kotak Education Foundation, Ujagar Compound, opposite Deonar bus depot, off Sion - Trombay Road, MBPT
                Colony, Deonar, Chembur, Mumbai, Maharashtra 400088
              </p>
            </div>
            <div className="kef-contact-row" style={{ marginTop: 16 }}>
              <span className="kef-yellow-icon">
                <Mail size={16} color="#052B50" />
              </span>
              <a href="mailto:contact@kotakeducationfoundation.org">contact@kotakeducationfoundation.org</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="kef-footer-bottom">
        <div className="container kef-footer-bottom-inner">
          <div className="kef-footer-legal">
            <Link to="/about">Disclaimer</Link>
            <Link to="/contact">Privacy Policy</Link>
            <span>Copyright 2026 Kotak Education Foundation. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
