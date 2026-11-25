import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { NURSE_SIDEBAR_LINKS } from '../../../app/config/navigation';
import { useAuth } from '../../../context/AuthContext';
import { useNotification } from '../../../context/NotificationContext';
import Modal from '../../../components/Shared/Modal/Modal';
import Button from '../../../components/Button/Button';
import {
  HeartPulse,
  LayoutDashboard,
  UserCheck,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import './NurseSidebar.css';

const ICON_MAP = {
  LayoutDashboard,
  UserCheck,
  User,
};

export function NurseSidebar({ collapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { logout, user } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleConfirmLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    addToast('You have been logged out safely.', 'info');
    navigate('/login');
  };

  return (
    <>
      <aside
        className={`nurse-sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${
          isMobileOpen ? 'sidebar-mobile-open' : ''
        }`}
      >
        {/* Brand Header */}
        <div className="nurse-sidebar-brand">
          <Link to="/nurse/overview" className="nurse-logo-link">
            <div className="nurse-logo-icon">
              <HeartPulse size={22} />
            </div>
            {!collapsed && (
              <div className="nurse-brand-text">
                <span className="brand-title">Care<span>Pulse</span></span>
                <span className="brand-sub">Nurse Portal</span>
              </div>
            )}
          </Link>
          <button
            className="collapse-toggle-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="nurse-sidebar-nav">
          <div className="sidebar-section-label">
            {!collapsed ? 'Clinical Nursing Desk' : '•••'}
          </div>
          <ul className="nurse-menu-list">
            {NURSE_SIDEBAR_LINKS.map((item) => {
              const Icon = ICON_MAP[item.icon] || LayoutDashboard;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `nurse-nav-item ${isActive ? 'nurse-item-active' : ''}`
                    }
                    onClick={onCloseMobile}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={20} className="nav-item-icon" />
                    {!collapsed && <span className="nav-item-label">{item.label}</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Public Website Preview Link */}
        <div className="nurse-external-wrap">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="nurse-site-preview-btn"
            title="Open Public Website in new tab"
          >
            <ExternalLink size={16} />
            {!collapsed && <span>CarePulse Home</span>}
          </Link>
        </div>

        {/* Nurse Profile & Logout Section */}
        <div className="nurse-sidebar-footer">
          {!collapsed && (
            <div className="nurse-profile-chip">
              <img
                src={
                  user?.avatar ||
                  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80'
                }
                alt={user?.name || 'Staff Nurse'}
                className="nurse-avatar-thumb"
              />
              <div className="nurse-chip-meta">
                <strong className="nurse-chip-name">{user?.name || 'Staff Nurse'}</strong>
                <span className="nurse-chip-dept">
                  <ShieldCheck size={12} /> {user?.specialization || 'Clinical Care'}
                </span>
              </div>
            </div>
          )}

          <button
            className="nurse-logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
            title="Sign out of Nurse Portal"
          >
            <LogOut size={18} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="Confirm Nurse Session Logout"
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
        <p>Are you sure you want to end your active nurse dispatch session?</p>
      </Modal>
    </>
  );
}

export default NurseSidebar;
