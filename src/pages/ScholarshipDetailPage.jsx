import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, ChevronDown, FileText } from 'lucide-react';
import {
  AccordionTransition,
  FadeUp,
  SlideLeft,
  SlideRight,
  StaggerContainer,
  StaggerItem,
  fadeUpVariants
} from '../components/MotionBlocks';
import { SCHOLARSHIPS_LIST } from '../data/siteData';

export default function ScholarshipDetailPage({ onOpenApply }) {
  const { slug } = useParams();
  const scholarship = SCHOLARSHIPS_LIST.find((s) => s.slug === slug) || SCHOLARSHIPS_LIST[0];
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section className="page-hero">
        <div className="container hero-grid">
          <div>
            <FadeUp onLoad delay={0.05} distance={14}>
              <Link to="/scholarships" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#FFC928', marginBottom: 14, fontWeight: 600 }}>
                <ArrowLeft size={16} /> Back to Scholarships
              </Link>
            </FadeUp>
            <FadeUp onLoad delay={0.12} distance={20} duration={0.6}>
              <h1 className="hero-title">{scholarship.name}</h1>
            </FadeUp>
            <FadeUp onLoad delay={0.22} distance={18} duration={0.55}>
              <p className="hero-desc">{scholarship.tagline}</p>
            </FadeUp>
            <FadeUp onLoad delay={0.32} distance={14}>
              <button type="button" className="btn btn-yellow" onClick={() => onOpenApply(scholarship)}>
                Apply for {scholarship.name}
              </button>
            </FadeUp>
          </div>
          <SlideRight onLoad delay={0.2} duration={0.75}>
            <img
              src={scholarship.image}
              alt={scholarship.name}
              style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 20, border: '4px solid var(--yellow)' }}
            />
          </SlideRight>
        </div>
      </section>

      <section className="section section-light">
        <div className="container grid-2">
          <SlideLeft>
            <div className="card" style={{ padding: 28, height: '100%' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 12 }}>Overview &amp; Eligibility</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{scholarship.overview}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {scholarship.eligibility.map((e) => (
                  <li key={e} style={{ display: 'flex', gap: 10 }}>
                    <CheckCircle2 size={18} color="#48C4C2" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SlideLeft>

          <SlideRight delay={0.1}>
            <div className="card" style={{ padding: 28, height: '100%' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 12 }}>Benefits &amp; Required Documents</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                {scholarship.benefits.map((b) => (
                  <li key={b} style={{ display: 'flex', gap: 10 }}>
                    <CheckCircle2 size={18} color="#FFC928" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                <FileText size={18} color="#073763" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Documents:</strong> {scholarship.documents.join(', ')}</span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <Calendar size={18} color="#48C4C2" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><strong>Important Dates:</strong> {scholarship.dates}</span>
              </div>
            </div>
          </SlideRight>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeUp>
            <h2 className="section-title">Application Steps &amp; FAQs</h2>
          </FadeUp>
          <StaggerContainer className="grid-4" style={{ margin: '24px 0 40px' }} staggerDelay={0.12}>
            {scholarship.steps.slice(0, 4).map((st, idx) => (
              <StaggerItem key={st} variants={fadeUpVariants(20, 0.55)}>
                <div className="card" style={{ padding: 20, borderTop: '4px solid var(--yellow)', height: '100%' }}>
                  <strong style={{ color: 'var(--teal)' }}>Step {idx + 1}</strong>
                  <div style={{ fontWeight: 600, marginTop: 6 }}>{st}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {scholarship.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="accordion-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                </button>
                <AccordionTransition isOpen={isOpen}>
                  <div className="accordion-body">{faq.a}</div>
                </AccordionTransition>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
