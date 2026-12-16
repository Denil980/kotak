import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import VisionMissionSection from '../components/VisionMissionSection';
import {
  EASE_OUT,
  FadeIn,
  FadeUp,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_ONCE,
  fadeUpVariants
} from '../components/MotionBlocks';

const VALUES_TABS = {
  'CORE VALUES': [
    {
      title: 'Integrity',
      desc: 'KEF vows to practise integrity by engaging in mindful and ethical actions that are for the highest good of all'
    },
    {
      title: 'Commitment',
      desc: 'KEF has a lifelong commitment to empowering children and youth through education while upholding their dignity and self-worth'
    },
    {
      title: 'Excellence',
      desc: 'KEF is dedicated to creating an atmosphere of excellence whereby all processes and practices are delivered with utmost diligence'
    }
  ],
  'KEY PRINCIPLES': [
    {
      title: 'Equity & Inclusion',
      desc: 'KEF works to ensure every child and youth, regardless of socioeconomic background, gains fair access to quality learning'
    },
    {
      title: 'Sustainability & Scale',
      desc: 'KEF partners with government systems and communities to build measurable, self-sustaining education ecosystems'
    },
    {
      title: 'Collaboration & Empathy',
      desc: 'KEF collaborates with educators, families, and stakeholders with deep empathy, transparency, and shared purpose'
    }
  ]
};

const EXECUTIVE_COMMITTEE = [
  {
    id: 'shivaji-dam',
    name: 'Mr. Shivaji Dam',
    role: 'Managing Trustee',
    image: '/assets/images/exec-shivaji-dam.png',
    align: 'text-left',
    p1: "The first employee of the Kotak Mahindra Group, Shivaji Dam played an important role in establishing it as one of India's leading financial institutions.",
    p2: 'Director of Kotak Mahindra Bank for nearly eight years, he was instrumental in setting up the life insurance business and establishing a partnership with Old Mutual Limited. He was the first Managing Director of Kotak Mahindra Old Mutual Life Insurance, now known as Kotak Life Insurance.',
    more: 'As Managing Trustee of Kotak Education Foundation, he guides long-term institutional governance, strategic partnerships, and sustainable social impact across India.'
  },
  {
    id: 'ganesh-raja',
    name: 'Dr. Ganesh Raja',
    role: 'Chief Executive Officer',
    image: '/assets/images/exec-ganesh-raja.png',
    align: 'text-right',
    p1: 'Ganesh Raja, Chief Executive Officer, Kotak Education Foundation, believes in fostering a growth mindset and driving social impact with empathy and purpose.',
    p2: 'Envisaging scalability of student learning outcomes and access to academic and economic opportunity for marginalised children and youth, Ganesh pursues Impact-At-Scale with multiple state governments.',
    more: 'Under his leadership, KEF strengthens public-private education partnerships, systemic teacher capacity building, and measurable learning transformation.'
  },
  {
    id: 'jayasree-ramesh',
    name: 'Ms. Jayasree Ramesh',
    role: 'COO - Education',
    image: '/assets/images/exec-jayasree-ramesh.png',
    align: 'text-left',
    p1: 'Jayasree Ramesh, COO - Education, leads for the future. Driven by a deep sense of purpose – to close the opportunity gap and help economically disadvantaged children gain access to quality education and reach their full potential – she joined Kotak Education Foundation seven years back.',
    p2: 'Digitising pedagogy and integrating technology into every facet of instruction, she is an avid technophile, Fulbright Scholar in International Leadership in Education and a Master of English Literature.',
    more: 'She champions innovative classroom pedagogy, foundational literacy, English readiness, and technology-enabled school leadership programs.'
  }
];

