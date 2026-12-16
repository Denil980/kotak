import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  Users
} from 'lucide-react';
import { EASE_OUT, FadeIn, FadeUp } from '../components/MotionBlocks';

const CENTRES = [
  {
    name: 'Andheri',
    address:
      'Canossian Academy of Skills, Canossa Pre-Primary School, 3rd floor, Mahakali Caves Road, Subhash Nagar, Andheri East - 400093'
  },
  {
    name: 'Kalyan',
    address:
      '3rd floor, Zunzarao Building, Zunzarao Market, Near Anant Halwai Shop, Station Road, Kalyan West - 421301'
  },
  {
    name: 'Mahim',
    address:
      'Dev Kripa Mandal, Canossa Primary School, Pitamber Lane, St.Gabriel Road, Mahim, Mumbai - 400016 (Near Paradise Cinemaple School)'
  },
  {
    name: 'Chembur',
    address:
      'KEF Unnati Skilling Centre, Near Acharya College, Subhash Nagar, Chembur East, Mumbai - 400071'
  },
  {
    name: 'Dharavi',
    address:
      'Unnati Community Skill Hub, 90 Feet Road, Near Kala Killa, Dharavi, Mumbai - 400017'
  },
  {
    name: 'Thane',
    address:
      'KEF Career & Livelihood Centre, Gokhale Road, Near Gaondevi Mandir, Thane West - 400602'
  }
];

const BENEFITS = [
  {
    title: '100% Placement Assistance',
    desc: 'Dedicated employer connect, mock interviews, and job placement support across leading companies.',
    Icon: Briefcase
  },
  {
    title: 'Free of Cost',
    desc: 'Completely zero-fee training, study material, and mentoring for eligible youth aged 18–30.',
    Icon: HeartHandshake
  },
  {
    title: 'Course Completion Certificate',
    desc: 'Reflects specialised skills and knowledge gained',
    Icon: CreditCard
  },
  {
    title: 'Industry-Aligned Curriculum',
    desc: 'Hands-on domain training combined with spoken English, IT literacy, and workplace readiness.',
    Icon: GraduationCap
  },
  {
    title: 'Expert Mentoring & Field Visits',
    desc: 'Interactive workshops, guest lectures, and real workplace exposure to build confidence.',
    Icon: Users
  },
  {
    title: 'Soft Skills & Personality Growth',
    desc: 'Structured communication, grooming, and life-skills coaching for long-term career success.',
    Icon: Award
  }
];

const VEL_PROJECTS = {
  'BANKING, FINANCIAL SERVICES & INSURANCE': {
    title: 'Banking, Financial Services & Insurance',
    desc: 'In-depth training in banking operations, retail and corporate banking, insurance, mutual funds, customer service and selling skills for jobs in BFSI firms',
    image: '/assets/images/vel-bfsi-student.png',
    isCutout: true
  },
  SKILL2WIN: {
    title: 'Skill2Win',
    desc: 'Foundational employability program focused on spoken English, workplace digital literacy, professional etiquette, and interview readiness for first-time job seekers.',
    image: '/assets/images/vel-hl-class.png',
    isCutout: false
  },
  'CUSTOMER RELATIONS & SALES': {
    title: 'Customer Relations & Sales',
    desc: 'Equips youth with retail operations, consultative selling, CRM handling, and client communication skills for careers in modern retail and service sectors.',
    image: '/assets/images/vel-hl-student.png',
    isCutout: false
  },
  HOSPITALITY: {
    title: 'Hospitality',
    desc: 'Practical training in front-office operations, food & beverage service, housekeeping standards, and guest experience for hotels and QSR brands.',
    image: '/assets/images/vel-corp-partner.png',
    isCutout: false
  },
  'ADVANCE BEAUTY': {
    title: 'Advance Beauty',
    desc: 'Certified hands-on training in salon management, skincare, hair styling, and client consultation enabling formal employment or self-employment.',
    image: '/assets/images/vel-hl-class.png',
    isCutout: false
  }
};

