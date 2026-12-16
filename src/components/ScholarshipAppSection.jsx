import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem, fadeUpVariants } from './MotionBlocks';

export default function ScholarshipAppSection() {
  return (
    <section className="kef-scholarship-app">
      <div className="container">
        <FadeUp>
          <div className="kef-eyebrow-line">
            <span /> SCHOLARSHIP APPLICATION
          </div>
          <h2 className="kef-section-heading">Guidelines - Eligibility &amp; Application Process</h2>
        </FadeUp>

        <StaggerContainer className="kef-sa-grid" staggerDelay={0.14}>
          {/* Left Card: Kotak Junior Scholarship 2026-27 */}
          <StaggerItem variants={fadeUpVariants(24, 0.6)}>
            <div className="kef-sa-card">
              <div className="kef-sa-sunburst" aria-hidden="true" />
              <div className="kef-sa-content">
                <h3>Kotak Junior Scholarship 2026-27</h3>
                <p>
                  Scholarship, academic support and life skills to support continuity in education for meritorious
                  students enrolled in Class 11 at Junior Colleges/Schools in Mumbai
                </p>
                <svg className="kef-sa-doodle" width="64" height="58" viewBox="0 0 64 58" fill="none" aria-hidden="true">
                  <path d="M52 10L16 24L32 30L52 10ZM52 10L38 42L32 30" stroke="#FFC928" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M22 36C14 42 12 48 16 54" stroke="#FFC928" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />
                </svg>
                <Link to="/scholarships/kotak-junior-scholarship" className="kef-gi-btn-red">
                  Learn More
                  <span className="kef-circle-white">
                    <ArrowRight size={14} color="#ED1C24" />
                  </span>
                </Link>
              </div>
              <img
                src="/assets/images/hero-1.jpg"
                alt="Kotak Junior Scholarship 2026-27 student"
                className="kef-sa-photo"
                loading="lazy"
              />
            </div>
          </StaggerItem>

          {/* Right Card: Kotak Kanya Scholarship 2026-27 */}
          <StaggerItem variants={fadeUpVariants(24, 0.6)}>
            <div className="kef-sa-card">
              <div className="kef-sa-petals" aria-hidden="true" />
              <div className="kef-sa-content">
                <h3>Kotak Kanya Scholarship 2026-27</h3>
                <p>
                  Pan-India scholarship to aid meritorious girl students in pursuit of higher education in STEM and
                  professional courses at premier educational institutions
                </p>
                <svg className="kef-sa-doodle" width="52" height="44" viewBox="0 0 52 44" fill="none" aria-hidden="true">
                  <path d="M12 28C18 16 32 14 40 20C34 26 30 34 20 34C16 34 12 31 12 28Z" fill="#FFC928" opacity="0.9" />
                </svg>
                <Link to="/scholarships/kotak-kanya-scholarship" className="kef-gi-btn-red">
                  Apply Now
                  <span className="kef-circle-white">
                    <ArrowRight size={14} color="#ED1C24" />
                  </span>
                </Link>
              </div>
              <img
                src="/assets/images/hero-3.jpg"
                alt="Kotak Kanya Scholarship 2026-27 scholar"
                className="kef-sa-photo"
                loading="lazy"
              />
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
