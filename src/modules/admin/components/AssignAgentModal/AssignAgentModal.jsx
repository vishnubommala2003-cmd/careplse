import React, { useState, useEffect } from 'react';
import Modal from '../../../../components/Shared/Modal/Modal';
import Button from '../../../../components/Button/Button';
import PaymentStatusBadge from '../PaymentStatusBadge/PaymentStatusBadge';
import { getAvailableAgents, assignAgentToPatient } from '../../../../services/patientService';
import { useNotification } from '../../../../context/NotificationContext';
import {
  UserCheck,
  Award,
  Phone,
  Clock,
  Star,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  CreditCard,
  User,
  HeartPulse
} from 'lucide-react';
import './AssignAgentModal.css';

export function AssignAgentModal({
  isOpen,
  onClose,
  patient,
  onAssignmentComplete
}) {
  const { addToast } = useNotification();
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const isPaymentPaid = patient?.paymentStatus === 'Payment Successful';

  useEffect(() => {
    if (isOpen) {
      setShowConfirmDialog(false);
      const loadAgents = async () => {
        setFetchLoading(true);
        try {
          const list = await getAvailableAgents();
          setAgents(list);
          if (patient?.assignedAgent) {
            const found = list.find((a) => a.id === patient.assignedAgent.id);
            if (found) setSelectedAgent(found);
          } else if (list.length > 0) {
            setSelectedAgent(list[0]);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setFetchLoading(false);
        }
      };
      loadAgents();
    }
  }, [isOpen, patient]);

  const handleConfirmAssignment = async () => {
    if (!isPaymentPaid) {
      addToast('Cannot assign nurse: Payment has not been completed by patient.', 'error');
      return;
    }

    if (!selectedAgent) {
      addToast('Please select a registered nurse from the roster.', 'warning');
      return;
    }

    setLoading(true);
    try {
      const updated = await assignAgentToPatient(patient.id, selectedAgent);
      addToast(`Nurse ${selectedAgent.name} assigned to patient ${patient.id}. Status updated to "Nurse Assigned"!`, 'success');
      if (onAssignmentComplete) onAssignmentComplete(updated);
      setShowConfirmDialog(false);
      onClose();
    } catch (err) {
      addToast(err.message || 'Failed to assign nurse.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen && !showConfirmDialog}
        onClose={onClose}
        title={`Nurse Assignment — ${patient?.id}`}
        maxWidth="740px"
        footer={
          <div className="assign-modal-footer">
            <Button variant="ghost" size="sm" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              loading={loading}
              icon={UserCheck}
              iconPosition="left"
              onClick={() => setShowConfirmDialog(true)}
              disabled={!selectedAgent || !isPaymentPaid}
            >
              Assign Nurse
            </Button>
          </div>
        }
      >
        <div className="assign-modal-content">
          {/* Patient & Payment Overview Card */}
          <div className="assign-patient-meta-card">
            <div className="meta-col">
              <span className="meta-lbl">Patient Name:</span>
              <strong className="meta-val">{patient?.patientName}</strong>
            </div>
            <div className="meta-col">
              <span className="meta-lbl">Request ID:</span>
              <strong className="meta-val monospace">{patient?.id}</strong>
            </div>
            <div className="meta-col">
              <span className="meta-lbl">Service:</span>
              <span className="meta-val text-primary">{patient?.purpose}</span>
            </div>
            <div className="meta-col">
              <span className="meta-lbl">Payment Status:</span>
              <PaymentStatusBadge status={patient?.paymentStatus} size="sm" />
            </div>
            <div className="meta-col">
              <span className="meta-lbl">Payment Amount:</span>
              <strong className="meta-val text-green">{patient?.paymentAmount || 'N/A'}</strong>
            </div>
            <div className="meta-col">
              <span className="meta-lbl">Assignment Status:</span>
              <span className="assignment-status-tag">
                {patient?.assignmentStatus || (patient?.assignedAgent ? 'Nurse Assigned' : 'Not Assigned')}
              </span>
            </div>
          </div>

          {/* Payment Check Alert */}
          {!isPaymentPaid ? (
            <div className="assign-payment-warning" role="alert">
              <AlertCircle size={20} className="warning-icon" />
              <div>
                <strong>Payment Verification Required Before Assignment</strong>
                <p>
                  A registered nurse can only be assigned after the patient's payment is verified as{' '}
                  <span className="highlight-tag">Payment Successful</span>. Current payment status is{' '}
                  <em>{patient?.paymentStatus || 'Not Initiated'}</em>.
                </p>
              </div>
            </div>
          ) : (
            <div className="assign-payment-cleared">
              <CheckCircle2 size={18} className="check-icon" />
              <span>
                Payment of <strong>{patient?.paymentAmount}</strong> verified (Txn: {patient?.transactionId || 'TXN-VERIFIED'}). Ready for nurse assignment.
              </span>
            </div>
          )}

          <h4 className="available-agents-title">Select Certified Healthcare Nurse</h4>

          {fetchLoading ? (
            <div className="agents-loading">Loading registered nurse roster...</div>
          ) : (
            <div className="agent-cards-list">
              {agents.map((agent) => {
                const isSelected = selectedAgent?.id === agent.id;
                return (
                  <div
                    key={agent.id}
                    className={`agent-select-card ${isSelected ? 'agent-selected' : ''}`}
                    onClick={() => setSelectedAgent(agent)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="agent-select-radio">
                      <div className={`custom-radio ${isSelected ? 'radio-checked' : ''}`} />
                    </div>

                    <div className="agent-card-info">
                      <div className="agent-top-line">
                        <strong className="agent-name">{agent.name}</strong>
                        <span className="agent-code">{agent.agentId}</span>
                      </div>

                      <div className="agent-meta-row">
                        <span className="agent-meta-tag">
                          <Award size={13} /> {agent.qualification}
                        </span>
                        <span className="agent-meta-tag">
                          <ShieldCheck size={13} /> {agent.specialization}
                        </span>
                        <span className="agent-meta-tag rating-tag">
                          <Star size={13} /> {agent.rating}
                        </span>
                      </div>

                      <div className="agent-shift-detail">
                        <Clock size={13} /> Shift: {agent.shiftPreference} • Experience: {agent.experience || '5 Years'} • Phone: {agent.phone}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {selectedAgent && isPaymentPaid && (
            <div className="selected-summary-box">
              <CheckCircle2 size={18} className="summary-icon" />
              <div>
                <strong>Selected Nurse: {selectedAgent.name}</strong>
                <p>
                  Upon assignment confirmation, this patient and service record will synchronize with {selectedAgent.name}'s Nurse Dashboard.
                </p>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Confirmation Dialog */}
      <Modal
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        title="Confirm Nurse Assignment"
        maxWidth="500px"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setShowConfirmDialog(false)} disabled={loading}>
              Back
            </Button>
            <Button
              variant="primary"
              size="sm"
              loading={loading}
              icon={UserCheck}
              onClick={handleConfirmAssignment}
            >
              Confirm & Deploy Nurse
            </Button>
          </>
        }
      >
        <div className="confirm-dialog-content">
          <p>Please confirm deployment details:</p>
          <ul className="confirm-list">
            <li>
              <strong>Patient:</strong> {patient?.patientName} ({patient?.id})
            </li>
            <li>
              <strong>Assigned Nurse:</strong> {selectedAgent?.name} ({selectedAgent?.agentId})
            </li>
            <li>
              <strong>Care Service:</strong> {patient?.purpose}
            </li>
            <li>
              <strong>Verified Payment:</strong> {patient?.paymentAmount} ({patient?.transactionId || 'TXN-VERIFIED'})
            </li>
          </ul>
          <p className="confirm-note">
            The patient will receive an assigned nurse notification in the User Portal, and the patient case will appear inside {selectedAgent?.name}'s Nurse Station.
          </p>
        </div>
      </Modal>
    </>
  );
}

export default AssignAgentModal;