const HIGHLIGHT_SLIDES = [
  [
    { type: 'graphic-podium' },
    { type: 'stat', highlight: 'Over 23,000', text: 'Youth Skilled' },
    { type: 'photo', image: '/assets/images/vel-hl-class.png', alt: 'Vocational classroom training' },
    { type: 'stat', highlight: '6 KEF Training Centres -', text: 'in Mumbai Metropolitan Region' },
    { type: 'stat', textTop: 'Tie-ups with', highlightBottom: 'Leading Companies' },
    { type: 'photo', image: '/assets/images/vel-hl-student.png', alt: 'Student training session' },
    { type: 'stat', highlight: 'Average Annual Salary', text: '~1.8 lakh', textAfter: 'and above', yellowValue: true },
    { type: 'graphic-triangles' }
  ],
  [
    { type: 'stat', highlight: '100% Free', text: 'Vocational Certification' },
    { type: 'photo', image: '/assets/images/vel-corp-partner.png', alt: 'Corporate placement handshake' },
    { type: 'stat', highlight: '18–30 Years', text: 'Youth Empowered Across MMR' },
    { type: 'graphic-podium' },
    { type: 'photo', image: '/assets/images/vel-hl-class.png', alt: 'Interactive soft skills workshop' },
    { type: 'stat', textTop: 'Dedicated', highlightBottom: '100% Placement Support' },
    { type: 'graphic-triangles' },
    { type: 'stat', highlight: '5 High-Growth', text: 'Industry Domains' }
  ]
];

const PARTNER_TESTIMONIALS = [
  {
    company: 'Muthoot Finance',
    logo: '/assets/images/vel-logo-muthoot.png',
    paragraphs: [
      'As the Regional HRBP of Muthoot Finance, I am pleased to share my experience working with Kotak Education Foundation (Unnati, Vocational Education & Livelihood). Our association with the Foundation has been incredibly valuable in supporting our recruitment efforts. Through their unwavering dedication and commitment, we have been able to successfully onboard several talented individuals from the Foundation for various roles within Muthoot Finance.',
      "The quality of candidates provided by Kotak Education Foundation has consistently met our expectations. The professionalism and support extended throughout the placement process have been commendable. They have a deep understanding of the financial sector's needs and ensure that candidates are not only skilled but also aligned with our values of integrity, dedication and customer service.",
      'This partnership has significantly contributed to the growth of our team, and we look forward to continuing this fruitful association in the years to come. We extend our gratitude to Kotak Education Foundation for their continued support in helping us build a stronger workforce at Muthoot Finance.'
    ],
    author: 'Shakshi Rajesh Pandey, Senior Executive, HR Department'
  },
  {
    company: 'IIFL Finance',
    logo: '/assets/images/vel-logo-iifl.png',
    paragraphs: [
      'Our collaboration with Kotak Education Foundation’s Unnati Vocational Education & Livelihood program has connected us with motivated, job-ready young professionals across customer relations and BFSI roles.',
      'Candidates arrive well-versed in domain fundamentals, digital literacy, and workplace communication, enabling smooth onboarding and strong performance across our branches.'
    ],
    author: 'Talent Acquisition Team, IIFL Finance'
  }
];

const PARTNER_LOGOS = [
  { name: 'Mirae Asset', src: '/assets/images/vel-logo-mirae.png' },
  { name: 'Quant', src: '/assets/images/vel-logo-quant.png' },
  { name: 'IIFL Finance', src: '/assets/images/vel-logo-iifl.png' },
  { name: 'SBI General Insurance', src: '/assets/images/vel-logo-sbi.png' }
];

