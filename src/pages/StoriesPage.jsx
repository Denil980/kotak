import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem, fadeUpVariants } from '../components/MotionBlocks';
import { STORIES_LIST } from '../data/siteData';

export default function StoriesPage() {
  return (
    <>
      {/* 5.1 STORIES HERO — Sequential Heading & Description Reveal */}
      <section className="page-hero">
        <div className="container">
          <FadeUp onLoad delay={0.05} distance={14}>
            <div className="yellow-bar" />
          </FadeUp>
          <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
            <h1 className="hero-title">Stories of Change &amp; Resilience</h1>
          </FadeUp>
          <FadeUp onLoad delay={0.24} distance={18} duration={0.55}>
            <p className="hero-desc">
              Inspiring journeys from students, teachers, and communities across Kotak Education Foundation programs.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 5.2 STORIES LISTING — Staggered Scroll-Triggered Story Card Reveal */}
      <section className="section section-teal">
        <div className="container">
          <StaggerContainer className="grid-2" staggerDelay={0.13}>
            {STORIES_LIST.map((st) => (
              <StaggerItem key={st.slug} variants={fadeUpVariants(26, 0.65)}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="card-img-wrap" style={{ height: 240 }}>
                    <img src={st.image} alt={st.title} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <span style={{ display: 'inline-block', width: 'fit-content', background: 'var(--yellow-soft)', color: 'var(--navy)', padding: '4px 12px', borderRadius: 999, fontSize: '0.76rem', fontWeight: 700, marginBottom: 10 }}>
                      {st.category}
                    </span>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{st.title}</h2>
                    <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>{st.summary}</p>
                    <Link to={`/stories/${st.slug}`} className="card-cta-teal">
                      Read Story <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
