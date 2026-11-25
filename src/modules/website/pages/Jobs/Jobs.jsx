import React, { useState, useEffect } from 'react';
import JobCard from '../../components/JobCard/JobCard';
import JobApplicationModal from '../../components/JobApplicationModal/JobApplicationModal';
import Button from '../../../../components/Button/Button';
import { getJobs } from '../../../../services/jobService';
import {
  Briefcase,
  Search,
  MapPin,
  Award,
  Filter,
  CheckCircle2,
  Users,
  Building2,
  ArrowDown
} from 'lucide-react';
import './Jobs.css';

export function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedQualification, setSelectedQualification] = useState('All');

  const fetchJobListings = async () => {
    setLoading(true);
    try {
      const data = await getJobs({
        search,
        location: selectedLocation,
        type: selectedType,
        qualification: selectedQualification,
      });
      setJobs(data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobListings();
  }, [search, selectedLocation, selectedType, selectedQualification]);

  const scrollToJobs = () => {
    const el = document.getElementById('jobs-listing-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="jobs-portal-page">
      {/* 1. Hero Section */}
      <section className="jobs-hero-section">
        <div className="container jobs-hero-content">
          <span className="section-badge">
            <Briefcase size={14} />
            Healthcare Careers
          </span>
          <h1 className="jobs-hero-title">Nursing Career Opportunities</h1>
          <p className="jobs-hero-sub">
            Join a premier network of healthcare providers. We offer rewarding career opportunities across intensive care home units, leading tertiary hospitals, and specialized clinical rehabilitation centers.
          </p>

          <div className="jobs-hero-actions">
            <Button
              variant="primary"
              size="lg"
              onClick={scrollToJobs}
              icon={ArrowDown}
              iconPosition="right"
            >
              Explore Open Jobs
            </Button>
          </div>

          {/* Perks Bar */}
          <div className="jobs-perks-row">
            <div className="perk-item">
              <CheckCircle2 size={16} />
              <span>Competitive Remuneration</span>
            </div>
            <div className="perk-item">
              <CheckCircle2 size={16} />
              <span>Health & Accidental Insurance</span>
            </div>
            <div className="perk-item">
              <CheckCircle2 size={16} />
              <span>Accredited Clinical Training</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Jobs Listing Section with Search & 3 Filters */}
      <section id="jobs-listing-section" className="jobs-main-section section-padding">
        <div className="container">
          {/* Filters Bar */}
          <div className="jobs-filter-panel">
            {/* Search Input */}
            <div className="filter-item-search">
              <label className="filter-label">Search Positions</label>
              <div className="search-input-box">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Job title, specialty, or hospital..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="filter-text-input"
                />
              </div>
            </div>

            {/* Location Filter */}
            <div className="filter-item">
              <label className="filter-label">Location</label>
              <div className="select-box-wrap">
                <MapPin size={16} className="select-icon" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All Locations</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>
            </div>

            {/* Job Type Filter */}
            <div className="filter-item">
              <label className="filter-label">Job Type</label>
              <div className="select-box-wrap">
                <Briefcase size={16} className="select-icon" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All Job Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract / Per-Visit</option>
                </select>
              </div>
            </div>

            {/* Qualification Filter */}
            <div className="filter-item">
              <label className="filter-label">Qualification</label>
              <div className="select-box-wrap">
                <Award size={16} className="select-icon" />
                <select
                  value={selectedQualification}
                  onChange={(e) => setSelectedQualification(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All Qualifications</option>
                  <option value="B.Sc">B.Sc Nursing</option>
                  <option value="GNM">GNM</option>
                  <option value="Wound Care">Specialist / Cert.</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count & Reset */}
          <div className="jobs-meta-header">
            <span>
              Showing <strong>{jobs.length}</strong> active nursing vacancy listings
            </span>
            {(search || selectedLocation !== 'All' || selectedType !== 'All' || selectedQualification !== 'All') && (
              <button
                className="reset-filters-btn"
                onClick={() => {
                  setSearch('');
                  setSelectedLocation('All');
                  setSelectedType('All');
                  setSelectedQualification('All');
                }}
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Job Cards Grid */}
          {loading ? (
            <div className="jobs-loading">Loading career vacancies...</div>
          ) : jobs.length > 0 ? (
            <div className="jobs-cards-grid">
              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onApply={(targetJob) => setSelectedJobForApply(targetJob)}
                />
              ))}
            </div>
          ) : (
            <div className="no-jobs-found">
              <Briefcase size={48} className="no-jobs-icon" />
              <h3>No jobs found matching your criteria</h3>
              <p>Try widening your search terms or clearing your location and type filters.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch('');
                  setSelectedLocation('All');
                  setSelectedType('All');
                  setSelectedQualification('All');
                }}
              >
                Reset All Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Job Application Modal */}
      {selectedJobForApply && (
        <JobApplicationModal
          isOpen={Boolean(selectedJobForApply)}
          onClose={() => setSelectedJobForApply(null)}
          job={selectedJobForApply}
        />
      )}
    </div>
  );
}

export default Jobs;