export default function VocationalEducationPage() {
  const [conePhase, setConePhase] = useState(0);
  const [centreStart, setCentreStart] = useState(0);
  const [activeTab, setActiveTab] = useState('BANKING, FINANCIAL SERVICES & INSURANCE');
  const [highlightSlide, setHighlightSlide] = useState(0);
  const [highlightPaused, setHighlightPaused] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Auto-toggle Overview Green Cone <-> 8 Green Cones
  useEffect(() => {
    const timer = setInterval(() => {
      setConePhase((prev) => (prev + 1) % 2);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // Auto-scroll Highlights bento carousel
  useEffect(() => {
    if (highlightPaused) return;
    const timer = setInterval(() => {
      setHighlightSlide((prev) => (prev + 1) % HIGHLIGHT_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [highlightPaused]);

  const visibleCentres = [0, 1, 2].map((offset) => CENTRES[(centreStart + offset) % CENTRES.length]);
  const currentProject = VEL_PROJECTS[activeTab];
  const currentTestimonial = PARTNER_TESTIMONIALS[testimonialIdx];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="kef-se-hero">
        <div className="container">
          <FadeIn onLoad duration={0.65}>
            <div className="kef-se-hero-frame">
              <img
                src="/assets/images/vel-hero-bg.png"
                alt="Vocational Education & Livelihood — KEF Unnati"
                className="kef-se-hero-img"
                style={{ objectPosition: 'center center' }}
              />
              <div className="kef-se-hero-scrim" aria-hidden="true" />
              <div className="kef-se-hero-breadcrumb">
                <Link to="/">Home</Link> <span>/</span> <span>What we do</span> <span>/</span>{' '}
                <strong>Vocational Education &amp; Livelihood</strong>
              </div>
              <h1 className="kef-se-hero-title">
                Vocational
                <br />
                Education
                <br />
                &amp; Livelihood
              </h1>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION WITH ANIMATED CONE <-> 8 CONES */}
      <section className="kef-se-overview">
        <div className="container kef-se-overview-grid">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> OVERVIEW
            </div>
            <h2 className="kef-se-overview-title">
              Building a <span style={{ color: '#28B446' }}>21st-Century Workforce</span>
            </h2>
            <p className="kef-se-overview-p">
              KEF’s Vocational Education &amp; Livelihood Project trains and certifies unemployed youth aged 18-30 years
              in domains like BFSI (Banking, Financial Services and Insurance), Customer Relations &amp; Sales,
              Hospitality, Advance Beauty and Skill2Win.
            </p>
            <p className="kef-se-overview-p">
              Along with domain knowledge, every course equips aspirants with spoken English and personality development
              skills, computer literacy, life skills and work readiness. Completely free of charge, the training includes
              interactive sessions, practical projects, field visits, guest lectures and industry exposure. Mock job
              interviews and role plays help candidates crack job interviews with confidence.
            </p>
            <a href="#centre-locations" className="kef-vel-explore-link">
              <span>Explore KEF Unnati Vocational Training Centre</span>
              <span className="kef-exec-plus">
                <ArrowRight size={14} strokeWidth={2.5} />
              </span>
            </a>
          </FadeUp>

          <div className="kef-sch-rocket-wrap" aria-hidden="true">
            <AnimatePresence mode="wait">
              {conePhase === 0 ? (
                <motion.svg
                  key="single-cone"
                  width="260"
                  height="250"
                  viewBox="0 0 260 250"
                  fill="none"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  <path d="M108 18H152L244 232H16L108 18Z" fill="#2BB146" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="eight-cones"
                  width="260"
                  height="250"
                  viewBox="0 0 260 250"
                  fill="none"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                >
                  {/* Row 1: 1 large chevron cone */}
                  <path d="M114 14H146L176 112H154L130 38L106 112H84L114 14Z" fill="#2BB146" />
                  {/* Row 2: 3 chevron cones */}
                  {[44, 102, 160].map((x) => (
                    <path
                      key={`r2-${x}`}
                      d={`M${x + 18} 120H${x + 38}L${x + 56} 174H${x + 42}L${x + 28} 134L${x + 14} 174H${x}L${x + 18} 120Z`}
                      fill="#2BB146"
                    />
                  ))}
                  {/* Row 3: 4 chevron cones */}
                  {[16, 74, 132, 190].map((x) => (
                    <path
                      key={`r3-${x}`}
                      d={`M${x + 18} 182H${x + 38}L${x + 56} 236H${x + 42}L${x + 28} 196L${x + 14} 236H${x}L${x + 18} 182Z`}
                      fill="#2BB146"
                    />
                  ))}
                </motion.svg>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. CENTRE LOCATIONS */}
      <section className="kef-vel-centres" id="centre-locations">
        <div className="container">
          <div className="kef-vel-section-top">
            <FadeUp>
              <div className="kef-eyebrow-line">
                <span /> CENTRE LOCATIONS
              </div>
              <h2 className="kef-vel-heading">Vocational Training Centres Near You</h2>
            </FadeUp>

            <div className="kef-vel-circle-nav">
              <button
                type="button"
                className="kef-vel-circle-btn"
                onClick={() => setCentreStart((p) => (p - 1 + CENTRES.length) % CENTRES.length)}
                aria-label="Previous centres"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="kef-vel-circle-btn"
                onClick={() => setCentreStart((p) => (p + 1) % CENTRES.length)}
                aria-label="Next centres"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="kef-vel-centres-grid">
            {visibleCentres.map((centre) => (
              <motion.div
                key={centre.name}
                className="kef-vel-centre-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
              >
                <h3>{centre.name}</h3>
                <p>{centre.address}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS (Slow Auto-Scroll Marquee + Dark-Blue Hover Reveal) */}
      <section className="kef-vel-benefits" id="benefits">
        <div className="container">
          <div className="kef-vel-section-top">
            <FadeUp>
              <div className="kef-eyebrow-line">
                <span /> BENEFITS
              </div>
              <h2 className="kef-vel-heading">
                Boost Your Career Prospects with
                <br />
                Amazing Benefits from KEF
              </h2>
            </FadeUp>
          </div>
        </div>

        <div className="kef-vel-marquee-wrap">
          <div className="kef-vel-marquee-track kef-vel-marquee-slow">
            {[...BENEFITS, ...BENEFITS].map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div key={`${item.title}-${idx}`} className="kef-vel-benefit-card" tabIndex={0}>
                  <div className="kef-vel-benefit-icon">
                    <Icon size={24} />
                  </div>
                  <div className="kef-vel-benefit-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. VOCATIONAL EDUCATION & LIVELIHOOD PROJECT (5-Tab Stacked Deck) */}
      <section className="kef-se-modes" id="vel-projects">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> VOCATIONAL EDUCATION &amp; LIVELIHOOD PROJECT
            </div>
            <h2 className="kef-se-modes-heading">
              Develop Your Skills,
              <br />
              Build a Successful Career
            </h2>
          </FadeUp>

          <div className="kef-se-modes-tabs" role="tablist" aria-label="Vocational courses">
            {Object.keys(VEL_PROJECTS).map((tab) => (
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
            <div className="kef-se-deck-layer kef-se-deck-layer-3" aria-hidden="true" />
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
                  <a href="#corporate-partnership" className="kef-se-learn-btn">
                    <span>Learn More</span>
                    <span className="kef-exec-plus">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </a>
                </div>

                <div className={`kef-se-mode-art ${currentProject.isCutout ? 'is-cutout' : 'is-framed'}`}>
                  <img src={currentProject.image} alt={currentProject.title} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 6. HIGHLIGHTS (Auto-Scrolling Bento Grid) */}
      <section
        className="kef-vel-highlights"
        id="highlights"
        onMouseEnter={() => setHighlightPaused(true)}
        onMouseLeave={() => setHighlightPaused(false)}
      >
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> HIGHLIGHTS
            </div>
            <h2 className="kef-sch-aid-heading">Solid Foundation, Secure Career</h2>
          </FadeUp>

          <div className="kef-vel-hl-carousel">
            <button
              type="button"
              className="kef-vel-hl-arrow left"
              onClick={() => setHighlightSlide((p) => (p - 1 + HIGHLIGHT_SLIDES.length) % HIGHLIGHT_SLIDES.length)}
              aria-label="Previous highlights"
            >
              <ChevronLeft size={22} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={highlightSlide}
                className="kef-vel-hl-grid"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                {HIGHLIGHT_SLIDES[highlightSlide].map((tile, i) => {
                  if (tile.type === 'graphic-podium') {
                    return (
                      <div key={i} className="kef-vel-hl-tile is-graphic-gold" aria-hidden="true">
                        <svg viewBox="0 0 220 220" width="100%" height="100%">
                          <rect width="220" height="220" fill="#FAC10C" />
                          <path d="M0 165H38V130H82V90H138V130H182V165H220V220H0V165Z" fill="#F26522" />
                          <g transform="translate(110 56)">
                            <path d="M0 -24V24M-21 -12L21 12M21 -12L-21 12" stroke="#013464" strokeWidth="10" />
                          </g>
                        </svg>
                      </div>
                    );
                  }
                  if (tile.type === 'graphic-triangles') {
                    return (
                      <div key={i} className="kef-vel-hl-tile is-graphic-teal" aria-hidden="true">
                        <svg viewBox="0 0 220 220" width="100%" height="100%">
                          <rect width="220" height="220" fill="#41B6C4" />
                          {[24, 92, 160].map((y) =>
                            [0, 68, 136].map((x) => (
                              <polygon key={`${x}-${y}`} points={`${x},${y + 44} ${x + 34},${y} ${x + 68},${y + 44}`} fill="#022548" />
                            ))
                          )}
                        </svg>
                      </div>
                    );
                  }
                  if (tile.type === 'photo') {
                    return (
                      <div key={i} className="kef-vel-hl-tile is-photo">
                        <img src={tile.image} alt={tile.alt} loading="lazy" />
                      </div>
                    );
                  }
                  return (
                    <div key={i} className="kef-vel-hl-tile is-stat">
                      {tile.textTop && <div className="kef-vel-hl-sub">{tile.textTop}</div>}
                      {tile.highlight && <div className="kef-vel-hl-gold">{tile.highlight}</div>}
                      {tile.highlightBottom && <div className="kef-vel-hl-gold">{tile.highlightBottom}</div>}
                      {tile.text && (
                        <div className={tile.yellowValue ? 'kef-vel-hl-gold-inline' : 'kef-vel-hl-sub'}>
                          {tile.text}{' '}
                          {tile.textAfter && <span className="kef-vel-hl-sub">{tile.textAfter}</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              className="kef-vel-hl-arrow right"
              onClick={() => setHighlightSlide((p) => (p + 1) % HIGHLIGHT_SLIDES.length)}
              aria-label="Next highlights"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. CORPORATE PARTNERSHIP */}
      <section className="kef-vel-corp" id="corporate-partnership">
        <div className="container kef-vel-corp-grid">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> SKILLED YOUTH FOR PROFESSIONAL ROLES
            </div>
            <h2 className="kef-vel-heading">Corporate Partnership</h2>
            <p className="kef-se-overview-p">
              Become a Hiring Partner today! Grow your talent pipeline. Access a pool of skilled, qualified, diverse
              candidates from KEF Vocational Education and help your company flourish.
            </p>
            <Link to="/contact" className="kef-vel-explore-link">
              <span>Join Now</span>
              <span className="kef-exec-plus">
                <ArrowRight size={14} strokeWidth={2.5} />
              </span>
            </Link>
          </FadeUp>

          <FadeIn className="kef-vel-corp-media">
            <img src="/assets/images/vel-corp-partner.png" alt="Corporate Partnership handshake" loading="lazy" />
          </FadeIn>
        </div>
      </section>

      {/* 8. PARTNER TESTIMONIALS (Above Partner Logos) */}
      <section className="kef-vel-testimonials" id="partner-testimonials">
        <div className="container">
          <FadeUp>
            <h2 className="kef-vel-pt-heading">PARTNER TESTIMONIALS</h2>
          </FadeUp>

          <div className="kef-vel-pt-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.company}
                className="kef-vel-pt-inner"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
              >
                <div className="kef-vel-pt-logo-box">
                  <img src={currentTestimonial.logo} alt={currentTestimonial.company} />
                </div>

                <div className="kef-vel-pt-copy">
                  <h3>{currentTestimonial.company}</h3>
                  {currentTestimonial.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  <div className="kef-vel-pt-author">{currentTestimonial.author}</div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="kef-vel-pt-dots">
              {PARTNER_TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.company}
                  type="button"
                  aria-label={`Show ${t.company} testimonial`}
                  className={`kef-vel-pt-dot ${idx === testimonialIdx ? 'is-active' : ''}`}
                  onClick={() => setTestimonialIdx(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. PARTNER LOGOS AUTO-SCROLL MARQUEE (Just Above Footer) */}
      <section className="kef-vel-logos" aria-label="Hiring Partners">
        <div className="kef-vel-logos-track">
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
            <div key={`${logo.name}-${idx}`} className="kef-vel-logo-item">
              <img src={logo.src} alt={logo.name} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
