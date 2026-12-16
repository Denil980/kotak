import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { EASE_OUT, FadeIn, FadeUp } from '../components/MotionBlocks';

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid Email ID.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="kef-se-hero">
        <div className="container">
          <FadeIn onLoad duration={0.65}>
            <div className="kef-contact-hero-frame">
              <div className="kef-se-hero-breadcrumb">
                <Link to="/">Home</Link> <span>/</span> <strong>Contact</strong>
              </div>

              <h1 className="kef-se-hero-title">Contact Us</h1>

              <div className="kef-contact-hero-art">
                <img
                  src="/assets/images/contact-hero-art.png"
                  alt="Students learning with digital tablet at Kotak Education Foundation"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. CONTACT CARD & FORM SECTION */}
      <section className="kef-contact-body" id="contact-form">
        <div className="container">
          <div className="kef-contact-grid">
            {/* Left Red Card */}
            <FadeUp className="kef-contact-red-card">
              <h2>
                Have questions?
                <br />
                We’re here to help.
              </h2>

              <div className="kef-contact-divider" />

              <div className="kef-contact-info-item">
                <span className="kef-contact-yellow-icon" aria-hidden="true">
                  <MapPin size={16} strokeWidth={2.2} />
                </span>
                <p>
                  Kotak Education Foundation, Ujagar Compound, opposite Deonar bus depot, off Sion - Trombay Road,
                  MBPT Colony, Deonar, Chembur, Mumbai, Maharashtra 400088
                </p>
              </div>

              <div className="kef-contact-info-item">
                <span className="kef-contact-yellow-icon" aria-hidden="true">
                  <Mail size={16} strokeWidth={2.2} />
                </span>
                <a href="mailto:contact@kotakeducationfoundation.org">contact@kotakeducationfoundation.org</a>
              </div>

              <svg
                className="kef-contact-bubble"
                width="102"
                height="84"
                viewBox="0 0 102 84"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="98" height="62" rx="31" fill="#A60000" />
                <path d="M74 62L78 80L56 62H74Z" fill="#A60000" />
                <circle cx="34" cy="33" r="3.5" fill="#FF2222" />
                <circle cx="51" cy="33" r="3.5" fill="#FF2222" />
                <circle cx="68" cy="33" r="3.5" fill="#FF2222" />
              </svg>
            </FadeUp>

            {/* Right Form */}
            <FadeUp delay={0.08} className="kef-contact-form-wrap">
              <h3>
                Fill out your info below and we’ll connect you with
                <br />
                one of our representatives.
              </h3>

              {submitted ? (
                <motion.div
                  className="kef-contact-success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <CheckCircle2 size={42} color="#16A34A" />
                  <h4>Thank you for reaching out!</h4>
                  <p>
                    We have received your message and a Kotak Education Foundation representative will connect with you
                    shortly.
                  </p>
                  <button
                    type="button"
                    className="kef-contact-submit"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
                    }}
                  >
                    <span>Send Another Message</span>
                    <span className="kef-vp-start-arrow">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="kef-contact-form">
                  <div className="kef-contact-row-2">
                    <div className="kef-contact-field">
                      <label htmlFor="kef-first-name">First Name</label>
                      <input
                        id="kef-first-name"
                        type="text"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      />
                    </div>
                    <div className="kef-contact-field">
                      <label htmlFor="kef-last-name">Last Name</label>
                      <input
                        id="kef-last-name"
                        type="text"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="kef-contact-row-2">
                    <div className="kef-contact-field">
                      <label htmlFor="kef-email">Email ID*</label>
                      <input
                        id="kef-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                    <div className="kef-contact-field">
                      <label htmlFor="kef-phone">Phone Number</label>
                      <input
                        id="kef-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="kef-contact-field">
                    <label htmlFor="kef-message">Message</label>
                    <textarea
                      id="kef-message"
                      rows={4}
                      placeholder="Leave us a message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {error && <div className="kef-contact-error">{error}</div>}

                  <button type="submit" className="kef-contact-submit">
                    <span>Submit</span>
                    <span className="kef-vp-start-arrow">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </button>
                </form>
              )}
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
