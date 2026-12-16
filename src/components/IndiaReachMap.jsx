import { useState } from 'react';
import { MapPin } from 'lucide-react';

const REGIONS = [
  { name: 'Maharashtra', schools: '740+ Schools', focus: 'Whole-School Transformation, Kotak Junior & Unnati Hubs' },
  { name: 'Gujarat', schools: '180+ Schools', focus: 'Foundational Literacy, Smart Classrooms & Kotak Kanya' },
  { name: 'Karnataka', schools: '110+ Schools', focus: 'STEM Digital Labs & Teacher Instructional Coaching' },
  { name: 'Delhi NCR', schools: '90+ Schools', focus: 'Youth Vocational Skilling & Higher Ed Scholarships' },
  { name: 'Tamil Nadu', schools: '50+ Schools', focus: 'Digital Pedagogy & Kotak Kanya Scholars' },
  { name: 'Telangana', schools: '45+ Schools', focus: 'Career Readiness & Scholarship Mentorship' }
];

export default function IndiaReachMap() {
  const [active, setActive] = useState(REGIONS[0]);

  return (
    <div className="card" style={{ padding: 28 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {REGIONS.map((r) => {
          const isSelected = r.name === active.name;
          return (
            <button
              key={r.name}
              type="button"
              onClick={() => setActive(r)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 999,
                fontSize: '0.86rem',
                fontWeight: 600,
                background: isSelected ? 'var(--navy)' : 'var(--light-bg)',
                color: isSelected ? '#FFFFFF' : 'var(--navy)',
                border: '1px solid var(--border-color)',
                transition: 'all 0.2s ease'
              }}
            >
              <MapPin size={14} color={isSelected ? '#FFC928' : '#48C4C2'} /> {r.name}
            </button>
          );
        })}
      </div>

      <div style={{ background: 'var(--teal-light)', padding: 20, borderRadius: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h3 style={{ fontSize: '1.2rem' }}>{active.name}</h3>
          <span style={{ background: 'var(--yellow)', color: 'var(--navy-deep)', padding: '4px 12px', borderRadius: 999, fontWeight: 700, fontSize: '0.8rem' }}>
            {active.schools}
          </span>
        </div>
        <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>{active.focus}</p>
      </div>
    </div>
  );
}
