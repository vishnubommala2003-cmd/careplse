import React from 'react';
import Card from '../../../../components/Shared/Card/Card';
import { Award, ShieldCheck, HeartPulse, HeadphonesIcon, Stethoscope, CheckCircle2 } from 'lucide-react';
import './WhyChooseUs.css';

export function WhyChooseUs() {
  const points = [
    {
      icon: Award,
      title: 'Professional Nurses',
      description: 'Every nursing officer undergoes rigorous credential verification, background screening, and clinical competency training in hospital ICU and home care procedures.',
      highlights: ['State Nursing Council Verified', 'ACLS/BLS Certified Staff', 'Continuous Medical Education']
    },
    {
      icon: ShieldCheck,
      title: 'Reliable Nursing Assistance',
      description: 'Punctual, dependable 12-hour and 24-hour shift coverage with backup emergency replacements to ensure continuous, uninterrupted clinical patient care.',
      highlights: ['Guaranteed Shift Attendance', 'Rapid Emergency Replacement', 'Sterile Medical Equipment Kit']
    },
    {
      icon: HeartPulse,
      title: 'Patient-Focused Care',
      description: 'Custom care plans designed around each patient’s medical diagnosis, doctor’s prescription, psychological comfort, and daily living requirements.',
      highlights: ['Tailored Care Protocols', 'Daily Vital Telemetry Logs', 'Family Counseling & Updates']
    },
    {
      icon: HeadphonesIcon,
      title: 'Dedicated Support',
      description: '24/7 Clinical Care Coordination Desk managed by senior nursing supervisors who liaise with your primary physician to adjust treatments as healing progresses.',
      highlights: ['24/7 Escalation Hotline', 'Physician Prescription Sync', 'Regular Quality Audits']
    }
  ];

  return (
    <section className="why-choose-us-section section-padding">
      <div className="container">
        <div className="section-header-center">
          <span className="section-badge">
            <Stethoscope size={14} />
            Why Choose CarePulse
          </span>
          <h2 className="section-title">Setting the Benchmark in Clinical Nursing</h2>
          <p className="section-subtitle">
            We combine hospital-level clinical proficiency with empathetic personal care to provide your loved ones the safest healing environment at home.
          </p>
        </div>

        <div className="why-grid">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <Card key={index} className="why-card" hoverable>
                <div className="why-icon-wrap">
                  <Icon size={28} className="why-icon" />
                </div>
                <h3 className="why-card-title">{point.title}</h3>
                <p className="why-card-desc">{point.description}</p>
                <ul className="why-highlights">
                  {point.highlights.map((h, i) => (
                    <li key={i}>
                      <CheckCircle2 size={16} className="h-check-icon" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