const PROJECT_HEADS = [
  {
    name: 'Amita Vyas',
    role: 'Capacity Building',
    image: '/assets/images/ph-amita-vyas.png',
    bio: 'Seasoned education leader driving systemic teacher and school leader capacity building programs, mentoring educators to elevate classroom instruction and student learning outcomes.'
  },
  {
    name: 'Ankita Yadav',
    role: 'Capacity Building',
    image: '/assets/images/ph-ankita-yadav.png',
    bio: 'Specialises in instructional coaching, curriculum design, and school transformation, partnering closely with principals and teachers to build sustainable learning cultures.'
  },
  {
    name: 'Arati Kaulgud',
    role: 'Scholarships, Vocational Education, Finance & Accounts',
    image: '/assets/images/ph-arati-kaulgud.png',
    bio: 'Leads cross-functional operations across Scholarships, Vocational Education, and Finance & Accounts, ensuring transparent governance, student support, and measurable program delivery.'
  },
  {
    name: 'Arijeeta Basu',
    role: 'Scholarship',
    image: '/assets/images/ph-arijeeta-basu.png',
    bio: 'Heads KEF scholarship initiatives, guiding meritorious students from underserved families through academic mentoring, career counselling, and higher education pathways.'
  },
  {
    name: 'Deepak Pathak',
    role: 'PedTech & AI',
    image: '/assets/images/ph-deepak-pathak.png',
    bio: 'Analytical thinker with expertise in data-driven decision-making and 10 years experience across private and development sectors. Keenly interested in system dynamics to address complex social challenges and advance sustainable change through education. Mechanical Engineer, Postgraduate in Education Technology (IIT Bombay).'
  },
  {
    name: 'Farhiz Panthaky',
    role: 'Capacity Building',
    image: '/assets/images/ph-farhiz-panthaky.png',
    bio: 'Experienced facilitator and program head focused on school leadership development, collaborative teacher training, and scaling best practices across partner schools.'
  },
  {
    name: 'Jyoti Poojari',
    role: 'Communicative English Future Readiness',
    image: '/assets/images/ph-jyoti-poojari.png',
    bio: 'Leads Communicative English and Future Readiness interventions, equipping students with confidence, fluency, and 21st-century communication skills.'
  },
  {
    name: 'Jyoti Singh',
    role: 'Centralised Content Team',
    image: '/assets/images/ph-jyoti-singh.png',
    bio: 'Heads the Centralised Content Team, developing structured, engaging bilingual learning resources and pedagogical frameworks tailored for diverse classrooms.'
  },
  {
    name: 'Rajeshwar Kumar',
    role: 'Vocational Education & Livelihood',
    image: '/assets/images/ph-rajeshwar-kumar.png',
    bio: 'Drives youth skilling, industry partnerships, and job-readiness initiatives across BFSI, hospitality, and retail domains to empower youth toward dignified careers.'
  }
];

const OVERVIEW_TIMELINE = [
  {
    id: 'school-education',
    title: 'School Education',
    p1: 'School Education projects span Foundational Literacy and Numeracy, Communicative English Future Readiness, Digital Learning, PedTech and AI, School Leadership and Self-Leadership. Building systemic capacity of Teachers and School Leaders across multiple geographies in collaboration with the government and key stakeholders, KSHAMATA scales student learning outcomes. Pathway projects like Model School and TRTI STEM equip teachers with leadership skills, cutting-edge pedagogies and best practices, fostering exemplary learning environments and academic excellence.',
    p2: 'Establishing a strong foundation, nurturing 21st-century skills, innovation, cognitive and creative thinking, these unique projects make students confident and future-ready.',
    image: '/assets/images/about-tl-1.png',
    marker: 'teal-sunburst'
  },
  {
    id: 'scholarship',
    title: 'Scholarship',
    p1: 'In the Mumbai Metropolitan Region, Kotak Junior Scholarship enables high achievers in SSC to pursue Class 11 and 12, and Kotak Graduate Scholarship helps meritorious HSC students pursue professional degrees. Kotak Kanya Scholarship helps meritorious female students pursue higher education after Class 12 at premier institutes across India. The pan-India Kotak Suraksha Scholarship supports students with disabilities like vision, speech, hearing or locomotor impairment, in their academic journey until graduation.',
    p2: 'Going beyond financial aid, our scholarships provide mentoring, academic guidance, career counselling and industry exposure, grooming students for academic and professional excellence.',
    image: '/assets/images/about-tl-2.png',
    marker: 'yellow-star'
  },
  {
    id: 'vocational-education',
    title: 'Vocational Education & Livelihood',
    p1: 'Vocational Education trains and certifies unemployed youth aged 18-30 in domains like BFSI (Banking, Financial Services and Insurance), Customer Relations & Sales, Hospitality, Beauty and Skill2Win. The courses offer domain know-how, spoken English, computer literacy, professional and life skills, work readiness and 100% placement assistance for formal employment opportunities.',
    p2: 'Through industry-relevant skill development and job readiness, the Vocational Education & Livelihood project mobilises youth towards secure careers and socioeconomic progress.',
    image: '/assets/images/about-tl-3.png',
    marker: 'green-steps'
  }
];

