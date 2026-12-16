import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function WhatWeDoBookSection() {
  const runwayRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  // Phase 1 (0.0 -> 0.20): Teal box highlight sweeps across "lead a life of dignity"
  const highlightScale = useTransform(scrollYProgress, [0.02, 0.2], [0, 1]);

  // Phase 2 (0.20 -> 0.38): Teal book drops down & fans open like a book
  const introOpacity = useTransform(scrollYProgress, [0.36, 0.46], [1, 0]);
  const introY = useTransform(scrollYProgress, [0.36, 0.46], [0, -80]);
  const bookY = useTransform(scrollYProgress, [0.2, 0.28], [-60, 40]);
  const bookOpacity = useTransform(scrollYProgress, [0.19, 0.24, 0.42, 0.48], [0, 1, 1, 0]);

  const page1Rot = useTransform(scrollYProgress, [0.25, 0.38], [0, -88]);
  const page2Rot = useTransform(scrollYProgress, [0.25, 0.38], [0, -44]);
  const page4Rot = useTransform(scrollYProgress, [0.25, 0.38], [0, 44]);
  const page5Rot = useTransform(scrollYProgress, [0.25, 0.38], [0, 88]);

  // Phase 3 (0.44 -> 1.0): Cards Grid enters, reveals Card 1 -> Card 2 -> shifts left col up to reveal Card 3
  const cardsContainerOpacity = useTransform(scrollYProgress, [0.43, 0.52], [0, 1]);
  const cardsContainerY = useTransform(scrollYProgress, [0.43, 0.52], [60, 0]);

  const card1MediaOpacity = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);
  const card1MediaY = useTransform(scrollYProgress, [0.5, 0.6], [24, 0]);

  const card2MediaOpacity = useTransform(scrollYProgress, [0.64, 0.74], [0, 1]);
  const card2MediaY = useTransform(scrollYProgress, [0.64, 0.74], [24, 0]);

  const leftColumnShiftY = useTransform(scrollYProgress, [0.76, 0.92], [0, -354]);
  const card3MediaOpacity = useTransform(scrollYProgress, [0.84, 0.95], [0, 1]);
  const card3MediaY = useTransform(scrollYProgress, [0.84, 0.95], [24, 0]);

  return (
    <section className="kef-wwd-runway" ref={runwayRef} id="what-we-do-book">
      {/* Desktop Sticky Scroll-Driven Stage */}
      <div className="kef-wwd-sticky">
        <div className="container kef-wwd-inner">
          {/* Phase 1 & 2: Mission Statement + Book Opening */}
          <motion.div className="kef-wwd-intro-layer" style={{ opacity: introOpacity, y: introY }}>
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> WHAT WE DO
            </div>
            <h2 className="kef-wwd-headline">
              Our mission is to support underprivileged children
              <br />
              and youth through education-based interventions
              <br />
              that enable them to{' '}
              <span className="kef-wwd-dignity-wrap">
                <motion.span className="kef-wwd-dignity-bg" style={{ scaleX: highlightScale }} />
                <span className="kef-wwd-dignity-text">lead a life of dignity</span>
              </span>
              .
            </h2>

            {/* Teal Book Fanning Open */}
            <motion.div className="kef-book-stage" style={{ y: bookY, opacity: bookOpacity }}>
              <motion.div className="kef-book-page" style={{ rotate: page1Rot }} />
              <motion.div className="kef-book-page" style={{ rotate: page2Rot }} />
              <div className="kef-book-page" />
              <motion.div className="kef-book-page" style={{ rotate: page4Rot }} />
              <motion.div className="kef-book-page" style={{ rotate: page5Rot }} />
            </motion.div>
          </motion.div>

          {/* Phase 3: Asymmetric 3-Card Showcase */}
          <motion.div className="kef-wwd-cards-layer" style={{ opacity: cardsContainerOpacity, y: cardsContainerY }}>
            <div className="kef-wwd-cards-grid">
              {/* Left Column: School Education (top) + Scholarship (bottom) */}
              <motion.div className="kef-wwd-left-col" style={{ y: leftColumnShiftY }}>
                {/* Card 1: School Education (Teal) */}
                <div className="kef-wwd-card kef-wwd-card-teal">
                  <div className="kef-wwd-card-head">
                    <h3>School Education</h3>
                    <Link to="/our-work/school-transformation" className="kef-wwd-card-cta">
                      Read more{' '}
                      <span className="kef-red-circle-sm">
                        <ArrowRight size={12} />
                      </span>
                    </Link>
                  </div>
                  <motion.div className="kef-wwd-card-visual" style={{ opacity: card1MediaOpacity, y: card1MediaY }}>
                    <img src="/assets/images/wwd-school.png" alt="School Education" />
                  </motion.div>
                </div>

                {/* Card 3: Scholarship (Yellow) */}
                <div className="kef-wwd-card kef-wwd-card-yellow">
                  <div className="kef-wwd-card-head">
                    <h3>Scholarship</h3>
                    <Link to="/scholarships" className="kef-wwd-card-cta">
                      Get started{' '}
                      <span className="kef-red-circle-sm">
                        <ArrowRight size={12} />
                      </span>
                    </Link>
                  </div>
                  <motion.div className="kef-wwd-card-visual" style={{ opacity: card3MediaOpacity, y: card3MediaY }}>
                    <img src="/assets/images/wwd-scholarship.png" alt="Scholarship" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Right Column: Vocational Education (Tall Green) */}
              <div className="kef-wwd-card kef-wwd-card-green">
                <div className="kef-wwd-card-head">
                  <h3>Vocational Education</h3>
                  <Link to="/our-work/kotak-unnati-skilling" className="kef-wwd-card-cta">
                    Learn more{' '}
                    <span className="kef-red-circle-sm">
                      <ArrowRight size={12} />
                    </span>
                  </Link>
                </div>
                <motion.div className="kef-wwd-card-visual" style={{ opacity: card2MediaOpacity, y: card2MediaY }}>
                  <img src="/assets/images/wwd-vocational.png" alt="Vocational Education" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Non-Pinned Clean Layout */}
      <div className="kef-wwd-mobile">
        <div className="container">
          <div className="kef-eyebrow-line kef-eyebrow-light">
            <span /> WHAT WE DO
          </div>
          <h2 className="kef-wwd-headline" style={{ marginBottom: 28 }}>
            Our mission is to support underprivileged children and youth through education-based interventions that
            enable them to <span className="kef-wwd-dignity-mobile">lead a life of dignity</span>.
          </h2>
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="kef-wwd-card kef-wwd-card-teal" style={{ minHeight: 280 }}>
              <div className="kef-wwd-card-head">
                <h3>School Education</h3>
                <Link to="/our-work/school-transformation" className="kef-wwd-card-cta">
                  Read more <span className="kef-red-circle-sm"><ArrowRight size={12} /></span>
                </Link>
              </div>
              <img src="/assets/images/wwd-school.png" alt="School Education" className="kef-wwd-mobile-img" />
            </div>
            <div className="kef-wwd-card kef-wwd-card-green" style={{ minHeight: 280 }}>
              <div className="kef-wwd-card-head">
                <h3>Vocational Education</h3>
                <Link to="/our-work/kotak-unnati-skilling" className="kef-wwd-card-cta">
                  Learn more <span className="kef-red-circle-sm"><ArrowRight size={12} /></span>
                </Link>
              </div>
              <img src="/assets/images/wwd-vocational.png" alt="Vocational Education" className="kef-wwd-mobile-img" />
            </div>
            <div className="kef-wwd-card kef-wwd-card-yellow" style={{ minHeight: 280 }}>
              <div className="kef-wwd-card-head">
                <h3>Scholarship</h3>
                <Link to="/scholarships" className="kef-wwd-card-cta">
                  Get started <span className="kef-red-circle-sm"><ArrowRight size={12} /></span>
                </Link>
              </div>
              <img src="/assets/images/wwd-scholarship.png" alt="Scholarship" className="kef-wwd-mobile-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
