import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { EASE_OUT } from './MotionBlocks';

const TRANSFORMATIONAL_STORIES = [
  {
    id: 'anil',
    title: 'Anil Discovers a Whole New World',
    p1: 'Anil Kakade, a schoolteacher, rapidly gained digital know-how through KEF’s Digital Learning Solutions Project.',
    p2: 'Skilfully integrating technology into education, he transformed the classroom experience, designed a Mathematics app and grew into an accomplished Master Trainer.',
    attribution: 'KEF Digital Learning Solutions | Anil Kakade',
    image: '/assets/images/story-2.jpg',
    thumb: '/assets/images/program-digital.jpg'
  },
  {
    id: 'priya',
    title: 'Priya Steps Into Computer Engineering',
    p1: 'With support from the Kotak Kanya Scholarship, Priya became the first in her family to pursue an undergraduate engineering degree.',
    p2: 'Alongside tuition assistance, 1-on-1 industry mentorship empowered her to lead weekend coding clubs for younger girls in Pune.',
    attribution: 'Kotak Kanya Scholarship | Priya Deshmukh',
    image: '/assets/images/story-1.jpg',
    thumb: '/assets/images/hero-3.jpg'
  },
  {
    id: 'sneha',
    title: 'Sneha Builds Financial Independence',
    p1: 'After completing junior college, Sneha enrolled in KEF’s Kotak Unnati IT-ITES vocational training program in Thane.',
    p2: 'Practical workplace simulations and mock interviews helped her secure a full-time corporate role within three weeks of graduation.',
    attribution: 'Kotak Unnati Livelihoods | Sneha Sawant',
    image: '/assets/images/story-3.jpg',
    thumb: '/assets/images/hero-2.jpg'
  },
  {
    id: 'ananya',
    title: 'Joyful Reading Corners Spark Curiosity',
    p1: 'In partner municipal schools across Navi Mumbai, bilingual storybooks and phonics coaching transformed early-grade classrooms.',
    p2: 'Over 80% of Grade 3 learners achieved reading fluency, turning reluctant readers into confident young storytellers.',
    attribution: 'Foundational Literacy | Ananya Nair',
    image: '/assets/images/story-4.jpg',
    thumb: '/assets/images/hero-1.jpg'
  }
];

