import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function VisionMissionSection() {
  const runwayRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  // Phase 1 (0.06 -> 0.48): Horizontal pan from Vision (0%) to Mission (-50%)
  const trackX = useTransform(scrollYProgress, [0.06, 0.48], ['0%', '-50%']);

  // Phase 2 (0.42 -> 0.74): Mission children image rises slowly from below into position
  const missionImgY = useTransform(scrollYProgress, [0.42, 0.74], [240, 0]);
  const missionImgOpacity = useTransform(scrollYProgress, [0.40, 0.62], [0, 1]);

  // Phase 3 (0.72 -> 0.92): Mission text appears smoothly after the image settles
  const missionTextOpacity = useTransform(scrollYProgress, [0.72, 0.92], [0, 1]);
  const missionTextY = useTransform(scrollYProgress, [0.72, 0.92], [28, 0]);

  return (
    <section className="kef-vm-runway" ref={runwayRef} id="vision-mission">
      {/* Desktop Sticky Horizontal Pan + Bottom-to-Top Mission Reveal */}
      <div className="kef-vm-sticky">
        <motion.div className="kef-vm-track" style={{ x: trackX }}>
          {/* Panel 1: VISION */}
          <div className="kef-vm-panel">
            <div className="container kef-vm-panel-inner">
              <div className="kef-vm-art-wrap">
                <img src="/assets/images/about-vision.png" alt="Vision — Every dream within reach" />
              </div>
              <div className="kef-vm-copy">
                <div className="kef-eyebrow-line kef-eyebrow-light">
                  <span /> VISION
                </div>
                <h2>Every dream within reach. Pioneering fair and equitable education ecosystems.</h2>
              </div>
            </div>
          </div>

          {/* Panel 2: MISSION */}
          <div className="kef-vm-panel">
            <div className="container kef-vm-panel-inner kef-vm-panel-inner--mission">
              <motion.div
                className="kef-vm-art-wrap"
                style={{ y: missionImgY, opacity: missionImgOpacity }}
              >
                <img src="/assets/images/about-mission.png" alt="Mission — Empowering children and youth" />
              </motion.div>
              <motion.div
                className="kef-vm-copy kef-vm-copy--mission"
                style={{ opacity: missionTextOpacity, y: missionTextY }}
              >
                <div className="kef-eyebrow-line kef-eyebrow-light">
                  <span /> MISSION
                </div>
                <h2>
                  Our mission is to support children and youth from underprivileged families through different
                  education-based interventions to rise above the poverty line and lead a life of dignity through
                  sustainable processes.
                </h2>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile Vertical Stacked Layout */}
      <div className="kef-vm-mobile">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
          <div className="kef-vm-mobile-block">
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> VISION
            </div>
            <h2>Every dream within reach. Pioneering fair and equitable education ecosystems.</h2>
            <img src="/assets/images/about-vision.png" alt="Vision" className="kef-vm-mobile-img" loading="lazy" />
          </div>

          <div className="kef-vm-mobile-block">
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> MISSION
            </div>
            <h2>
              Our mission is to support children and youth from underprivileged families through different
              education-based interventions to rise above the poverty line and lead a life of dignity through
              sustainable processes.
            </h2>
            <img src="/assets/images/about-mission.png" alt="Mission" className="kef-vm-mobile-img" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
