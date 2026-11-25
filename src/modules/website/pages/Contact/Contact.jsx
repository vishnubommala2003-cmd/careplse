import React from 'react';
import { COMPANY_INFO } from '../../../../app/config/navigation';
import Card from '../../../../components/Shared/Card/Card';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Compass,
  PhoneCall,
  ExternalLink,
  ShieldCheck,
  Building,
  HeartHandshake
} from 'lucide-react';
import './Contact.css';

export function Contact() {
  const phoneCallUrl = `tel:${COMPANY_INFO.phoneRaw || '+9102228549900'}`;
  const emergencyCallUrl = `tel:${COMPANY_INFO.emergencyPhoneRaw || '+919845011999'}`;
  const emailMailtoUrl = `mailto:${COMPANY_INFO.email}`;
  const directionsUrl = COMPANY_INFO.directionsUrl || 'https://www.google.com/maps/search/?api=1&query=Medical+Horizon+Towers+Bandra+Kurla+Complex+Mumbai';
  const mapEmbedUrl = COMPANY_INFO.mapEmbedUrl || 'https://maps.google.com/maps?q=Bandra%20Kurla%20Complex%2C%20Mumbai&t=&z=14&ie=UTF8&iwloc=&output=embed';

  return (
    <div className="contact-page">
      {/* 1. Contact Hero Section */}
      <section className="contact-hero-section">
        <div className="container text-center">
          <span className="section-badge">
            <HeartHandshake size={14} />
            Dedicated Clinical Assistance
          </span>
          <h1 className="contact-hero-title">Get in Touch</h1>
          <p className="contact-hero-sub">
            Have questions about our nursing care services? Our team is here to help you find the right care and provide the information you need.
          </p>
        </div>
      </section>

      {/* 2. Contact Information Cards */}
      <section className="contact-cards-section section-padding">
        <div className="container">
          <div className="contact-cards-grid">
            {/* Card 1: Phone Number */}
            <Card className="contact-info-card" hoverable>
              <div className="card-top-icon-box icon-phone">
                <Phone size={26} />
              </div>
              <h3 className="card-info-title">Phone Number</h3>
              <p className="card-info-desc">
                Speak directly with our clinical coordinators for immediate inquiries and nursing consultations.
              </p>
              <div className="card-primary-value">
                <strong>{COMPANY_INFO.phone}</strong>
              </div>
              <p className="card-sub-note">
                Emergency Dispatch: <strong>{COMPANY_INFO.emergencyPhone}</strong>
              </p>
              <div className="card-action-wrap">
                <a
                  href={phoneCallUrl}
                  className="contact-action-btn call-now-btn"
                  aria-label="Call CarePulse consultancy phone number"
                >
                  <PhoneCall size={16} />
                  <span>Call Now</span>
                </a>
              </div>
            </Card>

            {/* Card 2: Email Address */}
            <Card className="contact-info-card" hoverable>
              <div className="card-top-icon-box icon-email">
                <Mail size={26} />
              </div>
              <h3 className="card-info-title">Email Address</h3>
              <p className="card-info-desc">
                Send us your clinical inquiries, medical prescriptions, or institutional partnership requests.
              </p>
              <div className="card-primary-value">
                <strong>{COMPANY_INFO.email}</strong>
              </div>
              <p className="card-sub-note">
                Response time: Within 15-30 minutes
              </p>
              <div className="card-action-wrap">
                <a
                  href={emailMailtoUrl}
                  className="contact-action-btn send-email-btn"
                  aria-label="Send email to CarePulse nursing care"
                >
                  <Mail size={16} />
                  <span>Send Email</span>
                </a>
              </div>
            </Card>

            {/* Card 3: Office Address */}
            <Card className="contact-info-card" hoverable>
              <div className="card-top-icon-box icon-address">
                <MapPin size={26} />
              </div>
              <h3 className="card-info-title">Office Address</h3>
              <p className="card-info-desc">
                Consultancy Headquarters & Registered Nursing Operations Management Center.
              </p>
              <div className="card-primary-value address-value">
                <strong>{COMPANY_INFO.address}</strong>
              </div>
              <p className="card-sub-note">
                Level 4 • Patient & Attendant Reception
              </p>
              <div className="card-action-wrap">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-action-btn directions-btn"
                  aria-label="Get directions to CarePulse office address in Google Maps"
                >
                  <Compass size={16} />
                  <span>Get Directions</span>
                </a>
              </div>
            </Card>

            {/* Card 4: Business Hours */}
            <Card className="contact-info-card" hoverable>
              <div className="card-top-icon-box icon-clock">
                <Clock size={26} />
              </div>
              <h3 className="card-info-title">Business Hours</h3>
              <p className="card-info-desc">
                Round-the-clock emergency medical response and flexible shift coverage.
              </p>
              <div className="card-primary-value">
                <strong className="text-highlight">24 Hours / 7 Days a Week</strong>
              </div>
              <p className="card-sub-note">
                {COMPANY_INFO.hours}
              </p>
              <div className="business-hours-badge">
                <ShieldCheck size={16} />
                <span>Active 24/7 Shift Rotations</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Google Maps / Find Us Section */}
      <section className="contact-maps-section">
        <div className="container">
          <div className="maps-section-header text-center">
            <span className="section-badge">
              <Building size={14} />
              Headquarters Location
            </span>
            <h2 className="section-title">Find Us</h2>
            <p className="section-subtitle">
              Locate our operations center in Bandra Kurla Complex, Mumbai. We welcome scheduled family meetings and in-person consultations.
            </p>
          </div>

          <div className="maps-wrapper-card">
            <div className="responsive-map-embed">
              <iframe
                title="CarePulse Nursing Consultancy Office Location"
                src={mapEmbedUrl}
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* 4. Get Directions Bar */}
            <div className="map-directions-bar">
              <div className="location-summary">
                <MapPin size={22} className="map-pin-highlight" />
                <div>
                  <strong>{COMPANY_INFO.address}</strong>
                  <span>Medical Horizon Towers, BKC, Mumbai - 400051</span>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-directions-btn"
                aria-label="Open location in Google Maps"
              >
                <Compass size={18} />
                <span>Get Directions</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
