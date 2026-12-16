import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { FadeUp, ImageReveal, StaggerContainer, StaggerItem, fadeUpVariants } from '../components/MotionBlocks';
import { BLOGS_AND_REPORTS } from '../data/siteData';

export default function ArticlePage() {
  const { slug } = useParams();
  const article = BLOGS_AND_REPORTS.find((a) => a.slug === slug) || BLOGS_AND_REPORTS[0];
  const related = BLOGS_AND_REPORTS.filter((a) => a.slug !== article.slug);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <FadeUp onLoad delay={0.05} distance={14}>
            <Link to="/blogs" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#FFC928', marginBottom: 14, fontWeight: 600 }}>
              <ArrowLeft size={16} /> Back to Blogs &amp; News
            </Link>
          </FadeUp>
          <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
            <h1 className="hero-title">{article.title}</h1>
          </FadeUp>
          <FadeUp onLoad delay={0.22} distance={16} duration={0.55}>
            <p className="hero-desc">
              {article.category} • {article.date}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 8.3 INDIVIDUAL BLOG ARTICLE — Progressive Article Content Reveal */}
      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <ImageReveal onLoad delay={0.2} duration={0.75}>
            <img
              src={article.image}
              alt={article.title}
              style={{ width: '100%', height: 360, objectFit: 'cover', borderRadius: 20, marginBottom: 28, boxShadow: 'var(--shadow-md)' }}
            />
          </ImageReveal>
          <FadeUp>
            {article.body.map((p, idx) => (
              <p key={idx} style={{ fontSize: '1.06rem', lineHeight: 1.8, marginBottom: 18 }}>
                {p}
              </p>
            ))}
          </FadeUp>
          <FadeUp delay={0.08}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 18, borderTop: '1px solid var(--border-color)', color: 'var(--navy)', fontWeight: 600 }}>
              <Share2 size={18} color="#48C4C2" /> Share this article on LinkedIn or X
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">Related Articles</h2>
          </FadeUp>
          <StaggerContainer className="grid-2" style={{ marginTop: 24 }} staggerDelay={0.12}>
            {related.map((r) => (
              <StaggerItem key={r.slug} variants={fadeUpVariants(22, 0.6)}>
                <div className="card" style={{ padding: 24, height: '100%' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)' }}>{r.category}</span>
                  <h3 style={{ fontSize: '1.12rem', margin: '6px 0 8px' }}>{r.title}</h3>
                  <Link to={`/blogs/${r.slug}`} className="card-cta-teal">
                    Read More <ArrowRight size={16} />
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
