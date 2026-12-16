import { FadeUp } from './MotionBlocks';

function PartnerSet({ hidden = false }) {
  return (
    <div className="kef-partners-set" aria-hidden={hidden || undefined}>
      {/* Salesforce */}
      <div className="kef-partner-cell">
        <svg width="118" height="72" viewBox="0 0 120 72" aria-label={hidden ? undefined : 'Salesforce'}>
          <path
            d="M36 52h46a14 14 0 0 0 2-27.8A18 18 0 0 0 50 18a16 16 0 0 0-15 11A12 12 0 0 0 36 52Z"
            fill="#00A1E0"
          />
          <text x="60" y="40" textAnchor="middle" fill="#FFFFFF" fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="700">
            salesforce
          </text>
        </svg>
      </div>

      <span className="kef-partner-sep" aria-hidden="true" />

      {/* SVKM's NMIMS */}
      <div className="kef-partner-cell">
        <div style={{ textAlign: 'center', lineHeight: 1.1 }}>
          <div style={{ fontSize: '0.68rem', color: '#53677F', fontWeight: 600 }}>SVKM&apos;S</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.65rem', fontWeight: 700, color: '#1F2937', letterSpacing: '0.02em' }}>
            NMIMS
          </div>
          <div style={{ fontSize: '0.58rem', color: '#6B7280', letterSpacing: '0.06em' }}>UNIVERSITY</div>
        </div>
      </div>

      <span className="kef-partner-sep" aria-hidden="true" />

      {/* ANDROMEDA */}
      <div className="kef-partner-cell">
        <div style={{ textAlign: 'center' }}>
          <svg width="36" height="30" viewBox="0 0 36 30" style={{ margin: '0 auto 4px' }}>
            <polygon points="18,2 34,28 2,28" fill="none" stroke="#0284C7" strokeWidth="3.5" />
            <polygon points="18,11 26,25 10,25" fill="#38BDF8" />
          </svg>
          <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.88rem', color: '#0369A1', letterSpacing: '0.08em' }}>
            ANDROMEDA
          </div>
          <div style={{ fontSize: '0.62rem', color: '#64748B' }}>India&apos;s Largest Loan Distributor</div>
        </div>
      </div>

      <span className="kef-partner-sep" aria-hidden="true" />

      {/* BITS PILANI */}
      <div className="kef-partner-cell">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="13" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
            <circle cx="15" cy="15" r="6" fill="#1D4ED8" />
          </svg>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.96rem', color: '#1E3A8A' }}>
            BITS PILANI
          </span>
        </div>
      </div>

      <span className="kef-partner-sep" aria-hidden="true" />

      {/* CRISIL Foundation */}
      <div className="kef-partner-cell">
        <div style={{ lineHeight: 1.05 }}>
          <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.15rem', color: '#DC2626', letterSpacing: '0.04em' }}>
            CRISIL
          </div>
          <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.78rem', color: '#1F2937' }}>
            Foundation
          </div>
        </div>
      </div>

      <span className="kef-partner-sep" aria-hidden="true" />
    </div>
  );
}

export default function PartnerStrip() {
  return (
    <section className="kef-partners-section">
      <div className="container">
        <FadeUp>
          <div className="kef-eyebrow-line">
            <span /> OUR PARTNERS
          </div>
          <h2 className="kef-section-heading">Our partners and guardian angels</h2>
        </FadeUp>
      </div>

      <div className="kef-partners-marquee-viewport" aria-label="Partner Logos">
        <div className="kef-partners-marquee-track">
          <PartnerSet />
          <PartnerSet hidden />
        </div>
      </div>
    </section>
  );
}
