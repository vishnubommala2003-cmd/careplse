import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { getActiveBooking } from '../../../../services/bookingService';
import { submitReplacementRequest, getUserReplacements } from '../../../../services/replacementService';
import { useNotification } from '../../../../context/NotificationContext';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import {
  RefreshCw,
  User,
  ShieldCheck,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowLeft,
  FileText,
  Send
} from 'lucide-react';
import './NurseReplacement.css';

export function NurseReplacement() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToast } = useNotification();

  const [activeBooking, setActiveBooking] = useState(null);
  const [loadingBooking, setLoadingBooking] = useState(true);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [myRequests, setMyRequests] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const init = async () => {
      setLoadingBooking(true);
      try {
        // If passed from booking card
        if (location.state?.booking) {
          setActiveBooking(location.state.booking);
        } else {
          const booking = await getActiveBooking();
          setActiveBooking(booking);
        }
        const requests = await getUserReplacements();
        setMyRequests(requests);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingBooking(false);
      }
    };
    init();
  }, [location.state]);

  const validate = () => {
    const errs = {};
    if (!reason.trim()) {
      errs.reason = 'Please provide a clinical or scheduling reason why you need to change your nurse.';
    } else if (reason.trim().length < 15) {
      errs.reason = 'Please give a bit more detail (minimum 15 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!activeBooking) {
      addToast('No active booking found to request replacement for.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitReplacementRequest({
        bookingId: activeBooking.id,
        patientName: activeBooking.patientName,
        patientPhone: activeBooking.patientPhone,
        currentNurseId: activeBooking.nurseId,
        currentNurseName: activeBooking.nurseName,
        currentNursePhoto: activeBooking.nursePhoto,
        serviceName: activeBooking.serviceChosen,
        reason: reason.trim(),
      });

      addToast('Nurse replacement request submitted for administrative review.', 'success');
      setReason('');
      const updated = await getUserReplacements();
      setMyRequests(updated);
    } catch (err) {
      addToast(err.message || 'Failed to submit request', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="nurse-replacement-page section-padding">
      <div className="container">
        <Link to="/profile" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to Profile</span>
        </Link>

        <div className="rep-header-row">
          <div>
            <span className="section-badge">Quality Assurance</span>
            <h1>Request for Nurse Replacement</h1>
            <p>
              If your patient care needs change or you require a nurse with different shift availability or clinical specialization, submit an official replacement request.
            </p>
          </div>
        </div>

        <div className="rep-layout-grid">
          {/* Main Replacement Form Card */}
          <Card className="rep-form-card">
            <h3>Nurse Replacement Request Form</h3>
            <p className="card-subtext">
              All requests are reviewed by our Chief Clinical Supervisor before an alternate certified nurse is assigned.
            </p>

            {loadingBooking ? (
              <div className="rep-loading">Loading active booking details...</div>
            ) : activeBooking ? (
              <form onSubmit={handleSubmit} className="replacement-form">
                {/* Current Assigned Nurse Details (Read-only) */}
                <div className="current-nurse-preview-box">
                  <div className="nurse-preview-top">
                    <img
                      src={activeBooking.nursePhoto}
                      alt={activeBooking.nurseName}
                      className="current-nurse-img"
                    />
                    <div className="current-nurse-info">
                      <span className="nurse-tag">Currently Assigned Nurse</span>
                      <h4>{activeBooking.nurseName}</h4>
                      <p>Service: <strong>{activeBooking.serviceChosen}</strong></p>
                      <small>Booking Ref: {activeBooking.id} • {activeBooking.treatmentTime}</small>
                    </div>
                  </div>
                </div>

                {/* Field 1: Current Nurse Name (Read-only as required) */}
                <div className="form-group">
                  <label>Current Assigned Nurse Name</label>
                  <input
                    type="text"
                    value={activeBooking.nurseName}
                    readOnly
                    className="form-input-readonly"
                    title="Assigned nurse from active booking (read-only)"
                  />
                  <small className="help-text">This field is automatically tied to your active booking.</small>
                </div>

                {/* Field 2: Why Need to Change (Required Textarea) */}
                <div className="form-group">
                  <label htmlFor="reasonText">Why Do You Need to Change? *</label>
                  <textarea
                    id="reasonText"
                    rows="4"
                    placeholder="Explain why you require a replacement (e.g. Schedule mismatch, patient preference, language preference, specialized equipment expertise needed)..."
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                      if (errors.reason) setErrors({});
                    }}
                    className={`form-textarea ${errors.reason ? 'field-error' : ''}`}
                  />
                  {errors.reason && <span className="error-text">{errors.reason}</span>}
                </div>

                <div className="form-actions-bar">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={submitting}
                    icon={Send}
                    iconPosition="right"
                  >
                    Submit Replacement Request
                  </Button>
                </div>
              </form>
            ) : (
              <div className="no-active-booking">
                <AlertCircle size={32} className="alert-icon" />
                <h4>No Active Bookings Available</h4>
                <p>You need to have an active nursing service booking to request a nurse replacement.</p>
                <Button variant="outline" size="sm" onClick={() => navigate('/services')}>
                  View Nursing Services
                </Button>
              </div>
            )}
          </Card>

          {/* Status Tracker Column */}
          <div className="rep-status-tracker-col">
            <Card className="rep-tracker-card">
              <h4>My Replacement Requests</h4>
              <p className="tracker-sub">Track the administrative review status of submitted replacement tickets.</p>

              <div className="requests-timeline-list">
                {myRequests.length > 0 ? (
                  myRequests.map((req) => (
                    <div key={req.id} className="req-history-item">
                      <div className="req-header-line">
                        <strong>{req.id}</strong>
                        <span className={`req-badge badge-${req.status.toLowerCase().replace(/\s+/g, '-')}`}>
                          {req.status}
                        </span>
                      </div>
                      <span className="req-target-nurse">Current: {req.currentNurseName}</span>
                      <p className="req-reason-snippet">"{req.reason}"</p>
                      <div className="req-meta-footer">
                        <span>Submitted: {req.requestDate}</span>
                        {req.adminNotes && (
                          <div className="req-admin-note">
                            <strong>Admin Note:</strong> {req.adminNotes}
                          </div>
                        )}
                        {req.replacementNurse && (
                          <div className="req-replacement-allocated">
                            <CheckCircle2 size={14} /> New Assigned: <strong>{req.replacementNurse.name}</strong>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-tracker">
                    <p>No replacement requests submitted yet.</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Protocol Notice */}
            <div className="rep-notice-box">
              <ShieldCheck size={22} className="notice-icon" />
              <div>
                <strong>Clinical Continuity Guarantee</strong>
                <p>
                  Your current nurse will continue vital care until the administrative board formally approves and coordinates the handoff to your replacement nurse.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NurseReplacement;
