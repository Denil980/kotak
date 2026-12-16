import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Share2, X } from 'lucide-react';
import { EASE_OUT, FadeUp } from '../components/MotionBlocks';

const LEADERSHIP_BLOGS = [
  {
    id: 'logistics-of-equity',
    title: 'The Logistics of Equity: Designing Education Programs That Actually Reach the Last Mile',
    image: '/assets/images/blog-lead-1.png',
    author: 'Kavita Sanghvi, Director - Education',
    date: '18 January 2026',
    summary:
      'Designing education programs for underserved communities requires balancing pedagogical rigour with operational empathy so every child at the last mile receives consistent support.'
  },
  {
    id: 'measuring-what-matters',
    title: 'Measuring What Matters: From Enrolment to Learning Signals',
    image: '/assets/images/blog-lead-2.png',
    author: 'Arati Kaulgud, Project Director - Scholarships',
    date: '11 January 2026',
    summary:
      'True educational transformation is measured not merely by school enrolment numbers, but by sustained foundational literacy, numeracy, and student confidence.'
  },
  {
    id: 'invisible-costs-of-college',
    title: 'The Invisible Costs of College, and Why Scholarships Must Go Beyond Fees',
    image: '/assets/images/blog-lead-3.png',
    author: 'Gagandeep Kaur, Project Director - KEF',
    date: '04 January 2026',
    summary:
      'For first-generation college scholars, commuting, learning devices, mentoring, and career exposure matter just as much as tuition assistance.'
  },
  {
    id: 'teachers-as-catalysts',
    title: 'Teachers as Catalysts: Sustaining Whole-School Transformation',
    customTheme: {
      name: 'JAYASREE RAMESH',
      role: 'COO - EDUCATION',
      portrait: '/assets/images/exec-jayasree-ramesh.png'
    },
    author: 'Ms. Jayasree Ramesh, COO - Education',
    date: '22 December 2025',
    summary:
      'When teachers and principals are equipped with peer-coaching circles and digital pedagogy, schools evolve into self-sustaining hubs of excellence.'
  },
  {
    id: 'bridging-opportunity-gap',
    title: 'Bridging the Opportunity Gap Through Career Readiness & Mentoring',
    customTheme: {
      name: 'AMITA VYAS',
      role: 'CAPACITY BUILDING HEAD',
      portrait: '/assets/images/ph-amita-vyas.png'
    },
    author: 'Amita Vyas, Capacity Building',
    date: '14 December 2025',
    summary:
      'Structured mentoring and 21st-century communication workshops prepare adolescents to transition confidently from classrooms to higher education and careers.'
  },
  {
    id: 'resilient-learning-ecosystems',
    title: 'Building Resilient Learning Ecosystems With State Partnerships',
    customTheme: {
      name: 'DR. GANESH RAJA',
      role: 'CHIEF EXECUTIVE OFFICER',
      portrait: '/assets/images/exec-ganesh-raja.png'
    },
    author: 'Dr. Ganesh Raja, CEO',
    date: '02 December 2025',
    summary:
      'Collaborating closely with municipal corporations and state education departments enables Impact-At-Scale across thousands of classrooms.'
  }
];

const IMPACT_STORIES = [
  {
    id: 'khan-wings-of-confidence',
    title: 'On the Wings of Confidence with Khan',
    date: '14 January 2026',
    reads: 2,
    category: 'School Education',
    image: '/assets/images/blog-imp-1.png',
    summary:
      'How classroom mentoring and communicative English readiness helped transform student participation and teacher confidence.'
  },
  {
    id: 'jayshree-fln-space',
    title: "Jayshree's Classroom Becomes a Vibrant FLN Learning Space",
    date: '25 December 2025',
    reads: 2,
    category: 'School Education',
    image: '/assets/images/blog-imp-2.png',
    summary:
      'Using joyful teaching aids and storytelling puppets, Jayshree turned foundational literacy lessons into an interactive daily adventure.'
  },
  {
    id: 'rajaram-next-gen',
    title: 'Rajaram Empowers The Next Generation',
    date: '15 December 2025',
    reads: 2,
    category: 'School Education',
    image: '/assets/images/blog-imp-3.png',
    summary:
      'Through KEF school leadership workshops, Rajaram introduced structured STEM and reading circles across his school.'
  },
  {
    id: 'pallavi-conquers-fears',
    title: 'Pallavi Conquers Her Fears Through Kotak Junior',
    date: '08 December 2025',
    reads: 3,
    category: 'Scholarship',
    customThumb: {
      label: 'Pallavi Conquers\nHer Fears',
      portrait: '/assets/images/sch-story-pallavi.png'
    },
    summary:
      'Scoring 86.8% in SSC, Kotak Junior Scholar Pallavi Sutar gained mentoring, confidence, and admission to a premier junior college.'
  },
  {
    id: 'bfsi-career-readiness',
    title: 'From Classroom Learning to BFSI Career Readiness',
    date: '29 November 2025',
    reads: 4,
    category: 'Vocational Education',
    customThumb: {
      label: 'Building Skills for\nBFSI Careers',
      portrait: '/assets/images/vel-bfsi-student.png'
    },
    summary:
      'Equipped with spoken English, mock interviews, and domain training at KEF Unnati, youth step into formal banking and finance careers.'
  },
  {
    id: 'digital-learning-pods',
    title: 'Digital Learning Pods Spark Curiosity in Grade 7',
    date: '18 November 2025',
    reads: 2,
    category: 'School Education',
    customThumb: {
      label: 'Digital Equity\nin Classrooms',
      portrait: '/assets/images/se-coe-dls.png'
    },
    summary:
      'Tablet-enabled bilingual learning modules bring science and math concepts alive for middle-school learners.'
  },
  {
    id: 'aarav-engineering-dream',
    title: "Aarav's Journey From SSC Merit to Engineering",
    date: '05 November 2025',
    reads: 3,
    category: 'Scholarship',
    customThumb: {
      label: 'Stepping Stone to\nEngineering',
      portrait: '/assets/images/about-tl-2.png'
    },
    summary:
      'Supported by Kotak Graduate Scholarship, Aarav bridged financial barriers and secured his first engineering internship.'
  }
];

