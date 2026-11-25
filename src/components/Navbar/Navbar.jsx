import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { PUBLIC_NAV_LINKS, COMPANY_INFO } from '../../app/config/navigation';
import { useAuth } from '../../context/AuthContext';
import Button from '../Button/Button';
import {
  Activity,
  Menu,
  X,
  ShieldCheck,
  PhoneCall,
  User,
  Calendar,
  CalendarCheck,
  RefreshCw,
  LogOut,
  ChevronDown,
  Stethoscope,
  LayoutDashboard,
  Receipt
} from 'lucide-react';
import './Navbar.css';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout, role } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
  }, [location.pathname]);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className={`public-header ${isScrolled ? 'header-scrolled' : ''}`}>
      {/* Top emergency bar */}
      <div className="top-utility-bar">
        <div className="container utility-content">
          <div className="utility-item">
            <PhoneCall size={14} className="utility-icon" />
            <span>24/7 Clinical Emergency Hotline: <strong>{COMPANY_INFO.emergencyPhone}</strong></span>
          </div>
          <div className="utility-admin-link">
            {role === 'nurse' ? (
              <Link to="/nurse/overview" className="admin-access-pill">
                <Stethoscope size={14} />
                <span>Nurse Dashboard</span>
              </Link>
            ) : (
              <Link to="/admin/login" className="admin-access-pill">
                <ShieldCheck size={14} />
                <span>Admin Portal</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar-container">
        <div className="container nav-content">
          {/* Logo */}
          <Link to="/" className="nav-logo" aria-label="CarePulse Home">
            <div className="logo-icon-wrap">
              <Activity size={24} className="logo-svg" />
            </div>
            <div className="logo-text">
              <span className="logo-title">Care<span>Pulse</span></span>
              <span className="logo-subtitle">Nursing Consultancy</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="nav-links-desktop">
            {PUBLIC_NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `nav-link-item ${isActive ? 'nav-link-active' : ''}`
                  }
                  end={link.path === '/'}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Action: Book Appointment CTA + Auth / Profile */}
          <div className="nav-actions-desktop">
            <NavLink
              to="/book-appointment"
              className={({ isActive }) =>
                `nav-cta-book-btn ${isActive ? 'nav-cta-book-active' : ''}`
              }
            >
              <CalendarCheck size={16} />
              <span>Book Appointment</span>
            </NavLink>

            {!isAuthenticated ? (
              <div className="nav-auth-buttons">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/login')}
                  className="nav-login-btn"
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/register')}
                  className="nav-register-btn"
                >
                  Register
                </Button>
              </div>
            ) : (
              <div className="profile-dropdown-wrap" ref={profileMenuRef}>
                <button
                  type="button"
                  className="nav-profile-trigger"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  aria-label="User profile menu"
                >
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                    alt={user?.name || user?.fullName || 'User'}
                    className="nav-avatar-img"
                  />
                  <span className="nav-avatar-name">{user?.name || user?.fullName || 'My Account'}</span>
                  <ChevronDown size={14} className="nav-chevron" />
                </button>

                {isProfileMenuOpen && (
                  <div className="nav-profile-menu">
                    <div className="profile-menu-header">
                      <strong>{user?.name || user?.fullName || 'User'}</strong>
                      <span>{user?.email || 'user@carepulse.com'}</span>
                      {user?.phone && <small>{user.phone}</small>}
                      <span className="profile-role-badge">{role.toUpperCase()}</span>
                    </div>

                    <div className="profile-menu-items">
                      <Link to="/profile" className="profile-menu-link">
                        <User size={16} />
                        <span>My Profile</span>
                      </Link>

                      <Link to="/profile/requests" className="profile-menu-link">
                        <Receipt size={16} />
                        <span>Care Requests & Approvals</span>
                      </Link>

                      <Link to="/profile/booking-history" className="profile-menu-link">
                        <Calendar size={16} />
                        <span>Booking History</span>
                      </Link>

                      <Link to="/profile/nurse-replacement" className="profile-menu-link">
                        <RefreshCw size={16} />
                        <span>Request Nurse Replacement</span>
                      </Link>

                      {role === 'nurse' && (
                        <Link to="/nurse/overview" className="profile-menu-link nurse-highlight-link">
                          <Stethoscope size={16} />
                          <span>Nurse Dashboard</span>
                        </Link>
                      )}

                      {role === 'admin' && (
                        <Link to="/admin/overview" className="profile-menu-link admin-highlight-link">
                          <LayoutDashboard size={16} />
                          <span>Admin Dashboard</span>
                        </Link>
                      )}

                      <button
                        type="button"
                        className="profile-menu-logout"
                        onClick={handleLogout}
                      >
                        <LogOut size={16} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'drawer-open' : ''}`}>
        <div className="mobile-nav-inner">
          <ul className="mobile-nav-links">
            {PUBLIC_NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `mobile-link-item ${isActive ? 'mobile-link-active' : ''}`
                  }
                  end={link.path === '/'}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Book Appointment CTA */}
          <div className="mobile-cta-box">
            <NavLink
              to="/book-appointment"
              className={({ isActive }) =>
                `mobile-cta-book-btn ${isActive ? 'mobile-cta-book-active' : ''}`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <CalendarCheck size={18} />
              <span>Book Appointment</span>
            </NavLink>
          </div>

          <div className="mobile-actions">
            {!isAuthenticated ? (
              <div className="mobile-auth-btn-stack">
                <Button
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate('/login');
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate('/register');
                  }}
                >
                  Register
                </Button>
              </div>
            ) : (
              <div className="mobile-logged-user-box">
                <div className="mobile-user-summary">
                  <img
                    src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                    alt="avatar"
                    className="nav-avatar-img"
                  />
                  <div>
                    <strong>{user?.name || user?.fullName}</strong>
                    <span>{user?.email}</span>
                  </div>
                </div>

                <div className="mobile-profile-links">
                  <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>My Profile</Link>
                  <Link to="/profile/requests" onClick={() => setIsMobileMenuOpen(false)}>Care Requests & Approvals</Link>
                  <Link to="/profile/booking-history" onClick={() => setIsMobileMenuOpen(false)}>Booking History</Link>
                  <Link to="/profile/nurse-replacement" onClick={() => setIsMobileMenuOpen(false)}>Nurse Replacement</Link>
                  {role === 'nurse' && (
                    <Link to="/nurse/overview" onClick={() => setIsMobileMenuOpen(false)}>Nurse Dashboard</Link>
                  )}
                  {role === 'admin' && (
                    <Link to="/admin/overview" onClick={() => setIsMobileMenuOpen(false)}>Admin Dashboard</Link>
                  )}
                  <button type="button" className="mobile-logout-text" onClick={handleLogout}>Sign Out</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
