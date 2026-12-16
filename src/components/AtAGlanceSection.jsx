import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { StaggerContainer, StaggerItem, fadeUpVariants } from './MotionBlocks';

export default function AtAGlanceSection() {
  return (
    <section className="kef-at-glance">
      <div className="container">
        <StaggerContainer className="kef-ag-wrap" staggerDelay={0.12}>
          <StaggerItem variants={fadeUpVariants(18, 0.5)}>
            <div className="kef-eyebrow-line">
              <span /> AT A GLANCE
            </div>
            <h2 className="kef-ag-title">
              Driving systemic reform and
              <br />
              long-term Impact at Scale
            </h2>
          </StaggerItem>

          <StaggerItem variants={fadeUpVariants(18, 0.55)}>
            <p className="kef-ag-copy">
              Established in 2007, Kotak Education Foundation equips children and youth from underserved communities
              with quality school education, merit-cum-means scholarships and vocational education.
            </p>
          </StaggerItem>

          <StaggerItem variants={fadeUpVariants(18, 0.55)}>
            <p className="kef-ag-copy">
              Vast experience and expertise come together in KEF&apos;s spectrum of offerings, building the capacity of
              educators and nudging positive learning outcomes.
            </p>
          </StaggerItem>

          <StaggerItem variants={fadeUpVariants(16, 0.5)}>
            <Link to="/about" className="kef-ag-cta">
              About Us
              <span className="kef-red-circle-btn">
                <ArrowRight size={15} />
              </span>
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
