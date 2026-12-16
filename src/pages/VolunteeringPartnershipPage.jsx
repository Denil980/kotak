import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { EASE_OUT, FadeIn, FadeUp } from '../components/MotionBlocks';

const V_WHEEL_COLORS = ['#F5B81D', '#2BB146', '#44B4C0', '#F26522', '#F5B81D', '#2BB146', '#44B4C0', '#F26522'];

export default function VolunteeringPartnershipPage() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="kef-se-hero">
        <div className="container">
          <FadeIn onLoad duration={0.65}>
            <div className="kef-vp-hero-frame">
              <div className="kef-se-hero-breadcrumb">
                <Link to="/">Home</Link> <span>/</span> <span>Get Involved</span> <span>/</span>{' '}
                <strong>Volunteering Partnership And Collaboration</strong>
              </div>

              <h1 className="kef-se-hero-title">
                Volunteering,
                <br />
                Partnership &amp;
                <br />
                Collaboration
              </h1>

              <div className="kef-vp-hero-art">
                <img
                  src="/assets/images/vp-hero-art.png"
                  alt="Volunteering, Partnership and Collaboration at Kotak Education Foundation"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. OVERVIEW WITH CONTINUOUSLY ROTATING COLORED V-WHEEL */}
      <section className="kef-se-overview">
        <div className="container kef-se-overview-grid">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> OVERVIEW
            </div>
            <h2 className="kef-se-overview-title">
              Small Acts Of Kindness Can
              <br />
              Transform The World
            </h2>
            <p className="kef-se-overview-p">
              Come, be part of a dynamic and transformative mission. Volunteer with Kotak Education Foundation and make a
              meaningful difference to underprivileged children and youth. Plenty of volunteering opportunities await
              you, whether you are a student, a corporate or an individual, whether you can devote a few hours or days
              and weeks to a good cause.
            </p>
            <p className="kef-se-overview-p">
              A rich and insightful learning experience with exposure to diverse challenges, volunteering with KEF gives
              you a platform to apply your skills and breathe new life into your passion.
            </p>
          </FadeUp>

          <div className="kef-vp-wheel-wrap" aria-hidden="true">
            <svg className="kef-vp-wheel-svg" width="250" height="250" viewBox="0 0 260 260" fill="none">
              {V_WHEEL_COLORS.map((color, idx) => (
                <g key={idx} transform={`rotate(${idx * 45} 130 130)`}>
                  <path d="M114 14H128L130 78L132 14H146L138 92H122L114 14Z" fill={color} />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE HOVER-SWAP CARDS */}
      <section className="kef-vp-cards-section" id="get-involved-cards">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> VOLUNTEERING, PARTNERSHIP &amp; COLLABORATION
            </div>
            <h2 className="kef-vp-cards-heading">
              Build a connect, expand your network,
              <br />
              boost your skills
            </h2>
          </FadeUp>

          <div
            className={`kef-vp-cards-row ${hoveredCard === 'volunteer' ? 'is-hover-left' : ''}`}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Card 1: Smaller by default, expands on hover */}
            <div
              className="kef-vp-card kef-vp-card-navy"
              onMouseEnter={() => setHoveredCard('volunteer')}
              onFocus={() => setHoveredCard('volunteer')}
              tabIndex={0}
            >
              <div className="kef-vp-card-top">
                <span className="kef-vp-card-tag">Volunteering</span>
                <h3>Dedicate your time and make a difference</h3>
              </div>

              <div className="kef-vp-card-bottom">
                <Link to="/contact" className="kef-vp-start-btn">
                  <span>Get Started</span>
                  <span className="kef-vp-start-arrow">
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </span>
                </Link>
                <img
                  src="/assets/images/vp-card-volunteer.png"
                  alt="KEF Volunteer mentoring students"
                  className="kef-vp-card-img"
                />
              </div>
            </div>

            {/* Card 2: Bigger by default, shrinks when Card 1 is hovered */}
            <div
              className="kef-vp-card kef-vp-card-teal"
              onMouseEnter={() => setHoveredCard('partner')}
              onFocus={() => setHoveredCard('partner')}
              tabIndex={0}
            >
              <div className="kef-vp-card-top">
                <span className="kef-vp-card-tag">Partnership &amp; Collaboration</span>
                <h3>
                  Join forces with us to
                  <br />
                  drive community impact
                </h3>
              </div>

              <div className="kef-vp-card-bottom">
                <Link to="/contact" className="kef-vp-start-btn">
                  <span>Get Started</span>
                  <span className="kef-vp-start-arrow">
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </span>
                </Link>
                <img
                  src="/assets/images/vp-card-partner.png"
                  alt="Partnership and Collaboration with KEF"
                  className="kef-vp-card-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRANSFORMATIONAL STORIES (Kind Hearts Helping Hands) */}
      <section className="kef-vp-stories-section" id="kind-hearts">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> TRANSFORMATIONAL STORIES
            </div>
            <h2 className="kef-vp-stories-heading">Kind Hearts Helping Hands</h2>
          </FadeUp>

          <div className="kef-vp-video-card" onClick={() => setVideoOpen(true)} role="button" tabIndex={0}>
            <img src="/assets/images/vp-story-thumb.png" alt="Voices of KEF Volunteers" />
          </div>
        </div>
      </section>

      {/* Volunteer Video Story Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              className="modal-box"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close story modal"
                onClick={() => setVideoOpen(false)}
              >
                <X size={20} />
              </button>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#013464', marginBottom: 8 }}>
                TRANSFORMATIONAL STORIES
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 12 }}>Voices of KEF Volunteers</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: '#374151', marginBottom: 18 }}>
                Kotak Education Foundation began its journey in 2007 with just 3 volunteers. Today, hundreds of mentors,
                corporate partners, and community changemakers collaborate with KEF to empower children and youth
                across India.
              </p>
              <Link to="/contact" className="btn btn-yellow" onClick={() => setVideoOpen(false)}>
                Become a Volunteer
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
