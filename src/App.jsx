import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SupportModal from './components/SupportModal';
import { ScrollToTop } from './components/MotionBlocks';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SchoolEducationPage from './pages/SchoolEducationPage';
import ScholarshipPage from './pages/ScholarshipPage';
import VocationalEducationPage from './pages/VocationalEducationPage';
import VolunteeringPartnershipPage from './pages/VolunteeringPartnershipPage';
import OurWorkPage from './pages/OurWorkPage';
import ProgramDetailPage from './pages/ProgramDetailPage';
import ImpactPage from './pages/ImpactPage';
import StoriesPage from './pages/StoriesPage';
import StoryDetailPage from './pages/StoryDetailPage';
import ScholarshipsPage from './pages/ScholarshipsPage';
import ScholarshipDetailPage from './pages/ScholarshipDetailPage';
import ContactPage from './pages/ContactPage';
import BlogsPage from './pages/BlogsPage';
import ArticlePage from './pages/ArticlePage';

export default function App() {
  const [modal, setModal] = useState(null);
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
      <ScrollToTop />
      <Navbar onOpenSupport={() => setSupportOpen(true)} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onWatchStory={(custom) =>
                  setModal(
                    custom?.title
                      ? custom
                      : {
                          title: 'Watch Our Story — Transforming Education',
                          body: 'Explore how Kotak Education Foundation partners with schools, teachers, and families to empower learners across India.',
                          image: '/assets/images/program-digital.jpg'
                        }
                  )
                }
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/school-education" element={<SchoolEducationPage />} />
          <Route path="/scholarship" element={<ScholarshipPage />} />
          <Route path="/vocational-education" element={<VocationalEducationPage />} />
          <Route path="/volunteering-partnership" element={<VolunteeringPartnershipPage />} />
          <Route path="/our-work" element={<OurWorkPage />} />
          <Route path="/our-work/:slug" element={<ProgramDetailPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/stories/:slug" element={<StoryDetailPage />} />
          <Route path="/scholarships" element={<ScholarshipsPage />} />
          <Route
            path="/scholarships/:slug"
            element={
              <ScholarshipDetailPage
                onOpenApply={(sch) =>
                  setModal({
                    title: `Apply: ${sch.name}`,
                    body: `Prepare your required documents (${sch.documents.join(', ')}) to complete your ${sch.name} application.`,
                    image: sch.image
                  })
                }
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<ArticlePage />} />
        </Routes>
      </main>

      <Footer />

      {supportOpen && <SupportModal onClose={() => setSupportOpen(false)} />}

      {modal && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.3rem' }}>{modal.title}</h3>
              <button type="button" aria-label="Close modal" onClick={() => setModal(null)}>
                <X size={22} color="#102C4C" />
              </button>
            </div>
            {modal.image && (
              <img
                src={modal.image}
                alt={modal.title}
                style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12, marginBottom: 14 }}
              />
            )}
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{modal.body}</p>
          </div>
        </div>
      )}
    </BrowserRouter>
    </MotionConfig>
  );
}