export default function TransformationalStoriesSection({ onReadStory }) {
  const [index, setIndex] = useState(0);
  const runwayRef = useRef(null);
  const anchorRef = useRef(null);
  const portraitRef = useRef(null);
  const [dotOrigin, setDotOrigin] = useState({ dx: 380, dy: -180 });
  const current = TRANSFORMATIONAL_STORIES[index];

  useLayoutEffect(() => {
    const measure = () => {
      if (!anchorRef.current || !portraitRef.current) return;
      const a = anchorRef.current.getBoundingClientRect();
      const p = portraitRef.current.getBoundingClientRect();
      // Base center of portraitRef when x=0, y=0 (strip current transform by using offsetLeft/Top or computing relative)
      const sticky = runwayRef.current?.querySelector('.kef-ts-sticky');
      if (!sticky) return;
      const parent = portraitRef.current.offsetParent;
      if (!parent) return;
      const pRect = parent.getBoundingClientRect();
      const baseCenterX = pRect.left + portraitRef.current.offsetLeft + portraitRef.current.offsetWidth / 2;
      const baseCenterY = pRect.top + portraitRef.current.offsetTop + portraitRef.current.offsetHeight / 2;
      const anchorCenterX = a.left + a.width / 2;
      const anchorCenterY = a.top + a.height / 2;
      setDotOrigin({
        dx: Math.round(anchorCenterX - baseCenterX),
        dy: Math.round(anchorCenterY - baseCenterY)
      });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  // 1. Single yellow dot starts at exact full-stop position after "challenges", moves down to center & scales up
  const circleScale = useTransform(scrollYProgress, [0.02, 0.35], [0.04, 1]);
  const circleY = useTransform(scrollYProgress, [0.02, 0.35], [dotOrigin.dy, 0]);
  // 2. Portrait fades in from blurred + yellow-tinted to crisp clear
  const portraitOpacity = useTransform(scrollYProgress, [0.32, 0.56], [0, 1]);
  const portraitFilter = useTransform(scrollYProgress, [0.32, 0.62], ['blur(14px)', 'blur(0px)']);
  const yellowOverlayOpacity = useTransform(scrollYProgress, [0.32, 0.64], [1, 0]);
  const miniThumbOpacity = useTransform(scrollYProgress, [0.48, 0.64], [0, 1]);

  // 3. Single circle moves from full-stop -> center -> shifts left into 2-column position
  const portraitX = useTransform(scrollYProgress, [0.02, 0.35, 0.64, 0.84], [dotOrigin.dx, 210, 210, 0]);
  const copyOpacity = useTransform(scrollYProgress, [0.7, 0.88], [0, 1]);
  const copyY = useTransform(scrollYProgress, [0.7, 0.88], [24, 0]);
  const controlsOpacity = useTransform(scrollYProgress, [0.8, 0.94], [0, 1]);

  const prev = () => setIndex((i) => (i - 1 + TRANSFORMATIONAL_STORIES.length) % TRANSFORMATIONAL_STORIES.length);
  const next = () => setIndex((i) => (i + 1) % TRANSFORMATIONAL_STORIES.length);

  return (
    <section className="kef-ts-runway" ref={runwayRef} id="transformational-stories">
      {/* Desktop Sticky Scroll-Driven Stage */}
      <div className="kef-ts-sticky">
        <div className="container">
          <div className="kef-ts-header">
            <div>
              <div className="kef-eyebrow-line">
                <span /> TRANSFORMATIONAL STORIES
              </div>
              <h2 className="kef-section-heading" style={{ marginBottom: 0, maxWidth: 640 }}>
                True stories of epic courage conquering tough challenges
                <span
                  ref={anchorRef}
                  aria-hidden="true"
                  style={{ display: 'inline-block', width: 12, height: 12, marginLeft: 8, verticalAlign: 'baseline' }}
                />
              </h2>
            </div>

            <Link to="/stories" className="kef-ts-all-link">
              View All Stories
              <span className="kef-red-circle-btn">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>

          <div className="kef-ts-stage">
            {/* Expanding Yellow Dot -> Blurred-to-Clear Portrait -> Shifts Left */}
            <motion.div ref={portraitRef} className="kef-ts-portrait-wrap" style={{ x: portraitX, y: circleY, scale: circleScale }}>
              <div className="kef-ts-circle-mask">
                <motion.div
                  style={{ width: '100%', height: '100%', opacity: portraitOpacity, filter: portraitFilter }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.image}
                      alt={current.title}
                      className="kef-ts-portrait"
                      initial={{ opacity: 0.4 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.3 }}
                    />
                  </AnimatePresence>
                </motion.div>
                <motion.div className="kef-ts-yellow-fill" style={{ opacity: yellowOverlayOpacity }} aria-hidden="true" />
              </div>
              <motion.img
                src={current.thumb}
                alt=""
                aria-hidden="true"
                className="kef-ts-mini-thumb"
                style={{ opacity: miniThumbOpacity }}
              />
            </motion.div>

            {/* Story Text Appearing Slowly After Portrait Clears */}
            <motion.div className="kef-ts-copy" style={{ opacity: copyOpacity, y: copyY }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <h3>{current.title}</h3>
                  <p>{current.p1}</p>
                  <p>{current.p2}</p>
                  <div className="kef-ts-attrib">{current.attribution}</div>
                  <button
                    type="button"
                    className="kef-ts-plus-btn"
                    aria-label={`Read full story: ${current.title}`}
                    onClick={() =>
                      onReadStory?.({
                        title: current.title,
                        body: `${current.p1} ${current.p2}`,
                        image: current.image
                      })
                    }
                  >
                    <Plus size={20} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div className="kef-ts-controls" style={{ opacity: controlsOpacity }}>
            <button type="button" className="kef-ts-arrow" aria-label="Previous story" onClick={prev}>
              <ChevronLeft size={20} />
            </button>
            <div className="kef-ts-dots" role="tablist" aria-label="Story slides">
              {TRANSFORMATIONAL_STORIES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Story ${idx + 1}: ${s.title}`}
                  className={`kef-ts-dot ${idx === index ? 'active' : ''}`}
                  onClick={() => setIndex(idx)}
                />
              ))}
            </div>
            <button type="button" className="kef-ts-arrow" aria-label="Next story" onClick={next}>
              <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Clean Layout */}
      <div className="kef-ts-mobile">
        <div className="container">
          <div className="kef-ts-header">
            <div>
              <div className="kef-eyebrow-line">
                <span /> TRANSFORMATIONAL STORIES
              </div>
              <h2 className="kef-section-heading" style={{ marginBottom: 0 }}>
                True stories of epic courage conquering tough challenges
              </h2>
            </div>
            <Link to="/stories" className="kef-ts-all-link">
              View All Stories
              <span className="kef-red-circle-btn">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>

          <div className="kef-ts-stage">
            <div className="kef-ts-portrait-wrap">
              <img src={current.image} alt={current.title} className="kef-ts-portrait" />
              <img src={current.thumb} alt="" aria-hidden="true" className="kef-ts-mini-thumb" />
            </div>
            <div className="kef-ts-copy">
              <h3>{current.title}</h3>
              <p>{current.p1}</p>
              <p>{current.p2}</p>
              <div className="kef-ts-attrib">{current.attribution}</div>
              <button
                type="button"
                className="kef-ts-plus-btn"
                aria-label={`Read full story: ${current.title}`}
                onClick={() =>
                  onReadStory?.({
                    title: current.title,
                    body: `${current.p1} ${current.p2}`,
                    image: current.image
                  })
                }
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className="kef-ts-controls">
            <button type="button" className="kef-ts-arrow" aria-label="Previous story" onClick={prev}>
              <ChevronLeft size={20} />
            </button>
            <div className="kef-ts-dots">
              {TRANSFORMATIONAL_STORIES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Story ${idx + 1}`}
                  className={`kef-ts-dot ${idx === index ? 'active' : ''}`}
                  onClick={() => setIndex(idx)}
                />
              ))}
            </div>
            <button type="button" className="kef-ts-arrow" aria-label="Next story" onClick={next}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
