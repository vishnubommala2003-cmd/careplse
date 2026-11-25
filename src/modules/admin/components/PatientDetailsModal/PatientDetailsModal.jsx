import React, { useState } from 'react';
import Modal from '../../../../components/Shared/Modal/Modal';
import Button from '../../../../components/Button/Button';
import StatusBadge from '../StatusBadge/StatusBadge';
import PaymentStatusBadge from '../PaymentStatusBadge/PaymentStatusBadge';
import AdminPaymentCard from '../AdminPaymentCard/AdminPaymentCard';
import {
  acceptPatientRequest,
  rejectPatientRequest,
  updatePatientStatus
} from '../../../../services/patientService';
import { useNotification } from '../../../../context/NotificationContext';
import {
  User,
  Phone,
  MapPin,
  Calendar,
  Clock,
  FileText,
  ShieldCheck,
  CheckCircle,
  XCircle,
  PhoneCall,
  UserCheck,
  History,
  AlertCircle,
  CreditCard,
  HeartPulse,
  Receipt
} from 'lucide-react';
import './PatientDetailsModal.css';

export function PatientDetailsModal({
  isOpen,
  onClose,
  patient,
  onOpenAssignModal,
  onPatientUpdated
}) {
  const { addToast } = useNotification();
  const [adminNoteInput, setAdminNoteInput] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  // Reject Dialog state
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  // Accept Confirmation state
  const [showAcceptConfirm, setShowAcceptConfirm] = useState(false);

  if (!patient) return null;

  const isPending = patient.status === 'Pending Approval' || patient.status === 'New Request';
  const isAccepted = patient.status === 'Accepted' || patient.requestStatus === 'Accepted';
  const isRejected = patient.status === 'Rejected' || patient.requestStatus === 'Rejected';
  const isPaid = patient.paymentStatus === 'Payment Successful';
  const isAssigned = patient.status === 'Nurse Assigned' || patient.status === 'Assigned to Agent';

  const handleAccept = async () => {
    setActionLoading(true);
    try {
      const updated = await acceptPatientRequest(
        patient.id,
        adminNoteInput.trim() || 'Care request accepted by Clinical Administrator. Payment pending.'
      );
      addToast(`Patient Request ${patient.id} has been Accepted!`, 'success');
      setShowAcceptConfirm(false);
      if (onPatientUpdated) onPatientUpdated(updated);
    } catch (err) {
      addToast(err.message || 'Failed to accept request', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    setActionLoading(true);
    try {
      const updated = await rejectPatientRequest(patient.id, rejectionReason.trim());
      addToast(`Patient Request ${patient.id} has been Rejected.`, 'info');
      setShowRejectModal(false);
      if (onPatientUpdated) onPatientUpdated(updated);
    } catch (err) {
      addToast(err.message || 'Failed to reject request', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen && !showRejectModal && !showAcceptConfirm}
        onClose={onClose}
        title={`Patient Record: ${patient.id} - ${patient.patientName}`}
        maxWidth="820px"
        footer={
          <div className="patient-modal-footer">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>

            {/* Accept / Reject actions when Pending Approval */}
            {isPending && (
              <>
                <Button
                  variant="danger"
                  size="sm"
                  icon={XCircle}
                  iconPosition="left"
                  onClick={() => setShowRejectModal(true)}
                  disabled={actionLoading}
                >
                  Reject Request
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={CheckCircle}
                  iconPosition="left"
                  onClick={() => setShowAcceptConfirm(true)}
                  disabled={actionLoading}
                >
                  Accept Request
                </Button>
              </>
            )}

            {/* Assign Nurse action — ONLY enabled after payment is successful */}
            {(isAccepted || patient.status === 'Payment Pending' || patient.status === 'Payment Successful') && !isAssigned && (
              <Button
                variant={isPaid ? 'primary' : 'outline'}
                size="sm"
                icon={UserCheck}
                iconPosition="left"
                disabled={!isPaid}
                onClick={() => {
                  onClose();
                  onOpenAssignModal(patient);
                }}
                title={isPaid ? 'Assign Registered Nurse' : 'Payment required before assigning nurse'}
              >
                {isPaid ? 'Assign Nurse' : 'Assign Nurse (Locked)'}
              </Button>
            )}

            {/* Reassign Nurse */}
            {isAssigned && (
              <Button
                variant="outline"
                size="sm"
                icon={UserCheck}
                iconPosition="left"
                onClick={() => {
                  onClose();
                  onOpenAssignModal(patient);
                }}
              >
                Reassign Nurse
              </Button>
            )}
          </div>
        }
      >
        <div className="patient-details-view">
          {/* Quick Section Tabs */}
          <div className="modal-quick-tabs">
            <span className="quick-tab-item">1. Patient Info</span>
            <span className="quick-tab-item">2. Request Details</span>
            <span className="quick-tab-item">3. Request Status</span>
            <span className="quick-tab-item tab-highlight">4. Payment Details / Send Payment</span>
          </div>

          {/* SECTION 1: Patient Information */}
          <div className="detail-section-block">
            <h4 className="section-block-title">
              <User size={18} /> 1. Patient Information
            </h4>
            <div className="patient-data-grid">
              <div className="data-box">
                <span className="data-label"><User size={14} /> Patient Full Name</span>
                <strong className="data-value">{patient.patientName}</strong>
              </div>

              <div className="data-box">
                <span className="data-label"><Phone size={14} /> Phone Contact</span>
                <strong className="data-value">{patient.phone}</strong>
              </div>

              <div className="data-box data-box-full">
                <span className="data-label"><MapPin size={14} /> Residence Address</span>
                <p className="data-value-text">{patient.address}</p>
              </div>
            </div>
          </div>

          {/* SECTION 2: Request Details */}
          <div className="detail-section-block">
            <h4 className="section-block-title">
              <FileText size={18} /> 2. Request Details
            </h4>
            <div className="patient-data-grid">
              <div className="data-box">
                <span className="data-label"><HeartPulse size={14} /> Care Purpose / Service</span>
                <strong className="data-value text-primary">{patient.purpose}</strong>
              </div>

              <div className="data-box">
                <span className="data-label"><Clock size={14} /> Treatment Time / Shift</span>
                <strong className="data-value">{patient.treatmentTime}</strong>
              </div>

              <div className="data-box">
                <span className="data-label"><Calendar size={14} /> Request Submission Date</span>
                <span className="data-value">{patient.requestDate}</span>
              </div>

              <div className="data-box">
                <span className="data-label"><ShieldCheck size={14} /> Assigned Clinical Nurse</span>
                <span className="data-value font-medium">
                  {patient.assignedAgent ? patient.assignedAgent.name : 'Not yet assigned'}
                </span>
              </div>

              <div className="data-box data-box-full">
                <span className="data-label"><FileText size={14} /> Clinical Description & Medical Details</span>
                <p className="data-value-text clinical-desc-text">{patient.description}</p>
              </div>
            </div>

            {/* Assigned Agent Card if Assigned */}
            {patient.assignedAgent && (
              <div className="assigned-agent-highlight">
                <UserCheck size={24} className="assigned-icon" />
                <div className="assigned-text">
                  <strong>Assigned Clinical Nurse: {patient.assignedAgent.name}</strong>
                  <p>
                    Agent ID: {patient.assignedAgent.agentId || 'CP-AGT-01'} • Specialization: {patient.assignedAgent.specialization || 'Clinical Nursing'} • Phone: {patient.assignedAgent.phone}
                  </p>
                  <small>Assigned on: {patient.assignedAgent.assignedAt}</small>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 3: Request Status */}
          <div className="detail-section-block">
            <h4 className="section-block-title">
              <Clock size={18} /> 3. Request Status
            </h4>
            <div className="patient-status-banner">
              <div className="patient-main-id">
                <span className="p-id-label">Registration ID:</span>
                <strong className="p-id-val">{patient.id}</strong>
              </div>
              <div className="patient-status-wrap">
                <span className="status-label-caption">Request Status:</span>
                <StatusBadge status={patient.status} size="lg" />
              </div>
              <div className="patient-status-wrap">
                <span className="status-label-caption">Payment Status:</span>
                <PaymentStatusBadge status={patient.paymentStatus} size="md" />
              </div>
            </div>

            {/* Quick Action Prompt if Pending Approval */}
            {isPending && (
              <div className="status-action-box">
                <div className="status-action-text">
                  <strong>Pending Clinical Review:</strong>
                  <span> Review the patient information above. Click Accept Request to approve and enable the payment section.</span>
                </div>
                <div className="status-action-btns">
                  <Button
                    variant="danger"
                    size="sm"
                    icon={XCircle}
                    onClick={() => setShowRejectModal(true)}
                    disabled={actionLoading}
                  >
                    Reject Request
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={CheckCircle}
                    onClick={() => setShowAcceptConfirm(true)}
                    disabled={actionLoading}
                  >
                    Accept Request
                  </Button>
                </div>
              </div>
            )}

            {/* Rejection Alert */}
            {isRejected && (
              <div className="rejection-alert-banner" role="alert">
                <XCircle size={22} className="alert-x-icon" />
                <div>
                  <strong>Nursing Service Request Rejected</strong>
                  <p>
                    <strong>Reason:</strong> {patient.rejectionReason || 'Clinical requirements could not be accommodated.'}
                  </p>
                  <small>Rejected on: {patient.rejectedDate || 'Recently'}</small>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 4: Payment Details / Send Payment */}
          <div className="detail-section-block payment-section-container">
            <AdminPaymentCard
              patient={patient}
              onPaymentSent={(updated) => {
                if (onPatientUpdated) onPatientUpdated(updated);
              }}
            />
          </div>

          {/* Admin Notes Section */}
          <div className="admin-notes-section">
            <h4 className="section-mini-heading">Administrative Clinical Notes</h4>
            {patient.adminNotes && (
              <div className="existing-notes-box">
                <p>{patient.adminNotes}</p>
              </div>
            )}
            <div className="note-input-row">
              <input
                type="text"
                placeholder="Add supervisor notes (e.g., Doctor verified, oxygen cylinder required)..."
                value={adminNoteInput}
                onChange={(e) => setAdminNoteInput(e.target.value)}
                className="note-input"
              />
            </div>
          </div>

          {/* Workflow Progression History */}
          <div className="history-section">
            <h4 className="section-mini-heading">
              <History size={16} /> Audit & Workflow Progression Log
            </h4>
            <div className="history-timeline">
              {patient.history && patient.history.length > 0 ? (
                patient.history.map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-marker" />
                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <span className="timeline-date">{item.date}</span>
                        <span className="timeline-actor">by {item.actor}</span>
                      </div>
                      <p className="timeline-action">{item.action}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-history-text">No audit entries logged.</p>
              )}
            </div>
          </div>
        </div>
      </Modal>

      {/* Accept Confirmation Dialog */}
      <Modal
        isOpen={showAcceptConfirm}
        onClose={() => setShowAcceptConfirm(false)}
        title={`Accept Care Request: ${patient.id}`}
        maxWidth="500px"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setShowAcceptConfirm(false)} disabled={actionLoading}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={actionLoading} icon={CheckCircle} onClick={handleAccept}>
              Confirm Acceptance
            </Button>
          </>
        }
      >
        <div className="accept-dialog-content">
          <p>
            Are you sure you want to accept the nursing care request for <strong>{patient.patientName}</strong>?
          </p>
          <p className="dialog-hint">
            The status will update to <strong>Accepted</strong> in the User Portal, and the Payment Request section will be unlocked for this request.
          </p>
        </div>
      </Modal>

      {/* Reject Dialog with Reason */}
      <Modal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title={`Reject Care Request: ${patient.id}`}
        maxWidth="520px"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setShowRejectModal(false)} disabled={actionLoading}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" loading={actionLoading} icon={XCircle} onClick={handleReject}>
              Confirm Rejection
            </Button>
          </>
        }
      >
        <div className="reject-dialog-content">
          <p>
            Please provide a clinical or administrative reason for rejecting <strong>{patient.patientName}</strong>'s request:
          </p>
          <div className="form-group">
            <label className="field-label">Rejection Reason (Optional)</label>
            <textarea
              rows="3"
              placeholder="Optional: enter clinical reason (e.g. Out of coverage area, specialized ICU equipment unavailable)..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="reject-textarea"
            />
          </div>
          <p className="dialog-hint text-danger">
            This reason will be visible to the user in their portal. Rejected requests cannot proceed to payment or nurse assignment.
          </p>
        </div>
      </Modal>
    </>
  );
}

export default PatientDetailsModal;
