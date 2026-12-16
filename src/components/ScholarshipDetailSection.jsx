import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, FileText } from 'lucide-react';
import { SCHOLARSHIP_FAQS } from '../data/kefData';

export default function ScholarshipDetailSection({ onApply }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section section-light" id="scholarship-detail">
      <div className="container">
        <span className="eyebrow eyebrow-navy">Scholarship Guide</span>
        <h2 className="section-title">Scholarship Program Details</h2>
        <p className="section-subtitle">
          Everything applicants need to know about eligibility, financial benefits, required documents, and application steps.
        </p>

        <div className="detail-grid">
          <div className="detail-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: 10 }}>Overview &amp; Eligibility</h3>
            <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)' }}>
              Designed for high-achieving students from low-income households entering Class 11–12 or accredited
              undergraduate professional programs.
            </p>
            <ul className="detail-list">
              <li>
                <CheckCircle2 size={18} color="#4BC4C2" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Minimum 75% aggregate in Class 10 or Class 12 board examinations.</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#4BC4C2" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Annual family income below ₹6,00,000 from all sources.</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#4BC4C2" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Confirmed admission in a recognized institution in India.</span>
              </li>
            </ul>
          </div>

          <div className="detail-card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: 10 }}>Benefits &amp; How to Apply</h3>
            <ul className="detail-list">
              <li>
                <CheckCircle2 size={18} color="#FFC928" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Annual tuition &amp; academic expense scholarship coverage.</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#FFC928" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>1-on-1 industry mentorship, life-skills workshops, and career guidance.</span>
              </li>
              <li>
                <FileText size={18} color="#003366" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Required Documents:</strong> Marksheets, income certificate, ID proof, admission receipt, and
                  passport photo.
                </span>
              </li>
            </ul>
            <button type="button" className="btn btn-navy" style={{ marginTop: 20 }} onClick={onApply}>
              Start Scholarship Application
            </button>
          </div>
        </div>

        <div style={{ marginTop: 44 }}>
          <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Frequently Asked Questions</h3>
          <div className="accordion-list">
            {SCHOLARSHIP_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div className="accordion-item" key={faq.q}>
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="accordion-content">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
