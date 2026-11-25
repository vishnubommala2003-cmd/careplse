import React, { useState } from 'react';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import { COMPANY_INFO } from '../../../../app/config/navigation';
import { useNotification } from '../../../../context/NotificationContext';
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Globe,
  Bell,
  Lock,
  Save,
  CheckCircle2,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import './Settings.css';

export function Settings() {
  const { addToast } = useNotification();
  const [activeTab, setActiveTab] = useState('company');

  // Company Information State
  const [companyData, setCompanyData] = useState({
    name: COMPANY_INFO.name,
    phone: COMPANY_INFO.phone,
    emergencyPhone: COMPANY_INFO.emergencyPhone,
    email: COMPANY_INFO.email,
    address: COMPANY_INFO.address,
    licenseNumber: 'MHC-NUR-2024-8849-MH',
    accreditation: 'NABH Nursing Excellence Standards Compliant',
  });

  // Website Information State
  const [websiteData, setWebsiteData] = useState({
    siteTitle: 'CarePulse Nursing Consultancy & Healthcare Services',
    intakeEmergencyStatus: 'Operational (24/7 Active)',
    bookingNotice: 'Free 30-minute clinical triage with every new enquiry.',
    serviceDispatchArea: 'Mumbai Metropolitan Region & Tier-1 Hubs',
  });

  // Notification Preferences State
  const [notifData, setNotifData] = useState({
    emailOnNewPatient: true,
    smsOnUrgentICU: true,
    soundAlerts: false,
    dailySummaryDigest: true,
  });

  // Password Change State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passError, setPassError] = useState('');

  const handleSaveCompany = (e) => {
    e.preventDefault();
    addToast('Company and institutional profile updated successfully.', 'success');
  };

  const handleSaveWebsite = (e) => {
    e.preventDefault();
    addToast('Website clinical notices and intake parameters updated.', 'success');
  };

  const handleSaveNotifs = (e) => {
    e.preventDefault();
    addToast('Notification and dispatch routing preferences saved.', 'success');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPassError('');

    if (!passwordData.currentPassword) {
      setPassError('Current password is required');
      return;
    }
    if (passwordData.newPassword.length < 8) {
      setPassError('New password must be at least 8 characters long');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPassError('New passwords do not match');
      return;
    }

    addToast('Administrative security password changed successfully.', 'success');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="settings-page">
      {/* Header */}
      <div className="settings-header">
        <h2>System & Clinical Operations Settings</h2>
        <p>Configure institutional information, public website parameters, alerts, and security credentials.</p>
      </div>

      <div className="settings-layout">
        {/* Navigation Tabs */}
        <div className="settings-nav-sidebar">
          <button
            className={`settings-nav-btn ${activeTab === 'company' ? 'btn-active' : ''}`}
            onClick={() => setActiveTab('company')}
          >
            <Building2 size={18} />
            <span>Company Information</span>
          </button>

          <button
            className={`settings-nav-btn ${activeTab === 'website' ? 'btn-active' : ''}`}
            onClick={() => setActiveTab('website')}
          >
            <Globe size={18} />
            <span>Website Information</span>
          </button>

          <button
            className={`settings-nav-btn ${activeTab === 'notifications' ? 'btn-active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} />
            <span>Notification Preferences</span>
          </button>

          <button
            className={`settings-nav-btn ${activeTab === 'password' ? 'btn-active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            <Lock size={18} />
            <span>Password Change</span>
          </button>
        </div>

        {/* Content Panels */}
        <div className="settings-content-panel">
          {/* 1. Company Information */}
          {activeTab === 'company' && (
            <Card className="settings-card">
              <div className="card-top-title">
                <h3>Company & Institutional Profile</h3>
                <p>Official legal credentials displayed across public invoices, service plans, and patient documentation.</p>
              </div>

              <form onSubmit={handleSaveCompany} className="settings-form">
                <div className="settings-grid">
                  <div className="form-group-field">
                    <label>Company Legal Name</label>
                    <input
                      type="text"
                      value={companyData.name}
                      onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>Primary Contact Number</label>
                    <input
                      type="text"
                      value={companyData.phone}
                      onChange={(e) => setCompanyData({ ...companyData, phone: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>24/7 Clinical Emergency Line</label>
                    <input
                      type="text"
                      value={companyData.emergencyPhone}
                      onChange={(e) => setCompanyData({ ...companyData, emergencyPhone: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>Official Clinical Email</label>
                    <input
                      type="email"
                      value={companyData.email}
                      onChange={(e) => setCompanyData({ ...companyData, email: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field full-width">
                    <label>Office Headquarters Address</label>
                    <input
                      type="text"
                      value={companyData.address}
                      onChange={(e) => setCompanyData({ ...companyData, address: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>State Health Council License No.</label>
                    <input
                      type="text"
                      value={companyData.licenseNumber}
                      onChange={(e) => setCompanyData({ ...companyData, licenseNumber: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>Quality Accreditation Status</label>
                    <input
                      type="text"
                      value={companyData.accreditation}
                      onChange={(e) => setCompanyData({ ...companyData, accreditation: e.target.value })}
                      className="settings-input"
                    />
                  </div>
                </div>

                <div className="settings-submit-row">
                  <Button type="submit" variant="primary" size="md" icon={Save} iconPosition="left">
                    Save Company Information
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* 2. Website Information */}
          {activeTab === 'website' && (
            <Card className="settings-card">
              <div className="card-top-title">
                <h3>Public Website Configuration</h3>
                <p>Control website metadata, intake helpline banners, and service dispatch coverage zones.</p>
              </div>

              <form onSubmit={handleSaveWebsite} className="settings-form">
                <div className="settings-grid">
                  <div className="form-group-field full-width">
                    <label>Website Header Title</label>
                    <input
                      type="text"
                      value={websiteData.siteTitle}
                      onChange={(e) => setWebsiteData({ ...websiteData, siteTitle: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>Intake Status Announcement</label>
                    <input
                      type="text"
                      value={websiteData.intakeEmergencyStatus}
                      onChange={(e) => setWebsiteData({ ...websiteData, intakeEmergencyStatus: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>Active Service Dispatch Region</label>
                    <input
                      type="text"
                      value={websiteData.serviceDispatchArea}
                      onChange={(e) => setWebsiteData({ ...websiteData, serviceDispatchArea: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field full-width">
                    <label>Patient Reassurance Banner Note</label>
                    <textarea
                      rows="2"
                      value={websiteData.bookingNotice}
                      onChange={(e) => setWebsiteData({ ...websiteData, bookingNotice: e.target.value })}
                      className="settings-textarea"
                    />
                  </div>
                </div>

                <div className="settings-submit-row">
                  <Button type="submit" variant="primary" size="md" icon={Save} iconPosition="left">
                    Save Website Settings
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* 3. Notification Preferences */}
          {activeTab === 'notifications' && (
            <Card className="settings-card">
              <div className="card-top-title">
                <h3>Notification & Alert Preferences</h3>
                <p>Configure automated notifications when new patients submit requests or apply for nursing roles.</p>
              </div>

              <form onSubmit={handleSaveNotifs} className="settings-form">
                <div className="toggle-list">
                  <label className="toggle-item">
                    <div>
                      <strong>Instant Email Alert on New Patient Request</strong>
                      <span>Dispatches email to triage team the moment a contact form is submitted.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifData.emailOnNewPatient}
                      onChange={(e) => setNotifData({ ...notifData, emailOnNewPatient: e.target.checked })}
                      className="settings-checkbox"
                    />
                  </label>

                  <label className="toggle-item">
                    <div>
                      <strong>SMS Alert for Critical & ICU Care Inquiries</strong>
                      <span>Sends high-priority SMS alerts to on-call supervisor for ventilator/ICU requests.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifData.smsOnUrgentICU}
                      onChange={(e) => setNotifData({ ...notifData, smsOnUrgentICU: e.target.checked })}
                      className="settings-checkbox"
                    />
                  </label>

                  <label className="toggle-item">
                    <div>
                      <strong>Browser Audio Alerts for Incoming Requests</strong>
                      <span>Play subtle chime when a new request arrives while dashboard is open.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifData.soundAlerts}
                      onChange={(e) => setNotifData({ ...notifData, soundAlerts: e.target.checked })}
                      className="settings-checkbox"
                    />
                  </label>

                  <label className="toggle-item">
                    <div>
                      <strong>Daily Clinical Shift Summary Digest</strong>
                      <span>Sends morning recap of assigned versus confirmed patients at 07:30 AM.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifData.dailySummaryDigest}
                      onChange={(e) => setNotifData({ ...notifData, dailySummaryDigest: e.target.checked })}
                      className="settings-checkbox"
                    />
                  </label>
                </div>

                <div className="settings-submit-row">
                  <Button type="submit" variant="primary" size="md" icon={Save} iconPosition="left">
                    Save Notification Preferences
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* 4. Password Change */}
          {activeTab === 'password' && (
            <Card className="settings-card">
              <div className="card-top-title">
                <h3>Update Security Password</h3>
                <p>Ensure your administrative credentials adhere to clinical compliance security standards.</p>
              </div>

              {passError && (
                <div className="settings-error-alert" role="alert">
                  <AlertCircle size={18} />
                  <span>{passError}</span>
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="settings-form">
                <div className="password-form-grid">
                  <div className="form-group-field">
                    <label>Current Password</label>
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>New Password</label>
                    <input
                      type="password"
                      placeholder="Minimum 8 characters"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="settings-input"
                    />
                  </div>

                  <div className="form-group-field">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="Re-enter new password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="settings-input"
                    />
                  </div>
                </div>

                <div className="settings-submit-row">
                  <Button type="submit" variant="primary" size="md" icon={Lock} iconPosition="left">
                    Update Password
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default Settings;
