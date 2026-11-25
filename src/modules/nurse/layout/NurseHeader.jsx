import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useNotification } from '../../../context/NotificationContext';
import Modal from '../../../components/Shared/Modal/Modal';
import Button from '../../../components/Button/Button';
import {
  Menu,
  HeartPulse,
  ShieldCheck,
  User,
  LogOut,
  Bell,
  Clock,
  Sparkles
} from 'lucide-react';
import './NurseHeader.css';

const NURSE_TITLES = {
  '/nurse': 'Nurse Dashboard Overview',
  '/nurse/overview': 'Nurse Dashboard Overview',
  '/nurse/assigned-patients': 'Assigned Patient Details & Visits',
  '/nurse/profile': 'Nurse Credentials & Profile',
};

export function NurseHeader({ onOpenMobile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addToast } = useNotification();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const title = NURSE_TITLES[location.pathname] || 'Nurse Clinical Station';

  const handleConfirmLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    addToast('Logged out from Nurse Portal.', 'info');
    navigate('/login');
  };

  return (
    <>
      <header className="nurse-header">
        <div className="nurse-header-left">
          <button
            className="nurse-mobile-menu-btn"
            onClick={onOpenMobile}
            aria-label="Open mobile menu"
          >
            <Menu size={22} />
          </button>
          <div className="nurse-header-title-box">
            <h1 className="nurse-header-page-title">{title}</h1>
            <span className="nurse-header-duty-tag">
              <span className="duty-dot"></span> Active Clinical Duty (On Shift)
            </span>
          </div>
        </div>

        <div className="nurse-header-right">
          {/* Quick Shift Status */}
          <div className="nurse-shift-info">
            <Clock size={16} className="shift-clock-icon" />
            <span className="shift-text">Day Shift (8 AM - 8 PM)</span>
          </div>

          {/* Nurse Profile Pill */}
          <Link to="/nurse/profile" className="nurse-header-profile-link" title="View Nurse Profile">
            <img
              src={
                user?.avatar ||
                'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80'
              }
              alt={user?.name || 'Nurse'}
              className="nurse-header-avatar"
            />
            <div className="nurse-header-meta">
              <strong className="nurse-header-name">{user?.name || 'Staff Nurse'}</strong>
              <span className="nurse-header-id">{user?.nurseId || 'CP-AGT-01'}</span>
            </div>
          </Link>

          {/* Quick Sign out button */}
          <button
            className="nurse-header-logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
            title="Sign out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="Confirm Session Logout"
        maxWidth="440px"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setShowLogoutConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleConfirmLogout}>
              Confirm Sign Out
            </Button>
          </>
        }
      >
        <p>Are you sure you want to log out of your Nurse Dashboard session?</p>
      </Modal>
    </>
  );
}

export default NurseHeader;
