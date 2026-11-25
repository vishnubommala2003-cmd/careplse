import React, { useState } from 'react';
import Card from '../../../../components/Shared/Card/Card';
import Button from '../../../../components/Button/Button';
import Modal from '../../../../components/Shared/Modal/Modal';
import { useAuth } from '../../../../context/AuthContext';
import { useNotification } from '../../../../context/NotificationContext';
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Award,
  Clock,
  Star,
  Calendar,
  Building,
  Edit,
  Save,
  LogOut,
  HeartPulse,
  CheckCircle2
} from 'lucide-react';
import './NurseProfile.css';

export function NurseProfile() {
  const { user, updateProfile, logout } = useAuth();
  const { addToast } = useNotification();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'Staff Nurse Rajesh K.',
    phone: user?.phone || '+91 98765 43210',
    specialization: user?.specialization || 'Critical & Post-Operative Care',
    qualification: user?.qualification || 'B.Sc Nursing, BLS/ACLS Certified',
    shiftPreference: user?.shiftPreference || 'Morning / 12-Hour Day',
    experience: user?.experience || '5 Years Experience',
    department: user?.department || 'Home Critical & Wound Care Division',
  });
  const [saving, setSaving] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (updateProfile) {
        await updateProfile(formData);
      }
      setIsEditing(false);
      addToast('Nurse profile updated successfully!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to update profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="nurse-profile-page">
      {/* Header Profile Hero Card */}
      <Card className="nurse-hero-card">
        <div className="hero-flex">
          <img
            src={
              user?.avatar ||
              'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'
            }
            alt={user?.name || 'Staff Nurse'}
            className="nurse-hero-avatar"
          />

          <div className="nurse-hero-meta">
            <div className="hero-badge-row">
              <span className="badge-agent-id">{user?.nurseId || 'CP-AGT-01'}</span>
              <span className="badge-role">
                <ShieldCheck size={13} /> Registered Clinical Staff Nurse
              </span>
              <span className="badge-duty">
                <span className="duty-dot"></span> On Duty
              </span>
            </div>

            <h1 className="nurse-hero-name">{user?.name || 'Staff Nurse Rajesh K.'}</h1>
            <p className="nurse-hero-qualification">
              {formData.qualification} • {formData.specialization}
            </p>

            <div className="nurse-hero-quick-stats">
              <div className="quick-stat-item">
                <Star size={16} className="star-icon" fill="#F59E0B" />
                <strong>{user?.rating || '4.9 / 5.0'}</strong>
                <span>Clinical Rating</span>
              </div>
              <div className="quick-stat-item">
                <Award size={16} className="award-icon" />
                <strong>{formData.experience}</strong>
                <span>Experience</span>
              </div>
              <div className="quick-stat-item">
                <Clock size={16} className="clock-icon" />
                <strong>{formData.shiftPreference}</strong>
                <span>Preferred Shift</span>
              </div>
            </div>
          </div>

          <div className="hero-actions">
            <Button
              variant={isEditing ? 'ghost' : 'outline'}
              size="sm"
              icon={Edit}
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Content: Info Form & Credentials */}
      <div className="profile-grid">
        {/* Left Column: Clinical Credentials & Professional Details */}
        <div className="profile-main-col">
          <Card className="section-card">
            <div className="section-card-header">
              <h3 className="section-card-title">
                <User size={18} /> Professional Clinical Credentials
              </h3>
              <p className="section-card-sub">
                Official nursing license and clinical verification registered with CarePulse.
              </p>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="edit-profile-form">
                <div className="form-grid">
                  <div className="field-box">
                    <label className="field-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="profile-input"
                      required
                    />
                  </div>

                  <div className="field-box">
                    <label className="field-label">Contact Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="profile-input"
                      required
                    />
                  </div>

                  <div className="field-box">
                    <label className="field-label">Specialization</label>
                    <input
                      type="text"
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleChange}
                      className="profile-input"
                    />
                  </div>

                  <div className="field-box">
                    <label className="field-label">Shift Preference</label>
                    <input
                      type="text"
                      name="shiftPreference"
                      value={formData.shiftPreference}
                      onChange={handleChange}
                      className="profile-input"
                    />
                  </div>

                  <div className="field-box full">
                    <label className="field-label">Clinical Qualification</label>
                    <input
                      type="text"
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className="profile-input"
                    />
                  </div>

                  <div className="field-box full">
                    <label className="field-label">Assigned Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="profile-input"
                    />
                  </div>
                </div>

                <div className="form-submit-row">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={saving}
                    icon={Save}
                  >
                    Save Profile Changes
                  </Button>
                </div>
              </form>
            ) : (
              <div className="readonly-credentials-grid">
                <div className="cred-item">
                  <span className="cred-label">Registered Name</span>
                  <span className="cred-val">{formData.name}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Staff Agent ID</span>
                  <span className="cred-val monospace">{user?.nurseId || 'CP-AGT-01'}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Official Email</span>
                  <span className="cred-val">{user?.email || 'nurse@carepulse.com'}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Contact Phone</span>
                  <span className="cred-val">{formData.phone}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Specialization</span>
                  <span className="cred-val">{formData.specialization}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Qualifications</span>
                  <span className="cred-val">{formData.qualification}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Clinical Department</span>
                  <span className="cred-val">{formData.department}</span>
                </div>

                <div className="cred-item">
                  <span className="cred-label">Member Since</span>
                  <span className="cred-val">{user?.joinedDate || 'March 2024'}</span>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Safety & Session Control */}
        <div className="profile-side-col">
          <Card className="side-card">
            <h4 className="side-card-title">
              <ShieldCheck size={18} className="shield-icon" /> Clinical Compliance
            </h4>
            <ul className="compliance-checklist">
              <li>
                <CheckCircle2 size={16} className="check-icon" /> Background Verified & Police Cleared
              </li>
              <li>
                <CheckCircle2 size={16} className="check-icon" /> State Nursing Council Reg. Valid
              </li>
              <li>
                <CheckCircle2 size={16} className="check-icon" /> BLS / ACLS Emergency Life Support Active
              </li>
              <li>
                <CheckCircle2 size={16} className="check-icon" /> Annual Infection Control Audit Passed
              </li>
            </ul>
          </Card>

          <Card className="side-card session-card">
            <h4 className="side-card-title">Portal Session</h4>
            <p className="session-text">
              Log out when your shift is completed or when stepping away from a shared device.
            </p>
            <Button
              variant="danger"
              size="md"
              fullWidth
              icon={LogOut}
              onClick={() => setShowLogoutConfirm(true)}
            >
              Sign Out from Portal
            </Button>
          </Card>
        </div>
      </div>

      {/* Logout Modal */}
      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="Confirm Session Sign Out"
        maxWidth="440px"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setShowLogoutConfirm(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                logout();
                addToast('Logged out successfully.', 'info');
              }}
            >
              Confirm Sign Out
            </Button>
          </>
        }
      >
        <p>Are you sure you want to log out of your Nurse Staff session?</p>
      </Modal>
    </div>
  );
}

export default NurseProfile;
