import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Building2, Sparkles } from 'lucide-react';
import { MISSION_PILLARS } from '../data/kefData';

const ICONS = { BookOpen, Building2, Sparkles };

export default function MissionSection({ onLearnMore }) {
  return (
    <section className="section section-light" id="mission">
      <div className="container mission-grid">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow eyebrow-navy">About Our Mission</span>
          <h2 className="section-title">Building Pathways Out of Poverty Through Education</h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            Kotak Education Foundation works closely with under-resourced schools, educators, families, and youth to
            create equal opportunities, strengthen whole-school ecosystems, and foster lifelong empowerment.
          </p>
          <button type="button" className="btn btn-navy" onClick={onLearnMore}>
            Explore Our Programs <ArrowRight size={17} />
          </button>
        </motion.div>

        <div className="mission-cards">
          {MISSION_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[pillar.icon] || BookOpen;
            return (
              <motion.div
                className="mission-card"
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <div className="mission-card-icon">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{pillar.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>{pillar.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
