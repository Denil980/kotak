import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { EASE_OUT, FadeIn, FadeUp, StaggerContainer, StaggerItem, fadeUpVariants } from '../components/MotionBlocks';

const SCHOLARSHIP_PROJECTS = {
  'KOTAK JUNIOR': {
    title: 'Kotak Junior Scholarship',
    desc: 'Kotak Junior Scholarship, effective in the Mumbai Metropolitan Region, enables students with excellent SSC scores, to complete Class 11 and 12.',
    slug: '/scholarships/kotak-junior-scholarship',
    image: '/assets/images/sch-junior-girl.png',
    isCutout: true
  },
  'KOTAK GRADUATE': {
    title: 'Kotak Graduate Scholarship',
    desc: 'Kotak Graduate Scholarship supports meritorious HSC students from the Mumbai Metropolitan Region in pursuing professional undergraduate degrees.',
    slug: '/scholarships/kotak-graduate-scholarship',
    image: '/assets/images/about-tl-2.png',
    isCutout: false
  },
  'KOTAK KANYA': {
    title: 'Kotak Kanya Scholarship',
    desc: 'An aspirational pan-India scholarship helping meritorious girl students pursue higher education in premier institutions after Class 12.',
    slug: '/scholarships/kotak-kanya-scholarship',
    image: '/assets/images/sch-aid-6.png',
    isCutout: false
  },
  'KOTAK SHIKSHA NIDHI': {
    title: 'Kotak Shiksha Nidhi',
    desc: 'Provides timely financial assistance to students who faced bereavement or severe family hardship, ensuring uninterrupted schooling and college education.',
    slug: '/scholarships',
    image: '/assets/images/sch-aid-3.png',
    isCutout: false
  },
  'KOTAK SURAKSHA SCHOLARSHIP': {
    title: 'Kotak Suraksha Scholarship',
    desc: 'A pan-India scholarship empowering students with vision, speech, hearing, or locomotor disabilities through financial aid and academic mentoring until graduation.',
    slug: '/scholarships',
    image: '/assets/images/sch-aid-5.png',
    isCutout: false
  }
};

const BEYOND_AID_CARDS = [
  {
    title: 'One-on-One Mentoring',
    desc: 'Personalised academic guidance and career counselling from dedicated mentors.',
    image: '/assets/images/sch-aid-1.png'
  },
  {
    title: 'Industry Exposure Visits',
    desc: 'Real-world workplace visits connecting scholars with professionals and careers.',
    image: '/assets/images/sch-aid-2.png'
  },
  {
    title: 'Life Skills & Workshops',
    desc: 'Interactive sessions building communication, leadership, and 21st-century readiness.',
    image: '/assets/images/sch-aid-3.png'
  },
  {
    title: 'Sensitising Home Visits',
    desc: 'Building strong family partnerships to support each scholar’s educational journey.',
    image: '/assets/images/sch-aid-4.png'
  },
  {
    title: 'Peer Learning Circles',
    desc: 'Collaborative group study and problem-solving sessions led by educators.',
    image: '/assets/images/sch-aid-5.png'
  },
  {
    title: 'Academic Excellence Support',
    desc: 'Continuous tracking and encouragement helping scholars thrive at premier institutes.',
    image: '/assets/images/sch-aid-6.png'
  }
];

const STORIES = [
  {
    title: 'Pallavi Conquers Her Fears',
    quote:
      "Pallavi Sutar was sincere and hardworking. She scored an admirable 86.8% in SSC, making her family proud. Becoming a Scholar under Kotak Education Foundation's Kotak Junior Scholarship, she took admission to 11th Grade in a well-known college.",
    meta: 'Kotak Junior Scholarship | Pallavi Sutar',
    more: 'With consistent mentoring, spoken English workshops, and financial support for books and tuition, Pallavi overcame self-doubt and now mentors younger students in her community.',
    image: '/assets/images/sch-story-pallavi.png'
  },
  {
    title: 'Aarav Steps Into Engineering',
    quote:
      'Supported through the Kotak Graduate Scholarship, Aarav transitioned from a modest Mumbai household to pursuing his bachelor’s degree in engineering with confidence and clarity.',
    meta: 'Kotak Graduate Scholarship | Aarav Kulkarni',
    more: 'Through industry exposure visits and mock interviews, Aarav secured a summer internship and is on track to become the first engineer in his family.',
    image: '/assets/images/about-tl-2.png'
  },
  {
    title: 'Neha Leads With Purpose',
    quote:
      'A Kotak Kanya Scholar from Maharashtra, Neha balanced family responsibilities with top academic scores to earn admission to a premier national institute.',
    meta: 'Kotak Kanya Scholarship | Neha Sharma',
    more: 'KEF’s holistic 21st-century skill workshops helped her build public speaking confidence and lead campus technical clubs.',
    image: '/assets/images/sch-aid-6.png'
  }
];

