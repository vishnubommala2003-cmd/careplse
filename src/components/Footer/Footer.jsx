import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, PUBLIC_NAV_LINKS } from '../../app/config/navigation';
import { Activity, Phone, Mail, MapPin, Heart, ShieldCheck } from 'lucide-react';
import './Footer.css';

// Clean SVG Social Icons
function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export function Footer() {
  const featuredServices = [
    'Post-Surgical & Wound Management',
    'ICU & High-Dependency Home Care',
    'Elderly & Geriatric Nursing Care',
    'Palliative & Hospice Support',
    'Pediatric & Neonatal Specialized Care',
    'Infusion & IV Antibiotic Therapy'
  ];

  return (
    <footer className="public-footer">
      <div className="container footer-main">
        <div className="footer-grid">
          {/* Company Column */}
          <div className="footer-col footer-about">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <Activity size={22} />
              </div>
              <div className="footer-logo-text">
                <span className="footer-logo-title">Care<span>Pulse</span></span>
                <span className="footer-logo-sub">Nursing Consultancy</span>
              </div>
            </Link>
            <p className="footer-desc">
              Premier clinical nursing consultancy dedicated to providing certified, compassionate, and doctor-coordinated nursing care at home and across healthcare institutions.
            </p>
            <div className="footer-certification-badge">
              <ShieldCheck size={18} className="badge-icon" />
              <span>NABH & ISO 9001:2015 Compliant Standards</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {PUBLIC_NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/book-appointment">Book Appointment</Link>
              </li>
              <li>
                <Link to="/admin/login">Admin Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Our Services Column */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Nursing Services</h4>
            <ul className="footer-links">
              {featuredServices.map((service, index) => (
                <li key={index}>
                  <Link to="/services">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="footer-col footer-contact-col">
            <h4 className="footer-heading">Contact Information</h4>
            <div className="contact-list">
              <div className="contact-item">
                <Phone size={18} className="contact-icon" />
                <div>
                  <p className="contact-val">{COMPANY_INFO.phone}</p>
                  <span className="contact-note">24/7 Clinical Emergency Line</span>
                </div>
              </div>
              <div className="contact-item">
                <Mail size={18} className="contact-icon" />
                <p className="contact-val">{COMPANY_INFO.email}</p>
              </div>
              <div className="contact-item">
                <MapPin size={18} className="contact-icon" />
                <p className="contact-val">{COMPANY_INFO.address}</p>
              </div>
            </div>

            <div className="footer-socials">
              <span className="social-label">Follow Us:</span>
              <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon size={18} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon size={18} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. Registered Healthcare Consultancy.
          </p>
          <div className="footer-legal-links">
            <span>Patient Privacy Policy</span>
            <span className="divider">•</span>
            <span>Clinical Governance</span>
            <span className="divider">•</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
