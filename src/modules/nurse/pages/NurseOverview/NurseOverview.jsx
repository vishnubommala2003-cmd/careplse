import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import { useAuth } from '../../../../context/AuthContext';
import { getNurseDashboardStats, getAssignedPatients, getVisitHistory } from '../../../../services/nurseService';
import {
  Users,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Activity,
  HeartPulse,
  Eye,
  Camera,
  ShieldCheck,
  AlertCircle,
  FileText,
  Sparkles
} from 'lucide-react';
import PaymentStatusBadge from '../../../admin/components/PaymentStatusBadge/PaymentStatusBadge';
import './NurseOverview.css';

export function NurseOverview() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalAssigned: 0,
    todayPatients: 0,
    completedVisits: 0,
    pendingVisits: 0,
    inProgressVisits: 0,
  });
  const [patients, setPatients] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statData, assignedList, visits] = await Promise.all([
        getNurseDashboardStats(),
        getAssignedPatients(),
        getVisitHistory(),
      ]);
      setStats(statData);
      setPatients(assignedList);

      // Generate activity feed for this nurse
      const activities = [];
      visits.forEach((v) => {
        activities.push({
          id: `act-${v.id}`,
          title: `Visit Completed for ${v.patientName}`,
          desc: `${v.serviceName} • Duration: ${v.duration || 'Completed'}`,
          time: v.endTime || v.visitDate,
          type: 'visit_completed',
          photoUrl: v.photoUrl,
        });
      });

      assignedList.forEach((p) => {
        if (p.visitStatus === 'In Progress') {
          activities.unshift({
            id: `act-prog-${p.id}`,
            title: `Visit In Progress: ${p.patientName}`,
            desc: `Started at ${p.visitStartTime} • Treatment: ${p.treatmentTime}`,
            time: p.visitStartTime,
            type: 'visit_started',
          });
        }
      });

      setRecentActivities(activities.slice(0, 5));
    } catch (err) {
      console.error('Error loading nurse dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Listen to live visit tracking & assignment updates
  useEffect(() => {
    const handleUpdate = () => loadData();
    window.addEventListener('carepulse_nurse_updated', handleUpdate);
    window.addEventListener('carepulse_patients_updated', handleUpdate);
    window.addEventListener('carepulse_bookings_updated', handleUpdate);
    return () => {
      window.removeEventListener('carepulse_nurse_updated', handleUpdate);
      window.removeEventListener('carepulse_patients_updated', handleUpdate);
      window.removeEventListener('carepulse_bookings_updated', handleUpdate);
    };
  }, []);

  return (
    <div className="nurse-overview-page">
      {/* 1. Welcome Banner */}
      <div className="nurse-welcome-banner">
        <div className="welcome-text-side">
          <span className="welcome-badge">
            <HeartPulse size={14} /> Registered Staff Nurse Portal
          </span>
          <h1 className="welcome-name">
            Welcome back, {user?.name || 'Staff Nurse Rajesh'}
          </h1>
          <p className="welcome-sub">
            Your clinical assignment roster is active for today. Please review your scheduled patient home visits and record treatment start & end times accurately.
          </p>
        </div>
        <div className="welcome-actions">
          <Button
            variant="primary"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate('/nurse/assigned-patients')}
          >
            Go to Visit Tracking
          </Button>
        </div>
      </div>

      {/* 2. Four Summary Cards */}
      <div className="nurse-summary-grid">
        <Card className="summary-stat-card">
          <div className="stat-icon-wrapper icon-blue">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Assigned Patients</span>
            <strong className="stat-number">{stats.totalAssigned}</strong>
            <span className="stat-hint">Active patient cases in roster</span>
          </div>
        </Card>

        <Card className="summary-stat-card">
          <div className="stat-icon-wrapper icon-amber">
            <CalendarCheck size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Today's Patients</span>
            <strong className="stat-number">{stats.todayPatients}</strong>
            <span className="stat-hint">Scheduled for today's shift</span>
          </div>
        </Card>

        <Card className="summary-stat-card">
          <div className="stat-icon-wrapper icon-green">
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Completed Visits</span>
            <strong className="stat-number">{stats.completedVisits}</strong>
            <span className="stat-hint">Logged & verified home care</span>
          </div>
        </Card>

        <Card className="summary-stat-card">
          <div className="stat-icon-wrapper icon-purple">
            <Clock size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Pending / In Progress</span>
            <strong className="stat-number">{stats.pendingVisits}</strong>
            <span className="stat-hint">Remaining home sessions</span>
          </div>
        </Card>
      </div>

      {/* 3. Main Content Two Columns: Today's Assigned Patients & Recent Activity */}
      <div className="nurse-content-grid">
        {/* Left Column: Today's Assigned Patients */}
        <div className="today-patients-col">
          <div className="section-head-bar">
            <div>
              <h2 className="section-head-title">Today's Assigned Patients</h2>
              <p className="section-head-sub">Patients under your clinical care for home visits</p>
            </div>
            <Link to="/nurse/assigned-patients" className="view-all-link">
              View All Patients &rarr;
            </Link>
          </div>

          {loading ? (
            <Card className="loading-card">
              <Clock size={24} className="spin-icon" />
              <p>Loading assigned patient roster...</p>
            </Card>
          ) : patients.length === 0 ? (
            <Card className="empty-patients-card">
              <Users size={36} className="empty-icon" />
              <h3>No Assigned Patients</h3>
              <p>You currently do not have any active patients assigned to your roster.</p>
            </Card>
          ) : (
            <div className="patients-cards-list">
              {patients.map((patient) => (
                <Card key={patient.id} className="patient-roster-card">
                  <div className="patient-roster-header">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span className="patient-id-tag">{patient.id}</span>
                        {(patient.assignmentStatus === 'Nurse Assigned' || patient.status === 'Nurse Assigned') && (
                          <span className="nurse-new-assignment-badge">
                            <Sparkles size={11} /> New Assignment
                          </span>
                        )}
                      </div>
                      <h3 className="patient-roster-name">{patient.patientName}</h3>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      {patient.paymentStatus && (
                        <PaymentStatusBadge status={patient.paymentStatus} size="sm" />
                      )}
                      <span
                        className={`visit-status-badge status-${(
                          patient.visitStatus || 'Pending'
                        )
                          .toLowerCase()
                          .replace(/\s+/g, '-')}`}
                      >
                        {patient.visitStatus === 'In Progress' && <span className="status-live-dot" />}
                        {patient.visitStatus || 'Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="patient-details-grid">
                    <div className="patient-detail-row">
                      <Phone size={15} className="detail-icon" />
                      <span className="detail-text">{patient.phone}</span>
                    </div>

                    <div className="patient-detail-row">
                      <HeartPulse size={15} className="detail-icon" />
                      <span className="detail-text service-highlight">{patient.purpose}</span>
                    </div>

                    <div className="patient-detail-row">
                      <Clock size={15} className="detail-icon" />
                      <span className="detail-text">{patient.treatmentTime}</span>
                    </div>

                    <div className="patient-detail-row">
                      <MapPin size={15} className="detail-icon" />
                      <span className="detail-text address-truncate">{patient.address}</span>
                    </div>
                  </div>

                  <div className="patient-card-footer">
                    <Button
                      variant="primary"
                      size="sm"
                      icon={Eye}
                      onClick={() => navigate('/nurse/assigned-patients')}
                    >
                      View Patient & Track Visit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Recent Activity Feed */}
        <div className="recent-activity-col">
          <Card className="activity-card">
            <h3 className="activity-card-title">Recent Clinical Activity</h3>
            <p className="activity-card-sub">Real-time updates on your visits and clinical logs</p>

            {recentActivities.length === 0 ? (
              <div className="empty-activity">
                <Activity size={28} className="empty-icon" />
                <p>No recent activity recorded yet for this shift.</p>
              </div>
            ) : (
              <div className="activity-timeline">
                {recentActivities.map((act) => (
                  <div key={act.id} className="timeline-item">
                    <div className={`timeline-marker ${act.type}`}>
                      {act.type === 'visit_started' ? (
                        <Clock size={14} />
                      ) : act.photoUrl ? (
                        <Camera size={14} />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}
                    </div>
                    <div className="timeline-content">
                      <strong className="timeline-title">{act.title}</strong>
                      <p className="timeline-desc">{act.desc}</p>
                      <span className="timeline-time">{act.time}</span>
                      {act.photoUrl && (
                        <img
                          src={act.photoUrl}
                          alt="Visit Proof"
                          className="timeline-photo-thumb"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

export default NurseOverview;
