import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Mic } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem, fadeUpVariants } from './MotionBlocks';

const TABS = [
  {
    id: 'podcasts',
    label: 'PODCASTS',
    featured: {
      badge: 'Season 2',
      title: 'KEF Kaarvaan Season 2 | Parenting, Education & Life skills - Ft. Dr. Swaroop Sampat Rawal',
      subtitle: 'KOTAK EDUCATION FOUNDATION PRESENTS',
      heroLabel: 'KEF KAARVAAN',
      image: '/assets/images/story-1.jpg'
    },
    items: [
      {
        meta: 'Episode 7',
        title: 'Ashutosh Burnwal The Scholarship Man Of India',
        action: 'Listen Now',
        image: '/assets/images/hero-3.jpg'
      },
      {
        meta: 'Episode 6 - Part 2',
        title: 'Bridging the Gap: Harnessing Technology & Inspiring Generosity',
        action: 'Listen Now',
        image: '/assets/images/program-digital.jpg'
      },
      {
        meta: 'Episode 6 - Part 1',
        title: 'Transforming Lives: Empowering Youth & Building a Better Future',
        action: 'Listen Now',
        image: '/assets/images/hero-2.jpg'
      }
    ]
  },
  {
    id: 'videos',
    label: 'IMPACT VIDEOS',
    featured: {
      badge: 'Featured Film',
      title: 'Inside Whole-School Transformation: Reimagining Municipal Classrooms Across India',
      subtitle: 'KEF IMPACT DOCUMENTARY',
      heroLabel: 'IMPACT FILM',
      image: '/assets/images/hero-1.jpg'
    },
    items: [
      {
        meta: 'Video Story 1',
        title: 'Smart Classrooms & Interactive STEM Labs in Action',
        action: 'Watch Now',
        image: '/assets/images/program-digital.jpg'
      },
      {
        meta: 'Video Story 2',
        title: 'Kotak Unnati: Youth Skilling to Formal Employment',
        action: 'Watch Now',
        image: '/assets/images/hero-2.jpg'
      },
      {
        meta: 'Video Story 3',
        title: 'Kotak Kanya Scholars: First-Generation Graduates',
        action: 'Watch Now',
        image: '/assets/images/hero-3.jpg'
      }
    ]
  },
  {
    id: 'stories',
    label: 'IMPACT STORIES',
    featured: {
      badge: 'Scholar Spotlight',
      title: 'From a Municipal Classroom to Computer Engineering — Priya Deshmukh’s Journey',
      subtitle: 'VOICES OF RESILIENCE',
      heroLabel: 'SCHOLAR STORY',
      image: '/assets/images/story-1.jpg'
    },
    items: [
      {
        meta: 'Teacher Story',
        title: 'Reimagining Math Classrooms Through Teacher Coaching',
        action: 'Read More',
        image: '/assets/images/hero-1.jpg'
      },
      {
        meta: 'Community Story',
        title: 'Building Financial Independence with Kotak Unnati',
        action: 'Read More',
        image: '/assets/images/hero-2.jpg'
      },
      {
        meta: 'School Story',
        title: 'Joyful Reading Corners Sparking Curiosity in Primary Grades',
        action: 'Read More',
        image: '/assets/images/program-digital.jpg'
      }
    ]
  }
];

export default function WhatsNewSection({ onPlayItem }) {
  const [activeTab, setActiveTab] = useState('podcasts');
  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section className="kef-whats-new">
      <div className="container">
        <div className="kef-wn-header">
          <FadeUp>
            <div className="kef-eyebrow-line kef-eyebrow-light">
              <span /> WHAT&apos;S NEW
            </div>
            <h2 className="kef-wn-title">
              Experience KEF&apos;s latest launches, new initiatives and developments
            </h2>
          </FadeUp>
          <Link to="/blogs" className="kef-wn-all-link">
            View All Podcasts
            <span className="kef-red-circle-btn">
              <ArrowRight size={15} />
            </span>
          </Link>
        </div>

        {/* Tabs */}
        <div className="kef-wn-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`kef-wn-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Split Content */}
        <div className="kef-wn-split">
          {/* Left Featured Card */}
          <FadeUp
            key={current.id}
            className="kef-wn-featured"
            onClick={() =>
              onPlayItem({
                title: current.featured.title,
                body: `${current.featured.badge} — ${current.featured.subtitle}`,
                image: current.featured.image
              })
            }
          >
            <div className="kef-wn-featured-art">
              <div className="kef-wn-art-top">
                <span>kotak Education Foundation</span>
                <Mic size={16} />
              </div>
              <div className="kef-wn-art-center">
                <small>{current.featured.subtitle}</small>
                <strong>{current.featured.heroLabel}</strong>
              </div>
              <img src={current.featured.image} alt={current.featured.title} className="kef-wn-art-thumb" />
            </div>
            <div className="kef-wn-featured-caption">
              <span>{current.featured.badge}</span>
              <h3>{current.featured.title}</h3>
            </div>
          </FadeUp>

          {/* Right Episode Stack */}
          <StaggerContainer key={`${current.id}-list`} className="kef-wn-list" staggerDelay={0.1}>
            {current.items.map((item) => (
              <StaggerItem key={item.title} variants={fadeUpVariants(16, 0.5)}>
                <div
                  className="kef-wn-item"
                  onClick={() =>
                    onPlayItem({
                      title: item.title,
                      body: `${item.meta} — Kotak Education Foundation Media Hub`,
                      image: item.image
                    })
                  }
                >
                  <div className="kef-wn-item-text">
                    <span className="kef-wn-ep">{item.meta}</span>
                    <h4>{item.title}</h4>
                    <button type="button" className="kef-wn-listen">
                      {item.action}
                      <span className="kef-red-circle-sm">
                        <ChevronRight size={13} />
                      </span>
                    </button>
                  </div>
                  <img src={item.image} alt={item.title} className="kef-wn-item-thumb" loading="lazy" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
