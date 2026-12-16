import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { EASE_OUT, FadeIn, FadeUp } from '../components/MotionBlocks';

const COE_PROJECTS = [
  {
    id: 'fln',
    title: 'Foundational Literacy And Numeracy',
    desc: 'NEP 2020 and NIPUN Bharat (National Initiative for Proficiency in Reading with Understanding and Numeracy) aim to equip primary schoolchildren with Foundational Literacy and Numeracy (FLN) – basic reading, writing and arithmetic skills.',
    more: 'Through structured classroom toolkits, teacher mentoring, and continuous formative assessments, KEF strengthens early-grade reading comprehension and number sense across partner primary schools.',
    image: '/assets/images/se-coe-fln.png'
  },
  {
    id: 'cefr',
    title: 'Communicative English Future Readiness',
    desc: 'Aligned with NEP 2020, our tech-enabled Communicative English Future Readiness (CE-FR) Project equips middle school students (Grades 5 to 8) with fluency in English, digital literacy and financial literacy, making them agile, confident and future-ready.',
    more: 'Interactive audio-visual lessons, spoken English practice labs, and real-world communication exercises empower students to express ideas clearly and confidently.',
    image: '/assets/images/se-coe-cefr.png'
  },
  {
    id: 'dls',
    title: 'Digital Learning Solutions',
    desc: 'Our Digital Learning Solutions (DLS) Project strengthens the integration of technology in education, enabling higher student engagement, promoting digital equity and improving learning outcomes.',
    more: 'By deploying tablet-based learning pods, curated bilingual digital content, and teacher tech-readiness coaching, DLS bridges the urban-rural digital divide.',
    image: '/assets/images/se-coe-dls.png'
  },
  {
    id: 'sld',
    title: 'School Leadership Development',
    desc: 'Our School Leadership Development Project is designed to strengthen the leadership and managerial skills of teachers and school leaders to help them shape a culture of academic excellence.',
    more: 'Principals and senior educators participate in peer-learning circles, action-planning workshops, and on-site coaching to drive sustainable whole-school transformation.',
    image: '/assets/images/se-coe-sld.png'
  }
];

const MODES_DATA = {
  'DIRECT TO LEARNER': {
    title: 'Direct to Learner',
    desc: 'Shaping learning outcomes in schools across Mumbai are our distinctly differentiated projects: Foundational Literacy and Numeracy, School Leadership Development and Communicative English Future Readiness.',
    image: '/assets/images/se-mode-direct.png',
    isCutout: true
  },
  'CAPACITY BUILDING': {
    title: 'Capacity Building',
    desc: 'Building systemic capacity of teachers, school leaders, and government stakeholders across multiple geographies through KSHAMATA, empowering educators to nurture academic excellence at scale.',
    image: '/assets/images/se-coe-sld.png',
    isCutout: false
  },
  'PATHWAY PROJECTS': {
    title: 'Pathway Projects',
    desc: 'Pioneering scalable classroom innovation through Model School and TRTI STEM pathway initiatives that equip schools with cutting-edge pedagogies, digital tools, and 21st-century learning environments.',
    image: '/assets/images/se-coe-dls.png',
    isCutout: false
  }
};

