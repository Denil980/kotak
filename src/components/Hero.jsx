import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero({ onExploreWork, onWatchStory }) {
  return (
    <section className="hero" id="hero">
      <motion.div
        className="geo-circle-yellow"
        style={{ width: 220, height: 220, top: -60, right: -40, opacity: 0.16 }}
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="geo-ring-teal"
        style={{ width: 260, height: 260, bottom: -80, left: -70 }}
        animate={{ rotate: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <span className="eyebrow">
            <Sparkles size={15} /> Empowering Future Generations
          </span>
          <h1 className="hero-title">
            Transforming Education, <span>Empowering Lives</span>
          </h1>
          <p className="hero-desc">
            Creating opportunities for children and young people through quality education, meaningful learning, and
            sustainable development.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-yellow" onClick={onExploreWork}>
              Explore Our Work <ArrowRight size={17} />
            </button>
            <button type="button" className="btn btn-outline-white" onClick={onWatchStory}>
              <Play size={16} fill="currentColor" /> Watch Our Story
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        >
          <motion.div
            className="geo-circle-yellow"
            style={{ width: 92, height: 92, top: -12, right: 16, zIndex: 1 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="geo-ring-teal"
            style={{ width: 130, height: 130, bottom: -20, right: -10, opacity: 0.75, zIndex: 1 }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />

          <img
            src="/assets/images/hero-1.jpg"
            alt="Students learning in a Kotak Education Foundation classroom"
            className="hero-main-img"
          />

          <motion.div
            className="hero-overlay-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div className="hero-overlay-badge">
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#00264D' }}>Holistic School &amp; Youth Impact</div>
              <div style={{ fontSize: '0.78rem', color: '#52657A' }}>Enabling dignity through education</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
