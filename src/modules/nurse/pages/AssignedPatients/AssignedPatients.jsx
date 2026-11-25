import React, { useState, useEffect } from 'react';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import Modal from '../../../../components/Shared/Modal/Modal';
import VisitModal from '../../components/VisitModal/VisitModal';
import { getAssignedPatients, startVisit } from '../../../../services/nurseService';
import { useNotification } from '../../../../context/NotificationContext';
import PaymentStatusBadge from '../../../admin/components/PaymentStatusBadge/PaymentStatusBadge';
import {
  Search,
  Filter,
  Play,
  CheckCircle,
  Eye,
  Clock,
  Phone,
  MapPin,
  HeartPulse,
  Calendar,
  FileText,
  Camera,
  User,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import './AssignedPatients.css';

export function AssignedPatients() {
  const { addToast } = useNotification();

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals
  const [selectedPatientForView, setSelectedPatientForView] = useState(null);
  const [patientForEndVisit, setPatientForEndVisit] = useState(null);
  const [startingVisitId, setStartingVisitId] = useState(null);

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const data = await getAssignedPatients({ search, status: statusFilter });
      setPatients(data);
    } catch (err) {
      console.error(err);
      addToast('Failed to load assigned patient roster.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [search, statusFilter]);

  // Real-time synchronization
  useEffect(() => {
    const handleUpdate = () => fetchPatients();
    window.addEventListener('carepulse_nurse_updated', handleUpdate);
    return () => window.removeEventListener('carepulse_nurse_updated', handleUpdate);
  }, [search, statusFilter]);

  const handleStartVisit = async (patient) => {
    setStartingVisitId(patient.id);
    try {
      const tracking = await startVisit(patient.id);
      addToast(`Visit started for ${patient.patientName} at ${tracking.startTime}!`, 'success');
      fetchPatients();
    } catch (err) {
      addToast(err.message || 'Failed to start visit.', 'error');
    } finally {
      setStartingVisitId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Progress':
        return (
          <span className="status-tag status-in-progress">
            <span className="pulse-dot" /> In Progress
          </span>
        );
      case 'Completed':
        return <span className="status-tag status-completed">Completed</span>;
      case 'Pending':
      default:
        return <span className="status-tag status-pending">Pending Visit</span>;
    }
  };

  return (
    <div className="assigned-patients-page">
      {/* Header */}
      <div className="patients-page-header">
        <div>
          <h1 className="page-heading">Assigned Patient Details & Visit Tracking</h1>
          <p className="page-subheading">
            Review assigned patient medical requirements, record visit start and end times, and capture photo documentation.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          icon={RefreshCw}
          onClick={fetchPatients}
          loading={loading}
        >
          Refresh Roster
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="roster-filters-card">
        <div className="filters-container">
          <div className="search-field-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search by patient name, ID, contact number or service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-field"
            />
          </div>

          <div className="filter-field-wrap">
            <label className="filter-label">Visit Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-dropdown"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending Visit</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {(search || statusFilter !== 'All') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
              }}
            >
              Reset
            </Button>
          )}
        </div>
      </Card>

      {/* Patient Cards / List */}
      <div className="patients-roster-list">
        {loading ? (
          <Card className="state-card">
            <RefreshCw size={28} className="spin-icon" />
            <p>Loading assigned patients...</p>
          </Card>
        ) : patients.length === 0 ? (
          <Card className="state-card">
            <User size={40} className="empty-icon" />
            <h3>No Patients Found</h3>
            <p>No assigned patients match your search criteria or filter status.</p>
          </Card>
        ) : (
          patients.map((patient) => (
            <Card key={patient.id} className="patient-card-item">
              <div className="card-top-row">
                <div className="patient-primary-meta">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="patient-id-badge">{patient.id}</span>
                    {(patient.assignmentStatus === 'Nurse Assigned' || patient.status === 'Nurse Assigned') && (
                      <span className="nurse-new-assignment-badge">
                        <Sparkles size={12} /> New Assignment
                      </span>
                    )}
                  </div>
                  <h3 className="patient-name-title">{patient.patientName}</h3>
                </div>
                <div className="card-top-badges">
                  {patient.paymentStatus && (
                    <PaymentStatusBadge status={patient.paymentStatus} size="sm" />
                  )}
                  {getStatusBadge(patient.visitStatus)}
                </div>
              </div>

              {/* Patient Core Details Grid */}
              <div className="patient-info-matrix">
                <div className="info-cell">
                  <span className="info-cell-label">
                    <Phone size={13} /> Phone Number
                  </span>
                  <strong className="info-cell-value">{patient.phone}</strong>
                </div>

                <div className="info-cell">
                  <span className="info-cell-label">
                    <HeartPulse size={13} /> Purpose / Service
                  </span>
                  <strong className="info-cell-value service-name-highlight">
                    {patient.purpose}
                  </strong>
                </div>

                <div className="info-cell">
                  <span className="info-cell-label">
                    <Clock size={13} /> Treatment Time
                  </span>
                  <strong className="info-cell-value">{patient.treatmentTime}</strong>
                </div>

                <div className="info-cell">
                  <span className="info-cell-label">
                    <Calendar size={13} /> Assigned Date
                  </span>
                  <strong className="info-cell-value">
                    {patient.assignedDate || patient.createdDate || 'Today'}
                  </strong>
                </div>

                <div className="info-cell full-width">
                  <span className="info-cell-label">
                    <MapPin size={13} /> Patient Residence Address
                  </span>
                  <span className="info-cell-value address-value">{patient.address}</span>
                </div>

                <div className="info-cell full-width">
                  <span className="info-cell-label">
                    <FileText size={13} /> Clinical Condition / Description
                  </span>
                  <p className="patient-desc-text">{patient.description}</p>
                </div>
              </div>

              {/* Visit Tracking State Banner */}
              <div className="visit-state-bar">
                {patient.visitStatus === 'In Progress' && (
                  <div className="tracking-live-alert">
                    <Clock size={16} />
                    <span>
                      Visit In Progress — Started at <strong>{patient.visitStartTime}</strong>
                    </span>
                  </div>
                )}

                {patient.visitStatus === 'Completed' && (
                  <div className="tracking-completed-alert">
                    <CheckCircle size={16} className="check-icon" />
                    <span>
                      Visit Completed ({patient.visitDuration || '1 hr'}) — Started:{' '}
                      {patient.visitStartTime} | Ended: {patient.visitEndTime}
                    </span>
                    {patient.visitPhotoUrl && (
                      <span className="photo-tag">
                        <Camera size={13} /> Photo Verified
                      </span>
                    )}
                  </div>
                )}

                {patient.visitStatus === 'Pending' && (
                  <div className="tracking-pending-alert">
                    <Clock size={16} />
                    <span>Visit not yet started for this patient.</span>
                  </div>
                )}

                {/* Visit Action Controls */}
                <div className="tracking-action-buttons">
                  <Button
                    variant="outline"
                    size="sm"
                    icon={Eye}
                    onClick={() => setSelectedPatientForView(patient)}
                  >
                    View Details
                  </Button>

                  {patient.visitStatus === 'Pending' && (
                    <Button
                      variant="primary"
                      size="sm"
                      icon={Play}
                      loading={startingVisitId === patient.id}
                      onClick={() => handleStartVisit(patient)}
                    >
                      Start Visit
                    </Button>
                  )}

                  {patient.visitStatus === 'In Progress' && (
                    <Button
                      variant="success"
                      size="sm"
                      icon={CheckCircle}
                      onClick={() => setPatientForEndVisit(patient)}
                    >
                      End Visit & Upload Photo
                    </Button>
                  )}

                  {patient.visitStatus === 'Completed' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Play}
                      onClick={() => handleStartVisit(patient)}
                    >
                      Start Follow-up Visit
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* End Visit & Photo Upload Modal */}
      {patientForEndVisit && (
        <VisitModal
          isOpen={Boolean(patientForEndVisit)}
          onClose={() => setPatientForEndVisit(null)}
          patient={patientForEndVisit}
          onVisitCompleted={() => {
            fetchPatients();
          }}
        />
      )}

      {/* Complete Patient Details Modal */}
      {selectedPatientForView && (
        <Modal
          isOpen={Boolean(selectedPatientForView)}
          onClose={() => setSelectedPatientForView(null)}
          title={`Patient Clinical Record - ${selectedPatientForView.id}`}
          maxWidth="700px"
          footer={
            <Button
              variant="primary"
              size="sm"
              onClick={() => setSelectedPatientForView(null)}
            >
              Close
            </Button>
          }
        >
          <div className="details-modal-body">
            {/* Header summary */}
            <div className="modal-patient-header">
              <div>
                <span className="modal-id">{selectedPatientForView.id}</span>
                <h3 className="modal-name">{selectedPatientForView.patientName}</h3>
                <span className="modal-phone">
                  <Phone size={13} /> {selectedPatientForView.phone}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {selectedPatientForView.paymentStatus && (
                  <PaymentStatusBadge status={selectedPatientForView.paymentStatus} size="sm" />
                )}
                {getStatusBadge(selectedPatientForView.visitStatus)}
              </div>
            </div>

            {/* Medical Info Grid */}
            <div className="modal-info-grid">
              <div className="modal-info-cell">
                <span className="modal-cell-label">Care Service / Purpose</span>
                <span className="modal-cell-val highlight">{selectedPatientForView.purpose}</span>
              </div>

              <div className="modal-info-cell">
                <span className="modal-cell-label">Treatment Time</span>
                <span className="modal-cell-val">{selectedPatientForView.treatmentTime}</span>
              </div>

              <div className="modal-info-cell full">
                <span className="modal-cell-label">Residence Address</span>
                <span className="modal-cell-val">{selectedPatientForView.address}</span>
              </div>

              <div className="modal-info-cell full">
                <span className="modal-cell-label">Clinical Condition & Directives</span>
                <p className="modal-desc">{selectedPatientForView.description}</p>
              </div>
            </div>

            {/* Visit Details Section */}
            <div className="modal-visit-details-card">
              <h4 className="visit-details-title">
                <Clock size={16} /> Visit Tracking & Clinical Logs
              </h4>

              <div className="visit-meta-grid">
                <div className="visit-meta-item">
                  <span className="v-label">Current Status</span>
                  <span className="v-value">{selectedPatientForView.visitStatus}</span>
                </div>

                <div className="visit-meta-item">
                  <span className="v-label">Start Time</span>
                  <span className="v-value">
                    {selectedPatientForView.visitStartTime || 'Not started'}
                  </span>
                </div>

                <div className="visit-meta-item">
                  <span className="v-label">End Time</span>
                  <span className="v-value">
                    {selectedPatientForView.visitEndTime || 'Not recorded'}
                  </span>
                </div>

                <div className="visit-meta-item">
                  <span className="v-label">Total Duration</span>
                  <span className="v-value">
                    {selectedPatientForView.visitDuration || 'N/A'}
                  </span>
                </div>
              </div>

              {selectedPatientForView.visitNotes && (
                <div className="visit-notes-box">
                  <span className="notes-tag">Nurse Notes:</span>
                  <p className="notes-text">{selectedPatientForView.visitNotes}</p>
                </div>
              )}

              {/* Uploaded Photo Preview */}
              {selectedPatientForView.visitPhotoUrl ? (
                <div className="uploaded-photo-preview-wrap">
                  <span className="photo-label">
                    <Camera size={14} /> Attached Visit Documentation Photo:
                  </span>
                  <img
                    src={selectedPatientForView.visitPhotoUrl}
                    alt="Visit Documentation"
                    className="modal-visit-photo"
                  />
                </div>
              ) : (
                <div className="no-photo-hint">
                  <Camera size={16} />
                  <span>No visit photo uploaded yet for this session.</span>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default AssignedPatients;
