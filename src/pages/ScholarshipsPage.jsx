import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, ChevronDown, GraduationCap, Users } from 'lucide-react';
import {
  AccordionTransition,
  FadeUp,
  SlideRight,
  StaggerContainer,
  StaggerItem,
  fadeUpVariants
} from '../components/MotionBlocks';
import { SCHOLARSHIPS_LIST } from '../data/siteData';

const STEPS = ['Check Eligibility', 'Submit Online Form', 'Upload Documents', 'Interview & Selection'];

export default function ScholarshipsPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      {/* 6.1 SCHOLARSHIP HERO — Fade-Slide Reveal */}
      <section className="page-hero">
        <div className="deco-yellow" style={{ width: 170, height: 170, top: -60, right: -40, opacity: 0.16 }} />
        <div className="container hero-grid">
          <div>
            <FadeUp onLoad delay={0.05} distance={14}>
              <div className="yellow-bar" />
            </FadeUp>
            <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
              <h1 className="hero-title">Scholarships Empowering Merit</h1>
            </FadeUp>
            <FadeUp onLoad delay={0.22} distance={18} duration={0.55}>
              <p className="hero-desc">
                Supporting talented students from economically disadvantaged families to pursue higher secondary and
                professional undergraduate degrees.
              </p>
            </FadeUp>
            <FadeUp onLoad delay={0.34} distance={14}>
              <Link to="/scholarships/kotak-kanya-scholarship" className="btn btn-yellow">
                Explore Kotak Kanya <ArrowRight size={17} />
              </Link>
            </FadeUp>
          </div>
          <SlideRight onLoad delay={0.2} duration={0.75}>
            <img
              src="/assets/images/hero-3.jpg"
              alt="Scholarship student"
              style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 20, border: '4px solid var(--yellow)' }}
            />
          </SlideRight>
        </div>
      </section>

      <section className="section section-teal">
        <div className="container">
          <FadeUp>
            <div className="yellow-bar" />
            <h2 className="section-title">Scholarship Overview</h2>
          </FadeUp>
          <StaggerContainer className="grid-2" style={{ marginTop: 28 }} staggerDelay={0.13}>
            {SCHOLARSHIPS_LIST.map((sch) => (
              <StaggerItem key={sch.slug} variants={fadeUpVariants(24, 0.65)}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="card-img-wrap">
                    <img src={sch.image} alt={sch.name} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{sch.name}</h3>
                    <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: 14 }}>{sch.tagline}</p>
                    <Link to={`/scholarships/${sch.slug}`} className="card-cta-teal">
                      View Full Details <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6.2 SCHOLARSHIP BENEFITS — Staggered Benefit Card Fade-Up */}
      <section className="section">
        <div className="container">
          <FadeUp>
            <div className="yellow-bar" />
            <h2 className="section-title">Scholarship Benefits</h2>
          </FadeUp>
          <StaggerContainer className="grid-3" style={{ marginTop: 28 }} staggerDelay={0.12}>
            {[
              { title: 'Tuition & Academic Support', desc: 'Annual financial assistance covering college tuition and essential academic expenses.', icon: Award },
              { title: '1-on-1 Mentorship', desc: 'Dedicated industry and academic mentors guiding career and personal growth.', icon: Users },
              { title: 'Skill & Career Workshops', desc: 'Communication, digital fluency, and interview-readiness bootcamps.', icon: BookOpen }
            ].map((b) => {
              const Icon = b.icon;
              return (
                <StaggerItem key={b.title} variants={fadeUpVariants(22, 0.6)}>
                  <div className="card" style={{ padding: 24, height: '100%' }}>
                    <div className="icon-box-teal" style={{ marginBottom: 12 }}>
                      <Icon size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: 8 }}>{b.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{b.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 6.3 APPLICATION PROCESS & 6.4 ELIGIBILITY ACCORDIONS */}
      <section className="section section-light">
        <div className="container">
          <FadeUp>
            <div className="yellow-bar" />
            <h2 className="section-title">Application Process</h2>
          </FadeUp>
          <StaggerContainer className="grid-4" style={{ marginTop: 28 }} staggerDelay={0.12}>
            {STEPS.map((step, idx) => (
              <StaggerItem key={step} variants={fadeUpVariants(20, 0.55)}>
                <div className="card" style={{ padding: 22, borderTop: '4px solid var(--teal)', height: '100%' }}>
                  <span style={{ fontWeight: 800, color: 'var(--yellow-hover)', fontSize: '1rem' }}>Step {idx + 1}</span>
                  <h3 style={{ fontSize: '1.05rem', marginTop: 6 }}>{step}</h3>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div style={{ marginTop: 44 }}>
            <FadeUp>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 16 }}>Eligibility &amp; Requirements</h3>
            </FadeUp>
            {SCHOLARSHIPS_LIST.map((sch, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={sch.slug} className="accordion-item">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{sch.name} — Eligibility &amp; Documents</span>
                    <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                  </button>
                  <AccordionTransition isOpen={isOpen}>
                    <div className="accordion-body">
                      <p style={{ marginBottom: 8 }}><strong>Eligibility:</strong> {sch.eligibility.join(' ')}</p>
                      <p><strong>Required Documents:</strong> {sch.documents.join(', ')}</p>
                    </div>
                  </AccordionTransition>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <FadeUp className="container" style={{ textAlign: 'center' }}>
          <GraduationCap size={36} color="#FFC928" style={{ margin: '0 auto 12px' }} />
          <h2 className="section-title">Ready to Apply?</h2>
          <p className="section-desc" style={{ margin: '0 auto 24px' }}>
            Review complete guidelines and submit your application for the current academic cycle.
          </p>
          <Link to="/scholarships/kotak-kanya-scholarship" className="btn btn-yellow">
            Apply Now <ArrowRight size={17} />
          </Link>
        </FadeUp>
      </section>
    </>
  );
}
