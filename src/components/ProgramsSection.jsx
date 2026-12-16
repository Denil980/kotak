import { motion } from 'framer-motion';
import { ArrowRight, Award, BookOpen, Briefcase, HeartHandshake, School, Users } from 'lucide-react';
import { PROGRAMS } from '../data/kefData';

const ICONS = { BookOpen, School, Award, HeartHandshake, Users, Briefcase };

export default function ProgramsSection({ onSelectProgram }) {
  return (
    <section className="section" id="programs">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow eyebrow-navy">What We Do</span>
          <h2 className="section-title">Programs and Initiatives</h2>
          <p className="section-subtitle">
            Holistic interventions spanning foundational schooling, teacher mentoring, scholarships, and youth skilling.
          </p>
        </motion.div>

        <div className="programs-grid-6">
          {PROGRAMS.map((prog, idx) => {
            const Icon = ICONS[prog.icon] || BookOpen;
            return (
              <motion.article
                className="prog-card"
                key={prog.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="prog-img-wrap">
                  <img src={prog.image} alt={prog.title} loading="lazy" />
                </div>
                <div className="prog-body">
                  <div className="prog-icon-badge">
                    <Icon size={20} />
                  </div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase' }}>
                    {prog.category}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', margin: '6px 0 8px' }}>{prog.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>{prog.desc}</p>
                  <button type="button" className="prog-link" onClick={() => onSelectProgram(prog)}>
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
