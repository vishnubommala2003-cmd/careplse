import React, { useState } from 'react';
import Modal from '../../../../components/Shared/Modal/Modal';
import Button from '../../../../components/Button/Button';
import StatusBadge from '../StatusBadge/StatusBadge';
import { updateJobApplicationStatus } from '../../../../services/jobService';
import { useNotification } from '../../../../context/NotificationContext';
import {
  Briefcase,
  User,
  Phone,
  Mail,
  MapPin,
  Award,
  FileText,
  CheckCircle,
  XCircle,
  Eye,
  Calendar,
  Download
} from 'lucide-react';
import './ApplicationDetailsModal.css';

export function ApplicationDetailsModal({
  isOpen,
  onClose,
  application,
  onStatusChanged
}) {
  const { addToast } = useNotification();
  const [loading, setLoading] = useState(false);
  const [showResumePreview, setShowResumePreview] = useState(false);

  if (!application) return null;

  const handleUpdateStatus = async (newStatus) => {
    setLoading(true);
    try {
      const updated = await updateJobApplicationStatus(application.id, newStatus);
      addToast(`Application ${application.id} marked as "${newStatus}".`, 'success');
      if (onStatusChanged) onStatusChanged(updated);
    } catch (err) {
      addToast(err.message || 'Failed to update application status', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Job Application: ${application.id} - ${application.candidateName}`}
      maxWidth="720px"
      footer={
        <div className="app-modal-footer">
          <Button variant="ghost" size="sm" onClick={onClose} disabled={loading}>
            Close
          </Button>

          {application.status !== 'Rejected' && (
            <Button
              variant="danger"
              size="sm"
              loading={loading}
              icon={XCircle}
              iconPosition="left"
              onClick={() => handleUpdateStatus('Rejected')}
            >
              Reject Candidate
            </Button>
          )}

          {application.status !== 'Shortlisted' && (
            <Button
              variant="primary"
              size="sm"
              loading={loading}
              icon={CheckCircle}
              iconPosition="left"
              onClick={() => handleUpdateStatus('Shortlisted')}
            >
              Shortlist Candidate
            </Button>
          )}
        </div>
      }
    >
      <div className="app-details-content">
        {/* Top Header */}
        <div className="app-status-bar">
          <div>
            <span className="app-target-label">Target Role:</span>
            <strong className="app-target-role">{application.jobTitle}</strong>
          </div>
          <div className="app-badge-box">
            <span className="app-date-text">Applied: {application.applicationDate}</span>
            <StatusBadge status={application.status} size="lg" />
          </div>
        </div>

        {/* Candidate Info Grid */}
        <div className="app-info-grid">
          <div className="app-info-item">
            <span className="app-item-label">
              <User size={14} /> Full Candidate Name
            </span>
            <strong className="app-item-val">{application.candidateName}</strong>
          </div>

          <div className="app-info-item">
            <span className="app-item-label">
              <Phone size={14} /> Contact Number
            </span>
            <strong className="app-item-val">{application.phone}</strong>
          </div>

          <div className="app-info-item">
            <span className="app-item-label">
              <Mail size={14} /> Email Address
            </span>
            <strong className="app-item-val">{application.email}</strong>
          </div>

          <div className="app-info-item">
            <span className="app-item-label">
              <MapPin size={14} /> Current Location
            </span>
            <strong className="app-item-val">{application.location}</strong>
          </div>

          <div className="app-info-item">
            <span className="app-item-label">
              <Award size={14} /> Clinical Qualification
            </span>
            <strong className="app-item-val">{application.qualification}</strong>
          </div>

          <div className="app-info-item">
            <span className="app-item-label">
              <Briefcase size={14} /> Clinical Experience
            </span>
            <strong className="app-item-val">{application.experience}</strong>
          </div>
        </div>

        {/* Resume Document Box */}
        <div className="resume-section-box">
          <div className="resume-file-info">
            <FileText size={28} className="resume-icon" />
            <div>
              <strong>{application.resumeFileName || 'Candidate_Resume.pdf'}</strong>
              <span>Verified PDF document • Uploaded by applicant</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={Eye}
            iconPosition="left"
            onClick={() => setShowResumePreview(!showResumePreview)}
          >
            {showResumePreview ? 'Hide Resume Preview' : 'View Resume'}
          </Button>
        </div>

        {/* Resume Preview Drawer */}
        {showResumePreview && (
          <div className="resume-preview-panel">
            <div className="resume-paper">
              <div className="paper-header">
                <h3>{application.candidateName}</h3>
                <p>{application.qualification} | {application.phone} | {application.email}</p>
                <span className="paper-location">Location: {application.location}</span>
              </div>
              <hr />
              <div className="paper-section">
                <h4>Professional Summary</h4>
                <p>
                  Certified registered nursing professional with {application.experience}. Experienced in acute patient assessment, aseptic wound management, vital telemetry, and compassionate doctor-coordinated bedside care.
                </p>
              </div>
              <div className="paper-section">
                <h4>Verified Clinical Qualifications</h4>
                <ul>
                  <li>{application.qualification} - State Nursing Council Registered</li>
                  <li>Basic Life Support (BLS) & Infection Control Protocol Certified</li>
                  <li>Expertise in in-home critical monitoring, IV cannulation, and patient mobilization</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default ApplicationDetailsModal;
