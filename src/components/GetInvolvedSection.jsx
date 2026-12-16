import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem, fadeUpVariants } from './MotionBlocks';

export default function GetInvolvedSection() {
  const [hoverFirst, setHoverFirst] = useState(false);

  return (
    <section className="kef-get-involved">
      <div className="container">
        <FadeUp>
          <div className="kef-eyebrow-line">
            <span /> GET INVOLVED
          </div>
          <h2 className="kef-section-heading">Volunteer, partner with us or join us!</h2>
        </FadeUp>

        <StaggerContainer
          className={`kef-gi-grid ${hoverFirst ? 'is-first-hovered' : ''}`}
          staggerDelay={0.14}
        >
          {/* Card 1: Volunteering and Collaboration */}
          <StaggerItem className="kef-gi-slot kef-gi-slot-1" variants={fadeUpVariants(24, 0.6)}>
            <Link
              to="/contact"
              className="kef-gi-card kef-gi-navy"
              onMouseEnter={() => setHoverFirst(true)}
              onMouseLeave={() => setHoverFirst(false)}
            >
              <div className="kef-gi-content">
                <span className="kef-gi-tag-teal">Volunteering and Collaboration</span>
                <h3>Enrich lives, drive positive change</h3>
                <span className="kef-gi-btn-red">
                  Get Started
                  <span className="kef-circle-white">
                    <ArrowRight size={14} color="#ED1C24" />
                  </span>
                </span>
              </div>
              <img
                src="/assets/images/gi-volunteer-art.png"
                alt="Volunteering and Collaboration"
                className="kef-gi-side-art"
                loading="lazy"
              />
            </Link>
          </StaggerItem>

          {/* Card 2: Careers */}
          <StaggerItem className="kef-gi-slot kef-gi-slot-2" variants={fadeUpVariants(24, 0.6)}>
            <Link to="/contact" className="kef-gi-card kef-gi-red">
              <div className="kef-gi-content">
                <span className="kef-gi-tag-yellow">Careers</span>
                <h3>Energise your career! Grow with us.</h3>
                <span className="kef-gi-btn-white">
                  Get Started
                  <span className="kef-circle-red">
                    <ArrowRight size={14} color="#FFFFFF" />
                  </span>
                </span>
              </div>
              <img
                src="/assets/images/gi-careers-art.png"
                alt="Careers at Kotak Education Foundation"
                className="kef-gi-side-art"
                loading="lazy"
              />
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
