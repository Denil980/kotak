import { motion } from 'framer-motion';
import { LEADERSHIP_TEAM } from '../data/kefData';

export default function LeadershipSection() {
  return (
    <section className="section section-light" id="leadership">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow eyebrow-navy">Our Team</span>
          <h2 className="section-title">Leadership</h2>
          <p className="section-subtitle">
            Dedicated educators and social-sector leaders guiding our mission across India.
          </p>
        </motion.div>

        <div className="leadership-grid">
          {LEADERSHIP_TEAM.map((leader, idx) => (
            <motion.article
              className="leader-card"
              key={leader.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <img src={leader.image} alt={leader.name} className="leader-avatar" loading="lazy" />
              <h3 style={{ fontSize: '1.12rem' }}>{leader.name}</h3>
              <span className="leader-role">{leader.designation}</span>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{leader.bio}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
