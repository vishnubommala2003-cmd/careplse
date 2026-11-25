import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import PatientDetailsModal from '../../components/PatientDetailsModal/PatientDetailsModal';
import AssignAgentModal from '../../components/AssignAgentModal/AssignAgentModal';
import { getPatients } from '../../../../services/patientService';
import { getJobApplications } from '../../../../services/jobService';
import {
  Users,
  AlertCircle,
  CheckCircle,
  UserCheck,
  Briefcase,
  ArrowRight,
  TrendingUp,
  Clock,
  ExternalLink,
  ChevronRight,
  Activity,
  Calendar
} from 'lucide-react';
import './Overview.css';

export function Overview() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [jobApplications, setJobApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [viewingPatient, setViewingPatient] = useState(null);
  const [assigningPatient, setAssigningPatient] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [pts, apps] = await Promise.all([getPatients(), getJobApplications()]);
      setPatients(pts);
      setJobApplications(apps);
    } catch (e) {
      console.error('Error loading dashboard metrics:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    const handlePatientUpdate = () => loadData();
    const handleJobUpdate = () => loadData();

    window.addEventListener('carepulse_patients_updated', handlePatientUpdate);
    window.addEventListener('carepulse_jobs_updated', handleJobUpdate);
    return () => {
      window.removeEventListener('carepulse_patients_updated', handlePatientUpdate);
      window.removeEventListener('carepulse_jobs_updated', handleJobUpdate);
    };
  }, []);

  // Compute live statistics directly from stored records
  const totalPatients = patients.length;
  const newPatientRequests = patients.filter((p) => p.status === 'New Request').length;
  const confirmedPatients = patients.filter((p) => p.status === 'Confirmed').length;
  const assignedPatients = patients.filter((p) => p.status === 'Assigned to Agent' || p.status === 'Assigned').length;
  const totalJobApps = jobApplications.length;

  const recentPatients = patients.slice(0, 5);
  const recentJobApplications = jobApplications.slice(0, 5);

  return (
    <div className="overview-page">
      {/* Top Welcome Bar */}
      <div className="overview-welcome-banner">
        <div>
          <h2>Clinical Operations Dashboard</h2>
          <p>Real-time telemetry on patient intake, clinical confirmation, and nurse field allocations.</p>
        </div>
        <div className="welcome-actions">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/admin/patients')}
            icon={ArrowRight}
            iconPosition="right"
          >
            Manage All Patients
          </Button>
        </div>
      </div>

      {/* 5 Summary Metric Cards */}
      <div className="metrics-cards-grid">
        {/* Total Patients */}
        <Card className="metric-card">
          <div className="metric-icon-wrap icon-total">
            <Users size={22} />
          </div>
          <div className="metric-content">
            <span className="metric-label">Total Patients</span>
            <strong className="metric-value">{totalPatients}</strong>
            <span className="metric-subtext">Registered clinical intakes</span>
          </div>
        </Card>

        {/* New Patient Requests */}
        <Card className={`metric-card ${newPatientRequests > 0 ? 'metric-card-alert' : ''}`}>
          <div className="metric-icon-wrap icon-new">
            <AlertCircle size={22} />
          </div>
          <div className="metric-content">
            <span className="metric-label">New Patient Requests</span>
            <strong className="metric-value">{newPatientRequests}</strong>
            <span className="metric-subtext">Needs supervisor triage</span>
          </div>
        </Card>

        {/* Confirmed Patients */}
        <Card className="metric-card">
          <div className="metric-icon-wrap icon-confirmed">
            <CheckCircle size={22} />
          </div>
          <div className="metric-content">
            <span className="metric-label">Confirmed Patients</span>
            <strong className="metric-value">{confirmedPatients}</strong>
            <span className="metric-subtext">Verified doctor orders</span>
          </div>
        </Card>

        {/* Assigned Patients */}
        <Card className="metric-card">
          <div className="metric-icon-wrap icon-assigned">
            <UserCheck size={22} />
          </div>
          <div className="metric-content">
            <span className="metric-label">Assigned Patients</span>
            <strong className="metric-value">{assignedPatients}</strong>
            <span className="metric-subtext">Active nurse at bedside</span>
          </div>
        </Card>

        {/* Total Job Applications */}
        <Card className="metric-card">
          <div className="metric-icon-wrap icon-jobs">
            <Briefcase size={22} />
          </div>
          <div className="metric-content">
            <span className="metric-label">Job Applications</span>
            <strong className="metric-value">{totalJobApps}</strong>
            <span className="metric-subtext">Nursing recruitment queue</span>
          </div>
        </Card>
      </div>

      {/* Analytics & Distribution Visual Section */}
      <div className="charts-grid-row">
        {/* Patient Status Distribution */}
        <Card className="chart-card">
          <div className="chart-header">
            <h4>Workflow Pipeline Distribution</h4>
            <span className="chart-badge">Active Funnel</span>
          </div>
          <div className="funnel-progress-bars">
            <div className="funnel-item">
              <div className="funnel-label-row">
                <span>New Requests</span>
                <strong>{newPatientRequests} ({totalPatients ? Math.round((newPatientRequests / totalPatients) * 100) : 0}%)</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill fill-new"
                  style={{ width: `${totalPatients ? (newPatientRequests / totalPatients) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="funnel-item">
              <div className="funnel-label-row">
                <span>Contacted / Screening</span>
                <strong>
                  {patients.filter((p) => p.status === 'Contacted').length} (
                  {totalPatients ? Math.round((patients.filter((p) => p.status === 'Contacted').length / totalPatients) * 100) : 0}%)
                </strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill fill-contacted"
                  style={{
                    width: `${totalPatients ? (patients.filter((p) => p.status === 'Contacted').length / totalPatients) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div className="funnel-item">
              <div className="funnel-label-row">
                <span>Confirmed (Ready for Allocation)</span>
                <strong>{confirmedPatients} ({totalPatients ? Math.round((confirmedPatients / totalPatients) * 100) : 0}%)</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill fill-confirmed"
                  style={{ width: `${totalPatients ? (confirmedPatients / totalPatients) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="funnel-item">
              <div className="funnel-label-row">
                <span>Assigned to Certified Agent</span>
                <strong>{assignedPatients} ({totalPatients ? Math.round((assignedPatients / totalPatients) * 100) : 0}%)</strong>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill fill-assigned"
                  style={{ width: `${totalPatients ? (assignedPatients / totalPatients) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Monthly Trend / Service Mix */}
        <Card className="chart-card">
          <div className="chart-header">
            <h4>Nursing Service Demand Breakdown</h4>
            <span className="chart-badge">Clinical Roster</span>
          </div>
          <div className="service-demand-bars">
            <div className="demand-item">
              <span>Post-Surgical Care</span>
              <div className="demand-bar-wrap">
                <div className="bar-fill" style={{ width: '85%' }} />
              </div>
              <strong>38%</strong>
            </div>
            <div className="demand-item">
              <span>Elderly & Geriatric</span>
              <div className="demand-bar-wrap">
                <div className="bar-fill" style={{ width: '70%' }} />
              </div>
              <strong>28%</strong>
            </div>
            <div className="demand-item">
              <span>ICU & High-Dependency</span>
              <div className="demand-bar-wrap">
                <div className="bar-fill" style={{ width: '55%' }} />
              </div>
              <strong>20%</strong>
            </div>
            <div className="demand-item">
              <span>IV Infusions / Pediatric</span>
              <div className="demand-bar-wrap">
                <div className="bar-fill" style={{ width: '40%' }} />
              </div>
              <strong>14%</strong>
            </div>
          </div>
        </Card>
      </div>

      {/* Two Column Section: Recent Patients & Recent Job Applications */}
      <div className="recent-tables-grid">
        {/* Recent Patient Requests Table */}
        <Card className="recent-table-card">
          <div className="recent-table-header">
            <div>
              <h3>Recent Patient Requests</h3>
              <p>Latest incoming enquiries from the public website contact form.</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/patients')}
              icon={ChevronRight}
              iconPosition="right"
            >
              View All
            </Button>
          </div>

          <div className="table-responsive">
            <table className="overview-table">
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Phone Number</th>
                  <th>Purpose</th>
                  <th>Submission Date</th>
                  <th>Current Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentPatients.map((patient) => (
                  <tr key={patient.id}>
                    <td>
                      <div className="table-user-cell">
                        <strong>{patient.patientName}</strong>
                        <span className="table-sub-id">{patient.id}</span>
                      </div>
                    </td>
                    <td>{patient.phone}</td>
                    <td>
                      <span className="table-purpose-tag">{patient.purpose}</span>
                    </td>
                    <td className="table-date">{patient.requestDate}</td>
                    <td>
                      <StatusBadge status={patient.status} size="sm" />
                    </td>
                    <td>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setViewingPatient(patient)}
                      >
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Job Applications Table */}
        <Card className="recent-table-card">
          <div className="recent-table-header">
            <div>
              <h3>Recent Job Applications</h3>
              <p>Applicants who submitted credentials via the Jobs Portal.</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/job-applications')}
              icon={ChevronRight}
              iconPosition="right"
            >
              View All
            </Button>
          </div>

          <div className="table-responsive">
            <table className="overview-table">
              <thead>
                <tr>
                  <th>Candidate Name</th>
                  <th>Applied Job</th>
                  <th>Qualification</th>
                  <th>Application Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentJobApplications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <strong>{app.candidateName}</strong>
                    </td>
                    <td className="text-primary font-medium">{app.jobTitle}</td>
                    <td>{app.qualification}</td>
                    <td className="table-date">{app.applicationDate}</td>
                    <td>
                      <StatusBadge status={app.status} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Patient Details Modal */}
      {viewingPatient && (
        <PatientDetailsModal
          isOpen={Boolean(viewingPatient)}
          onClose={() => setViewingPatient(null)}
          patient={viewingPatient}
          onOpenAssignModal={(pt) => setAssigningPatient(pt)}
          onPatientUpdated={(updated) => {
            setViewingPatient(updated);
            loadData();
          }}
        />
      )}

      {/* Assign Agent Modal */}
      {assigningPatient && (
        <AssignAgentModal
          isOpen={Boolean(assigningPatient)}
          onClose={() => setAssigningPatient(null)}
          patient={assigningPatient}
          onAssignmentComplete={() => loadData()}
        />
      )}
    </div>
  );
}

export default Overview;
