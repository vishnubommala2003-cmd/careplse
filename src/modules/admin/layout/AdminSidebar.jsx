import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ADMIN_SIDEBAR_LINKS, COMPANY_INFO } from '../../../app/config/navigation';
import { useAuth } from '../../../context/AuthContext';
import { useNotification } from '../../../context/NotificationContext';
import Modal from '../../../components/Shared/Modal/Modal';
import Button from '../../../components/Button/Button';
import {
  Activity,
  LayoutDashboard,
  UserCheck,
  Briefcase,
  Settings,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Star,
  RefreshCw
} from 'lucide-react';
import './AdminSidebar.css';

const ICON_MAP = {
  LayoutDashboard,
  UserCheck,
  Star,
  RefreshCw,
  Briefcase,
  Settings,
  User,
};

export function AdminSidebar({ collapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { logout, user } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleConfirmLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    addToast('You have been logged out safely.', 'info');
    navigate('/admin/login');
  };

  return (
    <>
      <aside
        className={`admin-sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${isMobileOpen ? 'sidebar-mobile-open' : ''}`}
      >
        {/* Brand Header */}
        <div className="sidebar-brand">
          <Link to="/admin/overview" className="sidebar-logo-link">
            <div className="sidebar-logo-icon">
              <Activity size={22} />
            </div>
            {!collapsed && (
              <div className="sidebar-brand-text">
                <span className="brand-title">Care<span>Pulse</span></span>
                <span className="brand-sub">Clinical Admin</span>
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
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">
            {!collapsed ? 'Clinical Operations' : '•••'}
          </div>
          <ul className="sidebar-menu-list">
            {ADMIN_SIDEBAR_LINKS.map((item) => {
              const Icon = ICON_MAP[item.icon] || LayoutDashboard;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `sidebar-nav-item ${isActive ? 'sidebar-item-active' : ''}`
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

        {/* External Website Preview Quick Link */}
        <div className="sidebar-external-link-wrap">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-site-preview-btn"
            title="Open Public Website in new tab"
          >
            <ExternalLink size={16} />
            {!collapsed && <span>View Public Website</span>}
          </Link>
        </div>

        {/* User Profile Summary & Logout */}
        <div className="sidebar-footer">
          {!collapsed && (
            <div className="sidebar-user-info">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80'}
                alt={user?.name || 'Admin'}
                className="sidebar-user-avatar"
              />
              <div className="sidebar-user-details">
                <strong className="sidebar-user-name">{user?.name || 'Administrator'}</strong>
                <span className="sidebar-user-role">{user?.role || 'Chief Clinical Admin'}</span>
              </div>
            </div>
          )}

          <button
            className="sidebar-logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
            title="Sign out of Admin Portal"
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
        title="Confirm Administrative Logout"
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
        <p>Are you sure you want to end your administrative session for CarePulse Nursing Consultancy?</p>
      </Modal>
    </>
  );
}

export default AdminSidebar;