export default function SchoolEducationPage() {
  const [activeCoeIdx, setActiveCoeIdx] = useState(0);
  const [expandedCoe, setExpandedCoe] = useState({});
  const [activeMode, setActiveMode] = useState('DIRECT TO LEARNER');
  const coeRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx);
            if (!Number.isNaN(idx)) setActiveCoeIdx(idx);
          }
        });
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: 0.1 }
    );

    coeRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleCoe = (id) => {
    setExpandedCoe((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentMode = MODES_DATA[activeMode];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="kef-se-hero">
        <div className="container">
          <FadeIn onLoad duration={0.65}>
            <div className="kef-se-hero-frame">
              <img
                src="/assets/images/se-coe-dls.png"
                alt="School Education — Students learning with digital tablets"
                className="kef-se-hero-img"
              />
              <div className="kef-se-hero-scrim" aria-hidden="true" />
              <div className="kef-se-hero-breadcrumb">
                <Link to="/">Home</Link> <span>/</span> <span>What we do</span> <span>/</span>{' '}
                <strong>School Education</strong>
              </div>
              <h1 className="kef-se-hero-title">School Education</h1>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="kef-se-overview">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> OVERVIEW
            </div>
            <h2 className="kef-se-overview-title">Capacity Building At Scale</h2>
            <p className="kef-se-overview-p">
              Kotak Education Foundation runs a spectrum of educational projects designed to develop the capacity of
              school leaders, teachers and major stakeholders as key drivers of change, so they can nurture academic
              excellence and enhance student learning outcomes.
            </p>
            <p className="kef-se-overview-p">
              Spanning multiple geographies and modes of operation, these unique, customised projects are run in
              collaboration with the government and key stakeholders.
            </p>
            <p className="kef-se-overview-p">
              Armed with vast experience and expertise, the Foundation aims to drive systemic reform, scale its breadth
              and depth of reach and work towards state education transformation to create long-term Impact at Scale.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 3. CENTRES OF EXCELLENCE (Scroll-Driven Sticky Timeline) */}
      <section className="kef-se-coe" id="centres-of-excellence">
        <div className="container">
          <FadeUp className="kef-se-coe-header">
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> EDUCATION PROJECTS
            </div>
            <h2>Centres of Excellence</h2>
            <p>
              Each Centre of Excellence blends leadership, best practices, domain expertise and knowledge sharing, skill
              training and training of trainers, research and support, maintaining the highest standards of excellence.
            </p>
          </FadeUp>

          <div className="kef-se-coe-grid">
            {/* Left Sticky Photo */}
            <div className="kef-se-coe-sticky-col">
              <div className="kef-se-coe-sticky-box">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={COE_PROJECTS[activeCoeIdx].id}
                    src={COE_PROJECTS[activeCoeIdx].image}
                    alt={COE_PROJECTS[activeCoeIdx].title}
                    className="kef-se-coe-photo"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.36, ease: EASE_OUT }}
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Right Scrollable Projects */}
            <div className="kef-se-coe-list">
              {COE_PROJECTS.map((item, idx) => {
                const isActive = idx === activeCoeIdx;
                const isExpanded = Boolean(expandedCoe[item.id]);
                return (
                  <article
                    key={item.id}
                    ref={(el) => {
                      coeRefs.current[idx] = el;
                    }}
                    data-idx={idx}
                    className={`kef-se-coe-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCoeIdx(idx)}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ overflow: 'hidden' }}
                        >
                          {item.more}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    <button
                      type="button"
                      className="kef-se-readmore"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCoe(item.id);
                      }}
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
                      <span className="kef-exec-plus">
                        {isExpanded ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. MODES OF OPERATION (Interactive Stacked Card Deck) */}
      <section className="kef-se-modes" id="modes-of-operation">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> MODES OF OPERATION
            </div>
            <h2 className="kef-se-modes-heading">
              Delivering cutting-edge educational
              <br />
              techniques, best practices, expert guidance
            </h2>
          </FadeUp>

          <div className="kef-se-modes-tabs" role="tablist" aria-label="Modes of operation">
            {Object.keys(MODES_DATA).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeMode === tab}
                className={`kef-values-tab ${activeMode === tab ? 'is-active' : ''}`}
                onClick={() => setActiveMode(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="kef-se-deck-wrap">
            <div className="kef-se-deck-layer kef-se-deck-layer-2" aria-hidden="true" />
            <div className="kef-se-deck-layer kef-se-deck-layer-1" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode}
                className="kef-se-mode-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
              >
                <div className="kef-se-mode-copy">
                  <h3>{currentMode.title}</h3>
                  <p>{currentMode.desc}</p>
                  <a href="#centres-of-excellence" className="kef-se-learn-btn">
                    <span>Learn More</span>
                    <span className="kef-exec-plus">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </a>
                </div>

                <div className={`kef-se-mode-art ${currentMode.isCutout ? 'is-cutout' : 'is-framed'}`}>
                  <img src={currentMode.image} alt={currentMode.title} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. SKILL BUILDING (KEF Skill Hub) */}
      <section className="kef-se-skill" id="skill-building">
        <div className="container kef-se-skill-grid">
          <FadeIn className="kef-se-skill-media">
            <img src="/assets/images/se-skill-hub.png" alt="KEF Skill Hub — KATALYST trainer workshop" />
          </FadeIn>

          <FadeUp className="kef-se-skill-copy">
            <div className="kef-eyebrow-line">
              <span /> SKILL BUILDING
            </div>
            <h2>KEF Skill Hub</h2>
            <p>
              Uniquely positioned to empower trainers through a structured and participative learning experience, the
              KEF Skill Hub stimulates the spirit of enquiry, sparks innovation and builds knowledge societies. Unleash
              your training potential with KATALYST (Knowledge Advancement for Training And Learning Yielding Skilful
              Trainers), a program that incorporates expert-led instruction in specific domains and builds proficiency
              via teachback sessions.
            </p>
            <p>Elevate your game with personalised guidance from the KEF Skill Hub.</p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
