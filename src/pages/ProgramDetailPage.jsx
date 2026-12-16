import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  FadeUp,
  SlideLeft,
  SlideRight,
  StaggerContainer,
  StaggerItem,
  fadeUpVariants
} from '../components/MotionBlocks';
import { PROGRAMS_LIST, STORIES_LIST } from '../data/siteData';

export default function ProgramDetailPage() {
  const { slug } = useParams();
  const program = PROGRAMS_LIST.find((p) => p.slug === slug) || PROGRAMS_LIST[0];

  return (
    <>
      <section className="page-hero">
        <div className="container hero-grid">
          <div>
            <FadeUp onLoad delay={0.05} distance={14}>
              <Link to="/our-work" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#FFC928', marginBottom: 14, fontWeight: 600 }}>
                <ArrowLeft size={16} /> Back to All Programs
              </Link>
            </FadeUp>
            <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
              <h1 className="hero-title">{program.title}</h1>
            </FadeUp>
            <FadeUp onLoad delay={0.22} distance={18} duration={0.55}>
              <p className="hero-desc">{program.shortDesc}</p>
            </FadeUp>
          </div>
          <SlideRight onLoad delay={0.2} duration={0.75}>
            <img
              src={program.image}
              alt={program.title}
              style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 20, border: '4px solid var(--yellow)' }}
            />
          </SlideRight>
        </div>
      </section>

      {/* 3.3 ALTERNATING SCROLL CONTENT REVEAL */}
      <section className="section section-teal">
        <div className="container grid-2">
          <SlideLeft>
            <div className="card" style={{ padding: 28, height: '100%' }}>
              <div className="yellow-bar" />
              <h2 style={{ fontSize: '1.4rem', marginBottom: 12 }}>Program Overview</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>{program.overview}</p>
              <h3 style={{ fontSize: '1.1rem', marginBottom: 10 }}>Beneficiaries</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{program.beneficiaries}</p>
            </div>
          </SlideLeft>

          <SlideRight delay={0.1}>
            <div className="card" style={{ padding: 28, height: '100%' }}>
              <div className="yellow-bar" />
              <h2 style={{ fontSize: '1.4rem', marginBottom: 12 }}>Goals &amp; Educational Activities</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                {program.goals.map((g) => (
                  <li key={g} style={{ display: 'flex', gap: 10 }}>
                    <CheckCircle2 size={18} color="#48C4C2" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Key Activities</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {program.activities.map((a) => (
                  <span key={a} style={{ background: 'var(--teal-light)', color: 'var(--navy)', padding: '6px 12px', borderRadius: 999, fontSize: '0.84rem', fontWeight: 600 }}>
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </SlideRight>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">Program Impact &amp; Related Stories</h2>
          </FadeUp>
          <StaggerContainer className="grid-2" style={{ marginTop: 24 }} staggerDelay={0.12}>
            {program.stats.map((s) => (
              <StaggerItem key={s.label} variants={fadeUpVariants(22, 0.55)}>
                <div className="card" style={{ padding: 28, textAlign: 'center', borderTop: '4px solid var(--yellow)' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy)' }}>
                    {s.value}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{s.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <StaggerContainer className="grid-2" style={{ marginTop: 32 }} staggerDelay={0.12}>
            {STORIES_LIST.slice(0, 2).map((st) => (
              <StaggerItem key={st.slug} variants={fadeUpVariants(22, 0.6)}>
                <div className="card" style={{ padding: 24, height: '100%' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)' }}>{st.category}</span>
                  <h3 style={{ fontSize: '1.15rem', margin: '6px 0 8px' }}>{st.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{st.summary}</p>
                  <Link to={`/stories/${st.slug}`} className="card-cta-teal">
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
