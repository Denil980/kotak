import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap } from 'lucide-react';

export default function ScholarshipSection({ onApply, onLearnMore }) {
  return (
    <section className="section" id="scholarships">
      <div className="container">
        <motion.div
          className="scholarship-promo"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="geo-circle-yellow" style={{ width: 150, height: 150, top: -60, right: -40, opacity: 0.18 }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <span className="eyebrow">
              <GraduationCap size={16} /> Financial Aid &amp; Mentorship
            </span>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              Kotak Kanya &amp; Junior Scholarships
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.86)', fontSize: '1.03rem', marginBottom: 26, maxWidth: 540 }}>
              Empowering meritorious students from economically disadvantaged families to pursue higher secondary and
              professional university degrees without financial barriers.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn-yellow" onClick={onApply}>
                Apply Now <ArrowRight size={17} />
              </button>
              <button type="button" className="btn btn-outline-white" onClick={onLearnMore}>
                Learn More
              </button>
            </div>
          </div>

          <img
            src="/assets/images/hero-3.jpg"
            alt="Kotak Education Foundation Scholar"
            className="scholarship-promo-img"
            style={{ position: 'relative', zIndex: 2 }}
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
