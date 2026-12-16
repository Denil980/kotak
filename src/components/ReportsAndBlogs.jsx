import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { REPORTS_AND_BLOGS } from '../data/kefData';

const CATEGORIES = ['All', 'Annual Reports', 'News and Updates', 'Blogs', 'Leadership Stories', 'Education Stories'];

export default function ReportsAndBlogs({ onReadMore }) {
  const [filter, setFilter] = useState('All');

  const items = filter === 'All' ? REPORTS_AND_BLOGS : REPORTS_AND_BLOGS.filter((item) => item.type === filter);

  return (
    <section className="section" id="reports">
      <div className="container">
        <span className="eyebrow eyebrow-navy">Publications &amp; Insights</span>
        <h2 className="section-title">Annual Reports and Blogs</h2>
        <p className="section-subtitle">
          Explore audited impact reports, leadership perspectives, news updates, and stories from the field.
        </p>

        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="reports-grid">
          {items.map((item, idx) => (
            <motion.article
              className="prog-card"
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div className="prog-img-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="prog-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--teal)', fontWeight: 700 }}>
                  <span>{item.type}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{item.date}</span>
                </div>
                <h3 style={{ fontSize: '1.1rem', margin: '8px 0' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.summary}</p>
                <button type="button" className="prog-link" onClick={() => onReadMore(item)}>
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
