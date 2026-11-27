import React from 'react';
import { HeartHandshake, ShieldCheck, Award, Clock } from 'lucide-react';
import './AboutCorePillars.css';

const CORE_VALUES = [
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

/** 3. Core Pillars — intro on the left, 2×2 value cards on the right. */
export function AboutCorePillars() {
  return (
    <section className="cp-section section-padding" aria-labelledby="cp-title">
      <div className="container">
        <div className="cp">
          <div className="cp-intro">
            <span className="cp-badge">Core Pillars</span>
            <h2 id="cp-title" className="cp-title">
              The Values That Guide Our <span>Hands &amp; Hearts</span>
            </h2>
            <p className="cp-sub">
              At CarePulse, clinical competence is inseparable from sincere human empathy.
            </p>
            <ol className="cp-index" aria-label="Our four pillars">
              {CORE_VALUES.map((val, i) => (
                <li key={val.title}>
                  <span>0{i + 1}</span>
                  {val.title}
                </li>
              ))}
            </ol>
          </div>

          <ul className="cp-grid">
            {CORE_VALUES.map((val, i) => {
              const Icon = val.icon;
              // checkerboard: 1 & 4 teal, 2 & 3 blue
              const tone = i === 0 || i === 3 ? 'teal' : 'blue';
              return (
                <li key={val.title} className={`cp-card cp-card--${tone}`}>
                  <div className="cp-card-top">
                    <span className="cp-icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="cp-card-title">{val.title}</h3>
                  <p className="cp-card-text">{val.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutCorePillars;
