import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import { IMPACT_STORIES } from '../data/kefData';

export default function ImpactStories({ onReadStory }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = IMPACT_STORIES[activeIndex];

  return (
    <section className="section section-navy" id="stories">
      <div className="geo-circle-yellow" style={{ width: 180, height: 180, top: -60, left: -50, opacity: 0.14 }} />
      <div className="geo-ring-teal" style={{ width: 220, height: 220, bottom: -90, right: -40, opacity: 0.25 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <span className="eyebrow">Real Voices</span>
        <h2 className="section-title">Impact Stories</h2>
        <p className="section-subtitle">
          First-person journeys of students, teachers, and youth building brighter futures.
        </p>

        <div className="stories-grid">
          <motion.img
            key={story.id}
            src={story.image}
            alt={story.name}
            className="story-feature-img"
            initial={{ opacity: 0.4, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          />

          <motion.div
            key={`${story.id}-text`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Quote size={34} color="#FFC928" style={{ marginBottom: 12 }} />
            <h3 style={{ fontSize: '1.7rem', marginBottom: 12 }}>{story.headline}</h3>
            <p style={{ color: 'rgba(255,255,255,0.84)', marginBottom: 14, fontSize: '1.02rem' }}>{story.summary}</p>
            <p style={{ color: '#4BC4C2', fontWeight: 600, fontSize: '0.92rem', marginBottom: 22 }}>
              {story.name} — {story.location}
            </p>

            <button type="button" className="btn btn-yellow" onClick={() => onReadStory(story)}>
              Read Story <ArrowRight size={17} />
            </button>

            <div className="story-tabs">
              {IMPACT_STORIES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`story-tab-btn ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
