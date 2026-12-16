import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, MapPin, School, Users } from 'lucide-react';
import { IMPACT_STATS } from '../data/kefData';

const ICONS = { Users, School, GraduationCap, MapPin };

function CountUpNumber({ target, suffix, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="stat-value">
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export default function ImpactStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section className="stats-wrapper" id="stats" ref={ref}>
      <div className="container">
        <motion.div
          className="stats-card"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          {IMPACT_STATS.map((item) => {
            const Icon = ICONS[item.icon] || Users;
            return (
              <div className="stat-item" key={item.id}>
                <div className="stat-icon">
                  <Icon size={24} />
                </div>
                <CountUpNumber target={item.value} suffix={item.suffix} active={inView} />
                <div className="stat-label">{item.label}</div>
              </div>
            );
          })}
        </motion.div>
        <p className="stats-note">* Placeholder figures shown pending verified annual audit data.</p>
      </div>
    </section>
  );
}
