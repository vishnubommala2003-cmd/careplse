import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import NurseCard from '../../components/NurseCard/NurseCard';
import Button from '../../../../components/Button/Button';
import Modal from '../../../../components/Shared/Modal/Modal';
import { NURSING_SERVICES, HEALTHCARE_PROFESSIONALS } from '../../../../services/mockData';
import {
  Stethoscope,
  Heart,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  Clock,
  Sparkles,
  Users
} from 'lucide-react';
import './Home.css';

export function Home() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);

  // Showcase top 4 featured services on home page
  const featuredServices = NURSING_SERVICES.slice(0, 4);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Why Choose Us */}
      <WhyChooseUs />

      {/* 3. Our Nursing Services Section */}
      <section className="home-services-section section-padding">
        <div className="container">
          <div className="section-header-center">
            <span className="section-badge">
              <Stethoscope size={14} />
              Clinical Offerings
            </span>
            <h2 className="section-title">Our Specialized Nursing Services</h2>
            <p className="section-subtitle">
              Hospital-grade nursing delivered with precision and personal compassion in your familiar home environment.
            </p>
          </div>

          <div className="services-grid">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelectService={(srv) => setSelectedService(srv)}
              />
            ))}
          </div>

          <div className="text-center view-services-cta">
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate('/services')}
              icon={ArrowRight}
              iconPosition="right"
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Our Healthcare Professionals */}
      <section className="home-nurses-section section-padding">
        <div className="container">
          <div className="section-header-center">
            <span className="section-badge">
              <Users size={14} />
              Elite Medical Staff
            </span>
            <h2 className="section-title">Meet Our Healthcare Professionals</h2>
            <p className="section-subtitle">
              Every nurse in our team is a certified, background-verified clinician committed to patient dignity and medical precision.
            </p>
          </div>

          <div className="nurses-grid">
            {HEALTHCARE_PROFESSIONALS.map((nurse) => (
              <NurseCard key={nurse.id} nurse={nurse} />
            ))}
          </div>

          <div className="text-center view-team-cta">
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('/about')}
            >
              Learn More About Our Team
            </Button>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <HowItWorks />

      {/* 6. Why Nursing Care Matters */}
      <section className="why-care-matters-section section-padding">
        <div className="container">
          <div className="matters-layout">
            <div className="matters-image-col">
              <div className="matters-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
                  alt="Compassionate nurse caring for patient"
                  className="matters-img"
                  loading="lazy"
                />
                <div className="matters-stat-badge">
                  <Heart size={20} className="matters-heart-icon" />
                  <div>
                    <strong>99.4%</strong>
                    <span>Patient Recovery & Family Satisfaction Rate</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="matters-content-col">
              <span className="section-badge">Clinical Insight</span>
              <h2 className="section-title">Why Professional Nursing Care Matters</h2>
              <p className="matters-intro">
                Healing does not conclude at hospital discharge. The transitional period is critical to avoiding complications, preventing hospital readmissions, and promoting emotional well-being.
              </p>

              <div className="matters-points">
                <div className="matters-point">
                  <div className="matters-check">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4>Reduced Hospital-Acquired Infections</h4>
                    <p>Recovering at home with sterile nursing protocols drastically minimizes exposure to drug-resistant pathogens prevalent in hospital wards.</p>
                  </div>
                </div>

                <div className="matters-point">
                  <div className="matters-check">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4>Individualized One-on-One Attention</h4>
                    <p>Unlike crowded hospital floors where one nurse monitors 6 to 10 patients, our dedicated nurses give 100% undivided focus to your loved one.</p>
                  </div>
                </div>

                <div className="matters-point">
                  <div className="matters-check">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4>Preserving Patient Dignity & Emotional Comfort</h4>
                    <p>Being surrounded by family, familiar routines, and favorite meals accelerates neuro-rehabilitation and psychological resilience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Call-to-Action Section */}
      <section className="home-cta-section">
        <div className="container">
          <div className="home-cta-box">
            <div className="cta-left">
              <span className="cta-mini-tag">Immediate Care Consultation</span>
              <h2 className="cta-headline">Need Dedicated Nursing Care for Your Loved One?</h2>
              <p className="cta-sub">
                Our clinical supervisors are standing by 24/7 to formulate an individual care plan and assign the right registered nurse for your home.
              </p>
              <div className="cta-phone-highlight">
                <PhoneCall size={22} className="cta-phone-icon" />
                <div>
                  <span>Call Our 24/7 Helpline:</span>
                  <strong>+91 (022) 2854-9900</strong>
                </div>
              </div>
            </div>

            <div className="cta-right">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/book-appointment')}
                className="cta-book-btn"
                icon={Sparkles}
                iconPosition="right"
              >
                Request Care Consultation
              </Button>
              <span className="cta-reassurance">No advance commitment required. Initial clinical intake is free.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details Modal */}
      {selectedService && (
        <Modal
          isOpen={Boolean(selectedService)}
          onClose={() => setSelectedService(null)}
          title={selectedService.name}
          maxWidth="640px"
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setSelectedService(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const srv = selectedService;
                  setSelectedService(null);
                  navigate('/book-appointment', { state: { purpose: srv.name } });
                }}
              >
                Book This Service
              </Button>
            </>
          }
        >
          <div className="service-modal-content">
            <span className="service-category-tag">{selectedService.category}</span>
            <p className="modal-lead-desc">{selectedService.fullDescription}</p>

            <h4 className="modal-subheading">Key Clinical Inclusions:</h4>
            <ul className="modal-features-list">
              {selectedService.features.map((feat, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={16} className="modal-feat-icon" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="modal-recommended-box">
              <strong>Best Suited For:</strong>
              <p>{selectedService.recommendedFor}</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Home;
