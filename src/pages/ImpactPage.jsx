import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import IndiaReachMap from '../components/IndiaReachMap';
import {
  FadeUp,
  ImageReveal,
  SlideLeft,
  SlideRight,
  StaggerContainer,
  StaggerItem,
  fadeUpVariants
} from '../components/MotionBlocks';
import { BLOGS_AND_REPORTS, HOME_STATS, STORIES_LIST } from '../data/siteData';

export default function ImpactPage() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.25 });

  return (
    <>
      {/* 4.1 IMPACT HERO — Hero Content Fade-Up */}
      <section className="page-hero">
        <div className="container hero-grid">
          <div>
            <FadeUp onLoad delay={0.05} distance={14}>
              <div className="yellow-bar" />
            </FadeUp>
            <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
              <h1 className="hero-title">Measurable Impact Across India</h1>
            </FadeUp>
            <FadeUp onLoad delay={0.24} distance={18} duration={0.55}>
              <p className="hero-desc">
                Tracking long-term educational outcomes across partner schools, scholarship cohorts, and youth livelihood
                centers.
              </p>
            </FadeUp>
          </div>
          <ImageReveal onLoad delay={0.2} duration={0.75}>
            <img
              src="/assets/images/hero-1.jpg"
              alt="Students in classroom"
              style={{ width: '100%', height: 290, objectFit: 'cover', borderRadius: 20, border: '4px solid var(--teal)' }}
            />
          </ImageReveal>
        </div>
      </section>

      {/* 4.2 IMPACT STATISTICS — Staggered Statistics Reveal */}
      <section className="section section-light" ref={statsRef}>
        <div className="container">
          <StaggerContainer className="grid-4" staggerDelay={0.12}>
            {HOME_STATS.map((s) => (
              <StaggerItem key={s.id} variants={fadeUpVariants(24, 0.6)}>
                <div className="card" style={{ padding: 26, textAlign: 'center', borderTop: '5px solid var(--yellow)', height: '100%' }}>
                  <AnimatedCounter
                    value={s.value}
                    decimals={s.decimals}
                    suffix={s.suffix}
                    active={statsInView}
                  />
                  <div style={{ color: 'var(--text-secondary)', fontWeight: 600, marginTop: 6 }}>{s.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4.3 IMPACT ACROSS INDIA — Staggered Geographic Impact Card Reveal */}
      <section className="section section-teal">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <SlideLeft>
            <div className="yellow-bar" />
            <h2 className="section-title">Impact Across India</h2>
            <p className="section-desc" style={{ marginBottom: 20 }}>
              Our programs span 12+ states and union territories, with deep clusters in Maharashtra, Gujarat,
              Karnataka, Delhi NCR, Telangana, and Tamil Nadu.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {['Maharashtra', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'Delhi NCR', 'Telangana'].map((state) => (
                <span key={state} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FFFFFF', padding: '8px 14px', borderRadius: 999, fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy)' }}>
                  <MapPin size={15} color="#48C4C2" /> {state}
                </span>
              ))}
            </div>
          </SlideLeft>
          <SlideRight delay={0.1}>
            <IndiaReachMap />
          </SlideRight>
        </div>
      </section>

      {/* 4.4 & 4.5 SUCCESS STORIES & REPORTS — Staggered Card Reveal */}
      <section className="section">
        <div className="container">
          <FadeUp>
            <div className="yellow-bar" />
            <h2 className="section-title">Success Stories &amp; Reports</h2>
          </FadeUp>
          <StaggerContainer className="grid-3" style={{ marginTop: 28 }} staggerDelay={0.12}>
            {STORIES_LIST.slice(0, 2).map((st) => (
              <StaggerItem key={st.slug} variants={fadeUpVariants(24, 0.65)}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="card-img-wrap">
                    <img src={st.image} alt={st.title} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{st.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{st.summary}</p>
                    <Link to={`/stories/${st.slug}`} className="card-cta-teal">
                      Read Story <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}

            <StaggerItem variants={fadeUpVariants(24, 0.65)}>
              <div className="card" style={{ height: '100%' }}>
                <div className="card-img-wrap">
                  <img src={BLOGS_AND_REPORTS[0].image} alt={BLOGS_AND_REPORTS[0].title} loading="lazy" />
                </div>
                <div className="card-body">
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)' }}>2025–26 Report</span>
                  <h3 style={{ fontSize: '1.1rem', margin: '6px 0 8px' }}>{BLOGS_AND_REPORTS[0].title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{BLOGS_AND_REPORTS[0].shortDesc}</p>
                  <Link to={`/blogs/${BLOGS_AND_REPORTS[0].slug}`} className="card-cta-teal">
                    Download / View Report <Download size={16} />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
