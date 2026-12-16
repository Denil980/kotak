import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { FadeUp, StaggerContainer, StaggerItem, fadeUpVariants } from './MotionBlocks';

const ROW_ONE = [
  { label: 'STATES', value: 4, indian: false },
  { label: 'SCHOOLS', value: 3423, indian: true },
  { label: 'STUDENTS', value: 976524, indian: true },
  { label: 'HEAD TEACHERS', value: 3720, indian: true }
];

const ROW_TWO = [
  { label: 'TEACHERS', value: 43289, indian: true },
  { label: 'YOUTH TRAINED', value: 31154, indian: true },
  { label: 'SCHOLARS', value: 7909, indian: true }
];

function ImpactNumber({ value, indian, active }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);

  return (
    <div className="kef-ib-num">
      {display.toLocaleString(indian ? 'en-IN' : 'en-US')}
    </div>
  );
}

export default function ImpactBannerSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      className="kef-impact-banner"
      ref={ref}
      style={{ backgroundImage: "url('/assets/images/hero-1.jpg')" }}
    >
      <div className="kef-ib-overlay" />
      <div className="container kef-ib-inner">
        <FadeUp>
          <div className="kef-eyebrow-line kef-eyebrow-light">
            <span /> IMPACT
          </div>
          <h2 className="kef-ib-title">19 years of driving social impact</h2>
        </FadeUp>

        <StaggerContainer className="kef-ib-row-4" staggerDelay={0.1}>
          {ROW_ONE.map((item) => (
            <StaggerItem key={item.label} className="kef-ib-stat" variants={fadeUpVariants(18, 0.55)}>
              <span className="kef-ib-label">{item.label}</span>
              <ImpactNumber value={item.value} indian={item.indian} active={inView} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <StaggerContainer className="kef-ib-row-3" staggerDelay={0.1} delayChildren={0.2}>
          {ROW_TWO.map((item) => (
            <StaggerItem key={item.label} className="kef-ib-stat" variants={fadeUpVariants(18, 0.55)}>
              <span className="kef-ib-label">{item.label}</span>
              <ImpactNumber value={item.value} indian={item.indian} active={inView} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
