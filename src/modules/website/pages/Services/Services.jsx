import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import Modal from '../../../../components/Shared/Modal/Modal';
import Button from '../../../../components/Button/Button';
import { NURSING_SERVICES, SERVICE_CATEGORIES } from '../../../../services/mockData';
import { Stethoscope, Search, CheckCircle2, PhoneCall, ShieldCheck, ArrowRight } from 'lucide-react';
import './Services.css';

export function Services() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  const filteredServices = NURSING_SERVICES.filter((srv) => {
    const matchesCategory = activeCategory === 'All' || srv.category === activeCategory;
    const matchesSearch =
      srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.fullDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="services-page">
      {/* 1. Services Hero Section */}
      <section className="services-hero-section">
        <div className="container services-hero-content">
          <span className="section-badge">
            <Stethoscope size={14} />
            Comprehensive Clinical Portfolio
          </span>
          <h1 className="services-hero-title">Our Specialized Nursing Services</h1>
          <p className="services-hero-sub">
            From critical ICU respiratory support and post-operative surgical wound healing to compassionate elderly dementia care and neonatal nursing, discover our certified healthcare solutions.
          </p>

          <div className="services-hero-badges">
            <div className="hero-badge-pill">
              <ShieldCheck size={16} />
              <span>Registered Nurses (RN & GNM)</span>
            </div>
            <div className="hero-badge-pill">
              <CheckCircle2 size={16} />
              <span>Doctor Treatment Plan Adherence</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Filter & Search Bar */}
      <section className="services-filter-section">
        <div className="container">
          <div className="filter-controls-card">
            {/* Category Pills */}
            <div className="category-pills">
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${activeCategory === cat ? 'cat-pill-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="search-box-wrap">
              <Search size={18} className="search-box-icon" />
              <input
                type="text"
                placeholder="Search services (e.g. ICU, Wound, Elderly)..."
                className="search-box-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                >
                  &times;
                </button>
              )}
            </div>
          </div>

          <div className="services-count-bar">
            <span>Showing <strong>{filteredServices.length}</strong> specialized nursing services</span>
          </div>

          {/* 3. Services Grid */}
          {filteredServices.length > 0 ? (
            <div className="all-services-grid">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelectService={(srv) => setSelectedService(srv)}
                />
              ))}
            </div>
          ) : (
            <div className="no-services-found">
              <Stethoscope size={44} className="no-found-icon" />
              <h3>No nursing services matched your filter</h3>
              <p>Try resetting the category filter or searching for another clinical keyword.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
              >
                Reset All Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Consultation Banner */}
      <section className="services-consult-banner">
        <div className="container">
          <div className="consult-box">
            <div className="consult-text">
              <h3>Need a Custom Medical Nursing Plan?</h3>
              <p>
                Not sure which service fits your doctor’s discharge summary? Speak directly with our clinical administrator for a free case assessment.
              </p>
            </div>
            <div className="consult-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/book-appointment')}
                icon={ArrowRight}
                iconPosition="right"
              >
                Submit Care Request
              </Button>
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
                Request This Service Now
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

export default Services;