function TimelineMarker({ type, active }) {
  if (type === 'teal-sunburst') {
    return (
      <span className={`kef-tl-marker ${active ? 'is-active' : ''}`} aria-hidden="true">
        <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
          <path d="M14 2V18M4 6L12 16M24 6L16 16M2 16H26" stroke={active ? '#44B4C0' : '#CBD5E1'} strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  if (type === 'yellow-star') {
    return (
      <span className={`kef-tl-marker ${active ? 'is-active' : ''}`} aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2V22M2 12H22M4.9 4.9L19.1 19.1M19.1 4.9L4.9 19.1" stroke={active ? '#F7B918' : '#CBD5E1'} strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className={`kef-tl-marker ${active ? 'is-active' : ''}`} aria-hidden="true">
      <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
        <path d="M2 18H10V11H18V4H24" stroke={active ? '#32B44A' : '#CBD5E1'} strokeWidth="4.5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

export default function AboutPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeValueTab, setActiveValueTab] = useState('CORE VALUES');
  const [expandedExec, setExpandedExec] = useState({});
  const blockRefs = useRef([]);

  const toggleExec = (id) => {
    setExpandedExec((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx);
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: 0.1 }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 1. ABOUT US PHOTO COLLAGE HERO */}
      <section className="kef-about-hero">
        <div className="container">
          <FadeIn onLoad duration={0.65}>
            <div className="kef-about-hero-frame">
              <img
                src="/assets/images/about-hero.jpg"
                alt="About Us — Kotak Education Foundation classrooms and students"
                className="kef-about-hero-img"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. OVERVIEW + SCROLL-DRIVEN TIMELINE REVEAL */}
      <section className="kef-about-overview">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> OVERVIEW
            </div>
            <h1 className="kef-about-overview-title">
              In 2007, Kotak Education Foundation embarked on a mission to empower economically disadvantaged children and
              youth through a holistic trinity of{' '}
              <span style={{ color: '#44B4C0' }}>school education,</span>{' '}
              <span style={{ color: '#F7B918' }}>scholarships</span>{' '}
              <span style={{ color: '#32B44A' }}>and vocational education.</span>
            </h1>
          </FadeUp>

          <div className="kef-about-tl-grid">
            {/* Left Column: Vertical Timeline + 3 Feature Blocks */}
            <div className="kef-about-tl-list">
              {OVERVIEW_TIMELINE.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <article
                    key={item.id}
                    ref={(el) => (blockRefs.current[idx] = el)}
                    data-idx={idx}
                    className={`kef-about-tl-item ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                  >
                    <div className="kef-tl-rail">
                      <TimelineMarker type={item.marker} active={isActive} />
                      <span className="kef-tl-line" aria-hidden="true" />
                    </div>
                    <div className="kef-tl-body">
                      <h2>{item.title}</h2>
                      <p>{item.p1}</p>
                      <p className="kef-tl-bold">{item.p2}</p>
                      <img src={item.image} alt={item.title} className="kef-tl-mobile-photo" loading="lazy" />
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Column: Sticky Photo Switching on Scroll */}
            <div className="kef-about-tl-sticky-col">
              <div className="kef-about-tl-sticky-box">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={OVERVIEW_TIMELINE[activeIdx].id}
                    src={OVERVIEW_TIMELINE[activeIdx].image}
                    alt={OVERVIEW_TIMELINE[activeIdx].title}
                    className="kef-about-tl-photo"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.38, ease: EASE_OUT }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISION -> MISSION HORIZONTAL SCROLL REVEAL */}
      <VisionMissionSection />

      {/* 4. VALUES */}
      <section className="kef-values-section" id="values">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> VALUES
            </div>
            <h2 className="kef-values-heading">
              The fundamental beliefs
              <br />
              that inspire and motivate us
            </h2>
          </FadeUp>

          <div className="kef-values-tabs" role="tablist" aria-label="Values categories">
            {Object.keys(VALUES_TABS).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeValueTab === tab}
                className={`kef-values-tab ${activeValueTab === tab ? 'is-active' : ''}`}
                onClick={() => setActiveValueTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeValueTab}
              className="kef-values-grid"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              {VALUES_TABS[activeValueTab].map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="kef-value-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. EXECUTIVE COMMITTEE */}
      <section className="kef-exec-section" id="executive-committee">
        <div className="container">
          <FadeUp className="kef-exec-header">
            <div className="kef-eyebrow-line">
              <span /> EXECUTIVE COMMITTEE
            </div>
            <h2 className="kef-exec-heading">
              Visionaries driving systemic change
              <br />
              through the education ecosystem
            </h2>
          </FadeUp>
        </div>

        <div className="kef-exec-list">
            {EXECUTIVE_COMMITTEE.map((member) => {
              const isExpanded = Boolean(expandedExec[member.id]);
              return (
                <motion.article
                  key={member.id}
                  className={`kef-exec-row ${member.align === 'text-right' ? 'is-reversed' : ''}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.55, ease: EASE_OUT }}
                >
                  <div className="kef-exec-bio">
                    <h3>{member.name}</h3>
                    <div className="kef-exec-role">{member.role}</div>
                    <p>{member.p1}</p>
                    <p>{member.p2}</p>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ overflow: 'hidden' }}
                        >
                          {member.more}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    <button
                      type="button"
                      className="kef-exec-readmore"
                      onClick={() => toggleExec(member.id)}
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
                      <span className="kef-exec-plus">
                        {isExpanded ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                      </span>
                    </button>
                  </div>

                  <div className="kef-exec-portrait-wrap">
                    <img src={member.image} alt={member.name} loading="lazy" />
                  </div>
                </motion.article>
              );
            })}
        </div>
      </section>

      {/* 6. PROJECT HEADS (9 Cards with Yellow Hover Bio Overlay) */}
      <section className="kef-ph-section" id="project-heads">
        <div className="container">
          <FadeUp>
            <div className="kef-eyebrow-line">
              <span /> PROJECT HEADS
            </div>
            <h2 className="kef-ph-heading">
              Experienced professionals and the driving
              <br />
              force behind successful outcomes
            </h2>
          </FadeUp>

          <StaggerContainer className="kef-ph-grid" staggerDelay={0.07}>
            {PROJECT_HEADS.map((person) => (
              <StaggerItem key={person.name} variants={fadeUpVariants(22, 0.5)}>
                <div className="kef-ph-card" tabIndex={0}>
                  <div className="kef-ph-media">
                    <div className="kef-ph-bg" aria-hidden="true" />
                    <img src={person.image} alt={person.name} loading="lazy" />
                    <div className="kef-ph-hover-overlay">
                      <p>{person.bio}</p>
                    </div>
                  </div>
                  <div className="kef-ph-meta">
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section section-navy">
        <FadeUp className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Explore Our Educational Programs</h2>
          <p className="section-desc" style={{ margin: '0 auto 26px' }}>
            Discover how we partner with schools, educators, and communities across India.
          </p>
          <Link to="/our-work" className="btn btn-yellow">
            Explore Our Work <ArrowRight size={17} />
          </Link>
        </FadeUp>
      </section>
    </>
  );
}