export default function ScholarshipPage() {
  const [rocketPhase, setRocketPhase] = useState(0);
  const [activeTab, setActiveTab] = useState('KOTAK JUNIOR');
  const [storyIdx, setStoryIdx] = useState(0);
  const [storyExpanded, setStoryExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRocketPhase((prev) => (prev + 1) % 2);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const currentProject = SCHOLARSHIP_PROJECTS[activeTab];
  const currentStory = STORIES[storyIdx];

  const handleStoryNav = (nextIdx) => {
    setStoryExpanded(false);
    setStoryIdx((nextIdx + STORIES.length) % STORIES.length);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="kef-se-hero">
        <div className="container">
          <FadeIn onLoad duration={0.65}>
            <div className="kef-se-hero-frame">
              <img
                src="/assets/images/sch-hero.png"
                alt="Scholarship — Kotak Education Foundation scholars"
                className="kef-se-hero-img"
                style={{ objectPosition: 'center center' }}
              />
              <div className="kef-se-hero-scrim" aria-hidden="true" />
              <div className="kef-se-hero-breadcrumb">
                <Link to="/">Home</Link> <span>/</span> <span>What we do</span> <span>/</span>{' '}
                <strong>Scholarship</strong>
              </div>
              <h1 className="kef-se-hero-title">Scholarship</h1>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION WITH ANIMATED ROCKET <-> SEMICIRCLES */}
      <section className="kef-se-overview">
        <div className="container kef-se-overview-grid">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> OVERVIEW
            </div>
            <h2 className="kef-se-overview-title">
              Springboard for Academic
              <br />
              Success and Economic
              <br />
              Empowerment
            </h2>
            <p className="kef-se-overview-p">
              Our prestigious scholarships support deserving students in their academic journey.
            </p>
            <p className="kef-se-overview-p">
              Kotak Junior Scholarship, a leading scholarship in the Mumbai Metropolitan Region (MMR) enables meritorious
              SSC students to continue their education through 11th and 12th Grades. Kotak Graduate Scholarship
              facilitates pursuit of professional degrees for students with exceptional HSC scores in MMR. Kotak Kanya,
              an aspirational pan-India scholarship, helps high-performing undergraduate girl students pursue higher
              education at premier institutions across the country. These and other groundbreaking scholarships provide
              timely aid and play a crucial role in making higher education accessible to students who are talented but
              financially constrained.
            </p>
            <p className="kef-se-overview-p">
              Our cherished scholarships provide valuable career guidance, academic support, mentoring and industry
              exposure in addition to financial aid for tuition fees and educational expenses. They are designed to
              equip students with critical thinking abilities for all-round development and to groom them for academic
              and professional excellence.
            </p>
          </FadeUp>

          <div className="kef-sch-rocket-wrap" aria-hidden="true">
            <AnimatePresence mode="wait">
              {rocketPhase === 0 ? (
                <motion.svg
                  key="rocket"
                  width="250"
                  height="280"
                  viewBox="0 0 250 280"
                  fill="none"
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.94 }}
                  transition={{ duration: 0.55, ease: EASE_OUT }}
                >
                  {/* Orange Side Fins */}
                  <path d="M72 146C44 152 34 198 68 214V146Z" fill="#F26522" />
                  <path d="M178 146C206 152 216 198 182 214V146Z" fill="#F26522" />
                  {/* Orange Flame */}
                  <path d="M104 238L92 272L116 254L125 276L134 254L158 272L146 238H104Z" fill="#F26522" />
                  {/* Yellow Rocket Body */}
                  <path
                    d="M125 14C86 58 72 114 72 174C72 204 82 224 94 238H156C168 224 178 204 178 174C178 114 164 58 125 14Z"
                    fill="#F5B81D"
                  />
                  {/* Porthole Window */}
                  <circle cx="125" cy="116" r="26" fill="#FFFFFF" />
                  <circle cx="125" cy="116" r="18" fill="#013464" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="arches"
                  width="250"
                  height="280"
                  viewBox="0 0 250 280"
                  fill="none"
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.94 }}
                  transition={{ duration: 0.55, ease: EASE_OUT }}
                >
                  <path d="M52 104C52 63.6832 84.6832 31 125 31C165.317 31 198 63.6832 198 104H52Z" fill="#F5B81D" />
                  <path d="M52 176C52 135.683 84.6832 103 125 103C165.317 103 198 135.683 198 176H52Z" fill="#F5B81D" />
                  <path d="M52 248C52 207.683 84.6832 175 125 175C165.317 175 198 207.683 198 248H52Z" fill="#F5B81D" />
                </motion.svg>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. THE SCHOLARSHIP PROJECT (5-Tab Stacked Card Deck) */}
      <section className="kef-se-modes" id="scholarship-projects">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> THE SCHOLARSHIP PROJECT
            </div>
            <h2 className="kef-se-modes-heading">
              Your Stepping Stone to A
              <br />
              Successful Career
            </h2>
          </FadeUp>

          <div className="kef-se-modes-tabs" role="tablist" aria-label="Scholarship projects">
            {Object.keys(SCHOLARSHIP_PROJECTS).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`kef-values-tab ${activeTab === tab ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab)}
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
                key={activeTab}
                className="kef-se-mode-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
              >
                <div className="kef-se-mode-copy">
                  <h3>{currentProject.title}</h3>
                  <p>{currentProject.desc}</p>
                  <Link to={currentProject.slug} className="kef-se-learn-btn">
                    <span>Learn More</span>
                    <span className="kef-exec-plus">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </Link>
                </div>

                <div className={`kef-se-mode-art ${currentProject.isCutout ? 'is-cutout' : 'is-framed'}`}>
                  <img src={currentProject.image} alt={currentProject.title} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. BEYOND FINANCIAL AID (6 Cards with Dark-Navy Hover Reveal) */}
      <section className="kef-sch-aid-section" id="beyond-financial-aid">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> BEYOND FINANCIAL AID
            </div>
            <h2 className="kef-sch-aid-heading">
              Equipping Students with Skills to Thrive in
              <br />
              the 21st Century
            </h2>
          </FadeUp>

          <StaggerContainer className="kef-sch-aid-grid" staggerDelay={0.08}>
            {BEYOND_AID_CARDS.map((card) => (
              <StaggerItem key={card.title} variants={fadeUpVariants(22, 0.5)}>
                <div className="kef-sch-aid-card" tabIndex={0}>
                  <img src={card.image} alt={card.title} loading="lazy" />
                  <div className="kef-sch-aid-overlay">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. TRANSFORMATIONAL STORIES CAROUSEL */}
      <section className="kef-sch-stories-section" id="transformational-stories">
        <div className="container">
          <div className="kef-sch-stories-top">
            <FadeUp>
              <div className="kef-eyebrow-line">
                <span /> TRANSFORMATIONAL STORIES
              </div>
              <h2 className="kef-sch-stories-heading">
                Captivating Stories of the Resolute
                <br />
                Human Spirit Overcoming Adversity
              </h2>
            </FadeUp>

            <Link to="/stories" className="kef-sch-view-all">
              <span>View All Stories</span>
              <span className="kef-exec-plus">
                <ArrowRight size={14} strokeWidth={2.5} />
              </span>
            </Link>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStory.title}
              className="kef-sch-story-row"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <div className="kef-sch-story-portrait">
                <img src={currentStory.image} alt={currentStory.title} />
                <span className="kef-sch-story-dot" aria-hidden="true" />
              </div>

              <div className="kef-sch-story-copy">
                <h3>{currentStory.title}</h3>
                <p>{currentStory.quote}</p>
                <div className="kef-sch-story-meta">{currentStory.meta}</div>
                <AnimatePresence>
                  {storyExpanded && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: 'hidden', marginTop: 10 }}
                    >
                      {currentStory.more}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button
                  type="button"
                  className="kef-exec-plus"
                  style={{ border: 'none', cursor: 'pointer', marginTop: 14, width: 28, height: 28 }}
                  onClick={() => setStoryExpanded((p) => !p)}
                  aria-label={storyExpanded ? 'Collapse story' : 'Expand story'}
                >
                  {storyExpanded ? <Minus size={15} strokeWidth={2.5} /> : <Plus size={15} strokeWidth={2.5} />}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="kef-sch-carousel-controls">
            <button
              type="button"
              className="kef-sch-arrow-btn"
              onClick={() => handleStoryNav(storyIdx - 1)}
              aria-label="Previous story"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="kef-sch-dots" role="tablist" aria-label="Story slides">
              {STORIES.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === storyIdx}
                  aria-label={`Show story ${idx + 1}`}
                  className={`kef-sch-dot ${idx === storyIdx ? 'is-active' : ''}`}
                  onClick={() => handleStoryNav(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="kef-sch-arrow-btn"
              onClick={() => handleStoryNav(storyIdx + 1)}
              aria-label="Next story"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
