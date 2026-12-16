import { motion } from 'framer-motion';
import { CENTERS_OF_EXCELLENCE } from '../data/kefData';

export default function CentersOfExcellence() {
  return (
    <section className="section section-navy" id="coe">
      <div className="geo-circle-yellow" style={{ width: 160, height: 160, top: -50, right: 60, opacity: 0.14 }} />
      <div className="geo-ring-teal" style={{ width: 200, height: 200, bottom: -70, left: -50, opacity: 0.25 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Innovation &amp; Pedagogy</span>
          <h2 className="section-title">Centers of Excellence</h2>
          <p className="section-subtitle">
            Specialized learning labs and research hubs driving scalable quality across school education and youth skilling.
          </p>
        </motion.div>

        <div className="coe-grid">
          {CENTERS_OF_EXCELLENCE.map((item, idx) => (
            <motion.article
              className="coe-card"
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="coe-body">
                <h3 style={{ fontSize: '1.15rem' }}>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
