import React from 'react';
import { FileEdit, PhoneCall, CheckCircle, UserPlus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './HowItWorks.css';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Submit Your Request',
      description: 'Fill our simple online contact form with patient condition, doctor recommendations, and requested shift timings.',
      icon: FileEdit,
      statusLabel: 'New Request'
    },
    {
      number: '02',
      title: 'Admin Contacts You',
      description: 'Our clinical supervisor calls you within 30 minutes to review diagnosis, assess medical supplies, and understand home setup.',
      icon: PhoneCall,
      statusLabel: 'Contacted'
    },
    {
      number: '03',
      title: 'Confirmation',
      description: 'Once clinical parameters and shift details are finalized, the consultation schedule is officially confirmed.',
      icon: CheckCircle,
      statusLabel: 'Confirmed'
    },
    {
      number: '04',
      title: 'Nurse Assignment',
      description: 'A licensed, credentialed nursing officer matching the specific clinical specialty is allocated and dispatched to your residence.',
      icon: UserPlus,
      statusLabel: 'Assigned to Agent'
    }
  ];

  return (
    <section className="how-it-works-section section-padding">
      <div className="container">
        <div className="section-header-center">
          <span className="section-badge">Streamlined Process</span>
          <h2 className="section-title">How Our Nursing Care Works</h2>
          <p className="section-subtitle">
            From initial enquiry to bedside care, our structured clinical protocol ensures safety, accuracy, and peace of mind at every step.
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="step-card">
                <div className="step-header">
                  <div className="step-number-badge">{step.number}</div>
                  <div className="step-icon-wrap">
                    <Icon size={24} className="step-icon" />
                  </div>
                </div>

                <div className="step-body">
                  <span className="step-status-tag">{step.statusLabel}</span>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="step-arrow-divider" aria-hidden="true">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="how-it-works-cta text-center">
          <p>Ready to arrange skilled nursing for yourself or a family member?</p>
          <Link to="/contact" className="cta-link-btn">
            Begin Your Care Request Now &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
