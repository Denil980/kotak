import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, GraduationCap, Monitor, School, Users } from 'lucide-react';
import {
  FadeUp,
  SlideRight,
  StaggerContainer,
  StaggerItem,
  fadeUpVariants
} from '../components/MotionBlocks';
import { PROGRAMS_LIST } from '../data/siteData';

const ICONS = { School, BookOpen, Briefcase, Monitor, GraduationCap, Users };

export default function OurWorkPage() {
  return (
    <>
      {/* 3.1 PROGRAMS HERO — Split Hero Reveal */}
      <section className="page-hero">
        <div className="deco-yellow" style={{ width: 170, height: 170, top: -60, right: -40, opacity: 0.16 }} />
        <div className="container hero-grid">
          <div>
            <FadeUp onLoad delay={0.05} distance={14} duration={0.45}>
              <div className="yellow-bar" />
            </FadeUp>
            <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
              <h1 className="hero-title">Our Work &amp; Initiatives</h1>
            </FadeUp>
            <FadeUp onLoad delay={0.24} distance={18} duration={0.55}>
              <p className="hero-desc">
                Integrated interventions strengthening foundational learning, school leadership, teacher capacity, digital
                access, scholarships, and youth livelihoods.
              </p>
            </FadeUp>
          </div>
          <SlideRight onLoad delay={0.2} duration={0.75}>
            <img
              src="/assets/images/hero-2.jpg"
              alt="Vocational and school education programs"
              style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 20, border: '4px solid rgba(72,196,194,0.5)' }}
            />
          </SlideRight>
        </div>
      </section>

      {/* 3.2 PROGRAMS GRID — Staggered Scroll-Triggered Program Card Reveal */}
      <section className="section section-light">
        <div className="container">
          <StaggerContainer className="grid-3" staggerDelay={0.12}>
            {PROGRAMS_LIST.map((prog, idx) => {
              const Icon = ICONS[prog.icon] || BookOpen;
              return (
                <StaggerItem key={prog.slug} variants={fadeUpVariants(26, 0.65)}>
                  <article className="card" style={{ height: '100%' }}>
                    <div className="card-img-wrap">
                      <img src={prog.image} alt={prog.title} loading="lazy" />
                    </div>
                    <div className="card-body">
                      <div className="card-header-row">
                        <span className={idx % 2 === 0 ? 'icon-box-yellow' : 'icon-box-teal'}>
                          <Icon size={20} />
                        </span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase' }}>
                          {prog.category}
                        </span>
                      </div>
                      <h2 style={{ fontSize: '1.2rem', marginBottom: 8 }}>{prog.title}</h2>
                      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{prog.shortDesc}</p>
                      <Link to={`/our-work/${prog.slug}`} className="card-cta-teal">
                        Learn More <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
