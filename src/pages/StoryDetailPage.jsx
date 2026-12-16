import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FadeUp, ImageReveal, StaggerContainer, StaggerItem, fadeUpVariants } from '../components/MotionBlocks';
import { STORIES_LIST } from '../data/siteData';

export default function StoryDetailPage() {
  const { slug } = useParams();
  const story = STORIES_LIST.find((s) => s.slug === slug) || STORIES_LIST[0];
  const related = STORIES_LIST.filter((s) => s.slug !== story.slug).slice(0, 2);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <FadeUp onLoad delay={0.05} distance={14}>
            <Link to="/stories" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#FFC928', marginBottom: 14, fontWeight: 600 }}>
              <ArrowLeft size={16} /> Back to All Stories
            </Link>
          </FadeUp>
          <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
            <h1 className="hero-title">{story.title}</h1>
          </FadeUp>
          <FadeUp onLoad delay={0.22} distance={16} duration={0.55}>
            <p className="hero-desc">
              {story.name} • {story.location} ({story.category})
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 5.3 INDIVIDUAL STORY PAGE — Progressive Story Content Reveal */}
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <ImageReveal onLoad delay={0.2} duration={0.75}>
            <img
              src={story.image}
              alt={story.title}
              style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 20, marginBottom: 28, boxShadow: 'var(--shadow-md)' }}
            />
          </ImageReveal>
          <FadeUp>
            <div style={{ background: 'var(--teal-light)', padding: '14px 20px', borderRadius: 12, marginBottom: 24, fontWeight: 600, color: 'var(--navy)' }}>
              Impact Outcome: {story.impact}
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            {story.content.map((para, idx) => (
              <p key={idx} style={{ fontSize: '1.08rem', lineHeight: 1.8, color: 'var(--text-primary)', marginBottom: 18 }}>
                {para}
              </p>
            ))}
          </FadeUp>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">Related Stories</h2>
          </FadeUp>
          <StaggerContainer className="grid-2" style={{ marginTop: 24 }} staggerDelay={0.12}>
            {related.map((r) => (
              <StaggerItem key={r.slug} variants={fadeUpVariants(22, 0.6)}>
                <div className="card" style={{ padding: 24, height: '100%' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)' }}>{r.category}</span>
                  <h3 style={{ fontSize: '1.15rem', margin: '6px 0 8px' }}>{r.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{r.summary}</p>
                  <Link to={`/stories/${r.slug}`} className="card-cta-teal">
                    Read Story <ArrowRight size={16} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
