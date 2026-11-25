import React from 'react';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import { Building2, MapPin, Clock, Award, Briefcase, IndianRupee, Send } from 'lucide-react';
import './JobCard.css';

export function JobCard({ job, onApply }) {
  return (
    <Card className="job-card" hoverable>
      <div className="job-card-header">
        <div>
          <span className="job-type-badge">{job.type}</span>
          <h3 className="job-title">{job.title}</h3>
          <div className="job-org-row">
            <Building2 size={16} className="job-meta-icon" />
            <span className="job-org">{job.organization}</span>
          </div>
        </div>
      </div>

      <div className="job-meta-grid">
        <div className="job-meta-item">
          <MapPin size={15} className="job-meta-icon" />
          <span>{job.location}</span>
        </div>
        <div className="job-meta-item">
          <Award size={15} className="job-meta-icon" />
          <span>{job.qualification}</span>
        </div>
        <div className="job-meta-item">
          <Briefcase size={15} className="job-meta-icon" />
          <span>{job.experience}</span>
        </div>
        {job.salary && (
          <div className="job-meta-item job-salary-item">
            <IndianRupee size={15} className="job-meta-icon" />
            <span>{job.salary}</span>
          </div>
        )}
      </div>

      <p className="job-description">{job.description}</p>

      <div className="job-card-footer">
        <span className="job-posted-date">Posted on: {job.postedDate}</span>
        <Button
          variant="primary"
          size="sm"
          onClick={() => onApply(job)}
          icon={Send}
          iconPosition="right"
        >
          Apply Now
        </Button>
      </div>
    </Card>
  );
}

export default JobCard;
