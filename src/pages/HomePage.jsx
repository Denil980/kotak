import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AtAGlanceSection from '../components/AtAGlanceSection';
import GetInvolvedSection from '../components/GetInvolvedSection';
import ImpactBannerSection from '../components/ImpactBannerSection';
import PartnerStrip from '../components/PartnerStrip';
import ScholarshipAppSection from '../components/ScholarshipAppSection';
import TransformationalStoriesSection from '../components/TransformationalStoriesSection';
import WhatWeDoBookSection from '../components/WhatWeDoBookSection';
import WhatsNewSection from '../components/WhatsNewSection';
import { EASE_OUT } from '../components/MotionBlocks';

const HERO_BACKGROUNDS = [
  '/assets/images/hero-1.jpg',
  '/assets/images/hero-2.jpg',
  '/assets/images/program-digital.jpg',
  '/assets/images/story-1.jpg'
];

export default function HomePage({ onWatchStory }) {
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. HERO SECTION — Full-Screen Auto-Cycling Presentation Hero */}
      <section className="kef-hero-fullbleed">
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_BACKGROUNDS[heroIdx]}
            className="kef-hero-bg-slide"
            style={{ backgroundImage: `url('${HERO_BACKGROUNDS[heroIdx]}')` }}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
          />
        </AnimatePresence>
        <div className="kef-hero-overlay" />
        <div className="container kef-hero-inner">
          <h1 className="kef-hero-big-title">
            <motion.span
              style={{ display: 'block' }}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            >
              A helping hand on the
            </motion.span>
            <motion.span
              style={{ display: 'block' }}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
            >
              ladder to success
            </motion.span>
          </h1>
        </div>
      </section>

      {/* 2. AT A GLANCE */}
      <AtAGlanceSection />

      {/* 3. 19 YEARS OF DRIVING SOCIAL IMPACT */}
      <ImpactBannerSection />

      {/* 4. WHAT WE DO — Scroll-Driven Teal Highlight, Book Opening & 3-Card Reveal */}
      <WhatWeDoBookSection />

      {/* 5. TRANSFORMATIONAL STORIES */}
      <TransformationalStoriesSection onReadStory={onWatchStory} />

      {/* 6. SCHOLARSHIP APPLICATION */}
      <ScholarshipAppSection />

      {/* 7. WHAT'S NEW */}
      <WhatsNewSection onPlayItem={onWatchStory} />

      {/* 8. GET INVOLVED */}
      <GetInvolvedSection />

      {/* 9. OUR PARTNERS */}
      <PartnerStrip />
    </>
  );
}
