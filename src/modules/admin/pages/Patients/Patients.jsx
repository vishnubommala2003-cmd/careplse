import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import PaymentStatusBadge from '../../components/PaymentStatusBadge/PaymentStatusBadge';
import PatientDetailsModal from '../../components/PatientDetailsModal/PatientDetailsModal';
import AssignAgentModal from '../../components/AssignAgentModal/AssignAgentModal';
import Modal from '../../../../components/Shared/Modal/Modal';
import {
  getPatients,
  updatePatientDetails,
  updatePatientStatus,
  acceptPatientRequest
} from '../../../../services/patientService';
import { useNotification } from '../../../../context/NotificationContext';
import {
  Search,
  Filter,
  Eye,
  Edit,
  PhoneCall,
  CheckCircle,
  XCircle,
  UserCheck,
  RefreshCw,
  Clock,
  MapPin,
  FileText,
  User,
  AlertCircle,
  Receipt
} from 'lucide-react';
import './Patients.css';

export function Patients() {
  const location = useLocation();
  const { addToast } = useNotification();

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals state
  const [selectedPatientForView, setSelectedPatientForView] = useState(null);
  const [selectedPatientForAssign, setSelectedPatientForAssign] = useState(null);
  const [selectedPatientForEdit, setSelectedPatientForEdit] = useState(null);
  const [editFormData, setEditFormData] = useState({
    treatmentTime: '',
    address: '',
    adminNotes: '',
  });

  const loadPatients = async () => {
    setLoading(true);
    try {
      const data = await getPatients({ search, status: statusFilter });
      setPatients(data);

      // Check if a specific patient was requested via navigation state
      if (location.state?.highlightId) {
        const found = data.find((p) => p.id === location.state.highlightId);
        if (found) setSelectedPatientForView(found);
      }
    } catch (err) {
      console.error('Failed to load patient records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();

    const handler = () => loadPatients();
    window.addEventListener('carepulse_patients_updated', handler);
    return () => window.removeEventListener('carepulse_patients_updated', handler);
  }, [search, statusFilter]);

  // Quick Action: Accept Patient Request
  const handleQuickAccept = async (patient) => {
    try {
      await acceptPatientRequest(patient.id, 'Quick Action: Accepted by Administrator.');
      addToast(`Patient Request ${patient.id} accepted! Payment section is enabled.`, 'success');
      loadPatients();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  // Quick Action: Contact Patient
  const handleQuickContact = async (patient) => {
    try {
      const updated = await updatePatientStatus(
        patient.id,
        'Contacted',
        'Quick Action: Clinical Administrator contacted family via phone.'
      );
      addToast(`Patient ${patient.id} moved to "Contacted".`, 'success');
      loadPatients();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  // Quick Action: Confirm Patient
  const handleQuickConfirm = async (patient) => {
    try {
      const updated = await updatePatientStatus(
        patient.id,
        'Confirmed',
        'Quick Action: Clinical orders confirmed by Administrator.'
      );
      addToast(`Patient ${patient.id} confirmed and ready for agent assignment!`, 'success');
      loadPatients();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  // Edit Patient
  const openEditModal = (patient) => {
    setSelectedPatientForEdit(patient);
    setEditFormData({
      treatmentTime: patient.treatmentTime || '',
      address: patient.address || '',
      adminNotes: patient.adminNotes || '',
    });
  };

  const handleSaveEdit = async () => {
    if (!selectedPatientForEdit) return;
    try {
      await updatePatientDetails(selectedPatientForEdit.id, editFormData);
      addToast(`Patient ${selectedPatientForEdit.id} updated successfully.`, 'success');
      setSelectedPatientForEdit(null);
      loadPatients();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="patients-page">
      {/* Page Header */}
      <div className="patients-header-row">
        <div>
          <h2>Patient Management & Clinical Workflow</h2>
          <p>
            Track patient admissions from initial intake through contact, verification, and registered nurse deployment.
          </p>
        </div>
        <div className="header-actions">
          <Button
            variant="outline"
            size="sm"
            onClick={loadPatients}
            icon={RefreshCw}
            iconPosition="left"
          >
            Refresh Records
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="patients-filter-bar">
        {/* Search */}
        <div className="patient-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by Patient Name, ID (PT-XXXX), Phone, or Purpose..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="patient-search-input"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="status-filter-pills">
          {[
            'All',
            'Pending Approval',
            'Accepted',
            'Payment Pending',
            'Payment Successful',
            'Nurse Assigned',
            'Rejected'
          ].map((st) => (
            <button
              key={st}
              className={`status-pill-btn ${statusFilter === st ? 'status-pill-active' : ''}`}
              onClick={() => setStatusFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </Card>

      {/* Main Patients Table */}
      <Card className="patients-table-card">
        <div className="table-count-header">
          <span>
            Displaying <strong>{patients.length}</strong> patient records
          </span>
          {statusFilter !== 'All' && (
            <span className="filter-active-indicator">
              Filtered by: <strong>{statusFilter}</strong>
            </span>
          )}
        </div>

        <div className="table-responsive">
          <table className="patients-master-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Patient Name</th>
                <th>Phone Number</th>
                <th>Address</th>
                <th>Purpose</th>
                <th>Description</th>
                <th>Treatment Time</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Payment Status</th>
                <th className="actions-header-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="11" className="table-empty-row">
                    Loading patient records...
                  </td>
                </tr>
              ) : patients.length > 0 ? (
                patients.map((patient) => (
                  <tr key={patient.id} className={patient.status === 'Pending Approval' || patient.status === 'New Request' ? 'row-new-request' : ''}>
                    {/* 1. Patient ID */}
                    <td>
                      <span className="patient-id-badge">{patient.id}</span>
                    </td>

                    {/* 2. Patient Name */}
                    <td>
                      <strong
                        className="patient-cell-name clickable-patient-link"
                        onClick={() => setSelectedPatientForView(patient)}
                        title="Click to view patient details & payment"
                      >
                        {patient.patientName}
                      </strong>
                    </td>

                    {/* 3. Phone Number */}
                    <td className="patient-cell-phone">{patient.phone}</td>

                    {/* 4. Address */}
                    <td>
                      <div className="address-clamp" title={patient.address}>
                        {patient.address}
                      </div>
                    </td>

                    {/* 5. Purpose */}
                    <td>
                      <span className="purpose-pill">{patient.purpose}</span>
                    </td>

                    {/* 6. Description */}
                    <td>
                      <div className="desc-clamp" title={patient.description}>
                        {patient.description}
                      </div>
                    </td>

                    {/* 7. Treatment Time */}
                    <td className="time-cell">{patient.treatmentTime}</td>

                    {/* 8. Request Date */}
                    <td className="date-cell">{patient.requestDate}</td>

                    {/* 9. Status */}
                    <td>
                      <StatusBadge status={patient.status} size="sm" />
                    </td>

                    {/* 10. Payment Status */}
                    <td>
                      <PaymentStatusBadge status={patient.paymentStatus} size="sm" />
                    </td>

                    {/* 11. Actions */}
                    <td>
                      <div className="table-actions-cell">
                        {/* View Details */}
                        <button
                          className="action-icon-btn view-btn"
                          title="View Details"
                          onClick={() => setSelectedPatientForView(patient)}
                        >
                          <Eye size={16} />
                          <span>View</span>
                        </button>

                        {/* Payment Details / Send Payment Action */}
                        {patient.status !== 'Rejected' && (
                          <button
                            className="action-icon-btn payment-quick-btn"
                            title="Payment Details / Send Payment"
                            onClick={() => setSelectedPatientForView(patient)}
                          >
                            <Receipt size={16} />
                            <span>Payment</span>
                          </button>
                        )}

                        {/* Edit Details */}
                        <button
                          className="action-icon-btn edit-btn"
                          title="Edit Details"
                          onClick={() => openEditModal(patient)}
                        >
                          <Edit size={16} />
                        </button>

                        {/* Accept Request (When Pending Approval) */}
                        {(patient.status === 'Pending Approval' || patient.status === 'New Request') && (
                          <button
                            className="action-workflow-btn confirm-flow-btn"
                            title="Accept Request"
                            onClick={() => handleQuickAccept(patient)}
                          >
                            <CheckCircle size={14} />
                            <span>Accept</span>
                          </button>
                        )}

                        {/* Assign Nurse (When Payment Successful) */}
                        {patient.paymentStatus === 'Payment Successful' &&
                          patient.status !== 'Nurse Assigned' &&
                          patient.status !== 'Assigned to Agent' && (
                            <button
                              className="action-workflow-btn assign-flow-btn"
                              title="Assign Nurse (Payment Cleared)"
                              onClick={() => setSelectedPatientForAssign(patient)}
                            >
                              <UserCheck size={14} />
                              <span>Assign</span>
                            </button>
                          )}

                        {/* Reassign Nurse */}
                        {(patient.status === 'Nurse Assigned' || patient.status === 'Assigned to Agent') && (
                          <button
                            className="action-workflow-btn reassign-flow-btn"
                            title="View / Reassign Nurse"
                            onClick={() => setSelectedPatientForAssign(patient)}
                          >
                            <UserCheck size={14} />
                            <span>Reassign</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="11" className="table-empty-row">
                    <AlertCircle size={28} className="empty-icon" />
                    <p>No patient records found matching current criteria.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 1. Patient Details Modal */}
      {selectedPatientForView && (
        <PatientDetailsModal
          isOpen={Boolean(selectedPatientForView)}
          onClose={() => setSelectedPatientForView(null)}
          patient={selectedPatientForView}
          onOpenAssignModal={(pt) => setSelectedPatientForAssign(pt)}
          onPatientUpdated={(updated) => {
            setSelectedPatientForView(updated);
            loadPatients();
          }}
        />
      )}

      {/* 2. Assign Agent Modal */}
      {selectedPatientForAssign && (
        <AssignAgentModal
          isOpen={Boolean(selectedPatientForAssign)}
          onClose={() => setSelectedPatientForAssign(null)}
          patient={selectedPatientForAssign}
          onAssignmentComplete={() => loadPatients()}
        />
      )}

      {/* 3. Edit Details Modal */}
      {selectedPatientForEdit && (
        <Modal
          isOpen={Boolean(selectedPatientForEdit)}
          onClose={() => setSelectedPatientForEdit(null)}
          title={`Edit Patient Details: ${selectedPatientForEdit.id}`}
          maxWidth="560px"
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setSelectedPatientForEdit(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveEdit}>
                Save Changes
              </Button>
            </>
          }
        >
          <div className="edit-modal-form">
            <div className="edit-form-group">
              <label>Patient Residence Address</label>
              <input
                type="text"
                value={editFormData.address}
                onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
                className="edit-input"
              />
            </div>

            <div className="edit-form-group">
              <label>Preferred Treatment Time / Shift Duration</label>
              <input
                type="text"
                value={editFormData.treatmentTime}
                onChange={(e) => setEditFormData({ ...editFormData, treatmentTime: e.target.value })}
                className="edit-input"
              />
            </div>

            <div className="edit-form-group">
              <label>Administrative Notes</label>
              <textarea
                rows="3"
                value={editFormData.adminNotes}
                onChange={(e) => setEditFormData({ ...editFormData, adminNotes: e.target.value })}
                className="edit-textarea"
                placeholder="Doctor prescription details, family notes, equipment required..."
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Patients;