const IMPACT_FILTERS = ['All', 'School Education', 'Vocational Education', 'Scholarship'];

export default function BlogsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);

  const filteredStories =
    activeFilter === 'All' ? IMPACT_STORIES : IMPACT_STORIES.filter((s) => s.category === activeFilter);

  const handleShare = (id) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <>
      {/* 1. HERO SECTION (Girls + Yellow Looping Lines Rise Smoothly on Load) */}
      <section className="kef-blog-hero">
        <div className="container">
          <div className="kef-blog-hero-frame">
            <div className="kef-se-hero-breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <strong>Blogs</strong>
            </div>

            <motion.h1
              className="kef-se-hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              Blogs
            </motion.h1>

            <motion.div
              className="kef-blog-hero-art"
              initial={{ opacity: 0, y: 64 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease: EASE_OUT }}
            >
              <img
                src="/assets/images/blog-hero-girls.png"
                alt="Smiling young scholars with yellow graphic lines"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. LEADERSHIP BLOGS (6 Cards) */}
      <section className="kef-blog-section" id="leadership-blogs">
        <div className="container">
          <FadeUp>
            <h2 className="kef-blog-heading">Leadership Blogs</h2>
          </FadeUp>

          <div className="kef-blog-grid">
            {LEADERSHIP_BLOGS.map((post, idx) => (
              <motion.article
                key={post.id}
                className="kef-blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: EASE_OUT }}
              >
                <div className="kef-blog-thumb">
                  {post.image ? (
                    <img src={post.image} alt={post.title} loading="lazy" />
                  ) : (
                    <div className="kef-blog-heart-thumb">
                      <div className="kef-blog-heart-left">
                        <span className="kef-blog-heart-eyebrow">From the</span>
                        <strong>HEART</strong>
                        <span className="kef-blog-heart-badge">{post.customTheme.name}</span>
                        <span className="kef-blog-heart-sub">{post.customTheme.role}</span>
                      </div>
                      <img src={post.customTheme.portrait} alt={post.customTheme.name} loading="lazy" />
                    </div>
                  )}
                </div>

                <div className="kef-blog-body">
                  <div className="kef-blog-share-row">
                    <button
                      type="button"
                      className="kef-blog-share-btn"
                      onClick={() => handleShare(post.id)}
                      aria-label={`Share ${post.title}`}
                    >
                      <Share2 size={15} />
                      {copiedId === post.id && <span className="kef-blog-copied">Copied</span>}
                    </button>
                  </div>

                  <h3>{post.title}</h3>

                  <button
                    type="button"
                    className="kef-blog-readmore"
                    onClick={() => setActiveArticle(post)}
                  >
                    <span>Read More</span>
                    <span className="kef-exec-plus">
                      <ChevronRight size={14} strokeWidth={2.5} />
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IMPACT STORIES (7 Cards + Filter Pills) */}
      <section className="kef-blog-section kef-blog-stories-wrap" id="impact-stories">
        <div className="container">
          <FadeUp>
            <h2 className="kef-blog-heading">Impact Stories</h2>
          </FadeUp>

          <div className="kef-blog-filters" role="tablist" aria-label="Filter impact stories">
            {IMPACT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`kef-blog-filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="kef-blog-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              {filteredStories.map((story) => (
                <article key={story.id} className="kef-blog-card">
                  <div className="kef-blog-thumb">
                    {story.image ? (
                      <img src={story.image} alt={story.title} loading="lazy" />
                    ) : (
                      <div className="kef-blog-imp-thumb">
                        <div className="kef-blog-imp-copy">{story.customThumb.label}</div>
                        <div className="kef-blog-imp-shapes" aria-hidden="true">
                          <span className="kef-imp-green" />
                          <span className="kef-imp-yellow" />
                        </div>
                        <img src={story.customThumb.portrait} alt={story.title} loading="lazy" />
                      </div>
                    )}
                  </div>

                  <div className="kef-blog-body">
                    <div className="kef-blog-meta-row">
                      <span>
                        {story.date} &nbsp;|&nbsp; {story.reads}
                      </span>
                      <button
                        type="button"
                        className="kef-blog-share-btn"
                        onClick={() => handleShare(story.id)}
                        aria-label={`Share ${story.title}`}
                      >
                        <Share2 size={15} />
                        {copiedId === story.id && <span className="kef-blog-copied">Copied</span>}
                      </button>
                    </div>

                    <h3>{story.title}</h3>

                    <button
                      type="button"
                      className="kef-blog-readmore"
                      onClick={() => setActiveArticle(story)}
                    >
                      <span>Read More</span>
                      <span className="kef-exec-plus">
                        <ChevronRight size={14} strokeWidth={2.5} />
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              className="modal-box"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
              >
                <X size={20} />
              </button>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#013464', marginBottom: 8 }}>
                {activeArticle.category || activeArticle.author}
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 10 }}>{activeArticle.title}</h3>
              {activeArticle.date && (
                <div style={{ fontSize: '0.82rem', color: '#6B7280', marginBottom: 14 }}>{activeArticle.date}</div>
              )}
              <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: '#374151', marginBottom: 18 }}>
                {activeArticle.summary}
              </p>
              <Link to="/about" className="btn btn-yellow" onClick={() => setActiveArticle(null)}>
                Learn More About KEF
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
