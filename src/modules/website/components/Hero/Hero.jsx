import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../../components/Button/Button';
import { ShieldCheck, HeartHandshake, Clock, Award, ArrowRight, Play, UserCheck } from 'lucide-react';
import './Hero.css';

export function Hero() {
  const navigate = useNavigate();
  const [videoError, setVideoError] = useState(false);

  return (
    <section className="hero-section">
      {/* Background Media with overlay */}
      <div className="hero-background-media">
        {!videoError ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="hero-video"
            onError={() => setVideoError(true)}
            poster="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80"
          >
            {/* High quality healthcare video stream */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-doctor-explaining-a-treatment-to-a-patient-41400-large.mp4"
              type="video/mp4"
            />
          </video>
        ) : (
          <div
            className="hero-fallback-image"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1920&q=80')`,
            }}
          />
        )}
        <div className="hero-overlay" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheck size={16} />
            <span>Trusted Healthcare & Nursing Consultancy</span>
          </div>

          <h1 className="hero-title">
            Compassionate, Certified & Dedicated <span>Nursing Care</span> at Your Doorstep
          </h1>

          <p className="hero-description">
            We bridge the gap between clinical excellence and home comfort. From intensive ICU-level home monitoring and post-operative recovery to specialized elderly and palliative nursing, our registered healthcare professionals deliver dignified, doctor-aligned care 24/7.
          </p>

          <div className="hero-cta-group">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/book-appointment')}
              icon={HeartHandshake}
              iconPosition="right"
            >
              Get Nursing Assistance
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/services')}
              className="hero-secondary-btn"
              icon={ArrowRight}
              iconPosition="right"
            >
              Explore Our Services
            </Button>
          </div>

          {/* Key Value Props Pill Row */}
          <div className="hero-trust-indicators">
            <div className="trust-pill">
              <UserCheck size={18} className="trust-icon" />
              <div>
                <strong>100% Verified</strong>
                <span>Registered Nurses</span>
              </div>
            </div>

            <div className="trust-pill">
              <Clock size={18} className="trust-icon" />
              <div>
                <strong>24/7 Rapid</strong>
                <span>Clinical Response</span>
              </div>
            </div>

            <div className="trust-pill">
              <Award size={18} className="trust-icon" />
              <div>
                <strong>NABH Aligned</strong>
                <span>Safety Protocols</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
