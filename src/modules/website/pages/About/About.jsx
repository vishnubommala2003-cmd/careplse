import React from 'react';
import NurseCard from '../../components/NurseCard/NurseCard';
import Card from '../../../../components/Shared/Card/Card';
import { HEALTHCARE_PROFESSIONALS } from '../../../../services/mockData';
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Award,
  Stethoscope,
  Users,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import './About.css';

export function About() {
  const coreValues = [
    {
      icon: HeartHandshake,
      title: 'Empathy & Dignity',
      desc: 'We treat every patient with the profound respect, compassion, and dignity we would desire for our own parents and children.'
    },
    {
      icon: ShieldCheck,
      title: 'Clinical Integrity',
      desc: 'We follow stringent clinical guidelines, aseptic procedures, and complete doctor synchronization to ensure patient safety.'
    },
    {
      icon: Award,
      title: 'Continuous Excellence',
      desc: 'Our nursing teams participate in mandatory ongoing clinical simulations, infection control reviews, and BLS renewals.'
    },
    {
      icon: Clock,
      title: 'Unfailing Reliability',
      desc: 'Punctual shift adherence, rapid emergency dispatch, and dependable backup coverage provide total peace of mind for families.'
    }
  ];

  return (
    <div className="about-page">
      {/* 1. Hero Section */}
      <section className="about-hero-section">
        <div className="container about-hero-container">
          <div className="about-hero-text">
            <span className="section-badge">
              <Stethoscope size={14} />
              About CarePulse
            </span>
            <h1 className="about-hero-title">
              Pioneering Compassionate, Professional <span>Nursing Excellence</span>
            </h1>
            <p className="about-hero-sub">
              Founded by clinical healthcare veterans, CarePulse Nursing Consultancy delivers comprehensive in-home nursing care, ICU step-down interventions, and institutional nursing staffing across premier healthcare ecosystems.
            </p>
          </div>
          <div className="about-hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80"
              alt="Medical team collaborating"
              className="about-hero-img"
            />
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision, and Values */}
      <section className="mission-vision-section section-padding">
        <div className="container">
          <div className="mission-vision-grid">
            <Card className="mv-card mission-card">
              <div className="mv-icon-wrap">
                <Target size={28} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide certified, patient-centric, and medically rigorous nursing care within the safe comfort of home, empowering individuals to heal faster and live with dignity, comfort, and independence.
              </p>
            </Card>

            <Card className="mv-card vision-card">
              <div className="mv-icon-wrap vision-icon">
                <Eye size={28} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted, dependable, and clinically benchmarked nursing consultancy in the country, recognized for elevating healthcare standards and nurturing a community of world-class nursing professionals.
              </p>
            </Card>
          </div>

          {/* Values */}
          <div className="values-container">
            <div className="section-header-center">
              <span className="section-badge">Core Pillars</span>
              <h2 className="section-title">The Values That Guide Our Hands & Hearts</h2>
              <p className="section-subtitle">
                At CarePulse, clinical competence is inseparable from sincere human empathy.
              </p>
            </div>

            <div className="values-grid">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <Card key={idx} className="value-card" hoverable>
                    <div className="val-icon-box">
                      <Icon size={24} />
                    </div>
                    <h4>{val.title}</h4>
                    <p>{val.desc}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Importance of Professional Nursing & Commitment */}
      <section className="commitment-section section-padding">
        <div className="container">
          <div className="commitment-layout">
            <div className="commitment-text-col">
              <span className="section-badge">Clinical Rigor</span>
              <h2 className="section-title">The Vital Importance of Skilled Nursing</h2>
              <p className="commitment-lead">
                In acute recovery and chronic ailment management, untrained domestic care often overlooks early clinical red flags such as silent hypoxemia, wound dehiscence, micro-aspiration, or drug interactions.
              </p>
              <div className="commitment-checklist">
                <div className="commit-item">
                  <CheckCircle2 size={20} className="commit-check" />
                  <div>
                    <strong>Doctor-Aligned Medical Protocols:</strong>
                    <span> Our nurses strictly execute primary physician treatment orders, vital logs, and intravenous medication schedules.</span>
                  </div>
                </div>

                <div className="commit-item">
                  <CheckCircle2 size={20} className="commit-check" />
                  <div>
                    <strong>Proactive Early Intervention:</strong>
                    <span> Trained eyes detect subtle physiological changes before they escalate into emergencies requiring ICU re-admission.</span>
                  </div>
                </div>

                <div className="commit-item">
                  <CheckCircle2 size={20} className="commit-check" />
                  <div>
                    <strong>Sterile Technique & Infection Defense:</strong>
                    <span> Strict aseptic protocols for wound management, Foley catheterization, and tracheostomy care protect fragile immune systems.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="commitment-image-col">
              <div className="commit-card-stack">
                <img
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=700&q=80"
                  alt="Doctor and nurse inspecting patient chart"
                  className="commit-image"
                />
                <div className="commitment-quote-box">
                  <p>
                    "Our commitment is simple: Every patient entrusted to our care receives the same uncompromising clinical vigilance and heartfelt warmth as our own family."
                  </p>
                  <span>— Clinical Governing Board, CarePulse</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Nurses Details Section */}
      <section className="about-nurses-section section-padding">
        <div className="container">
          <div className="section-header-center">
            <span className="section-badge">
              <Users size={14} />
              Our Clinical Team
            </span>
            <h2 className="section-title">Our Registered Healthcare Professionals</h2>
            <p className="section-subtitle">
              Meet our team of licensed nursing officers, clinical preceptors, and specialized healthcare providers.
            </p>
          </div>

          <div className="nurses-grid">
            {HEALTHCARE_PROFESSIONALS.map((nurse) => (
              <NurseCard key={nurse.id} nurse={nurse} showFullDescription />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
