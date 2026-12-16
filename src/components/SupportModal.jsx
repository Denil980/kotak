import { useState } from 'react';
import { CheckCircle2, HeartHandshake, X } from 'lucide-react';

const TIERS = [
  { id: 'kit', amount: '₹2,500', label: 'School Learning Kit', desc: 'Equips 1 primary student with bilingual books & stationery for a full year.' },
  { id: 'digital', amount: '₹15,000', label: 'Digital Classroom Module', desc: 'Funds offline STEM learning tablets & teacher coaching for a classroom.' },
  { id: 'scholar', amount: '₹50,000', label: 'Kotak Kanya Scholar', desc: 'Sponsors annual tuition & 1-on-1 mentorship for a first-generation scholar.' }
];

export default function SupportModal({ onClose }) {
  const [selectedTier, setSelectedTier] = useState('scholar');
  const [donorEmail, setDonorEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handlePledge = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) return;
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 620 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="icon-box-yellow">
              <HeartHandshake size={20} />
            </span>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>Support Kotak Education Foundation</h3>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>80G Tax-Exempt Educational Contributions</span>
            </div>
          </div>
          <button type="button" aria-label="Close modal" onClick={onClose}>
            <X size={22} color="#102C4C" />
          </button>
        </div>

        {submitted ? (
          <div style={{ background: 'var(--teal-light)', padding: 24, borderRadius: 14, textAlign: 'center' }}>
            <CheckCircle2 size={38} color="#073763" style={{ margin: '0 auto 10px' }} />
            <h4 style={{ fontSize: '1.15rem', marginBottom: 6 }}>Thank You for Your Pledge!</h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
              We have sent contribution instructions and 80G details to <strong>{donorEmail}</strong>.
            </p>
            <button type="button" className="btn btn-navy" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handlePledge}>
            <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
              {TIERS.map((tier) => {
                const active = selectedTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier.id)}
                    style={{
                      textAlign: 'left',
                      padding: '14px 16px',
                      borderRadius: 12,
                      border: active ? '2px solid var(--navy)' : '1.5px solid var(--border-color)',
                      background: active ? 'var(--light-bg)' : '#FFFFFF',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '0.98rem' }}>{tier.label}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{tier.desc}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--navy)', fontSize: '1.05rem', flexShrink: 0 }}>
                      {tier.amount}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="form-group">
              <label htmlFor="support-email">Your Email for Contribution Receipt *</label>
              <input
                id="support-email"
                type="email"
                required
                className="form-control"
                placeholder="name@example.com"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-outline-navy" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-yellow">
                Proceed to Support
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
