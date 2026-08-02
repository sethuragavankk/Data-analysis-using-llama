import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ myManualRequestsCount = 0, onOpenRequests, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userName, setUserName] = useState('User');
  const [userRole, setUserRole] = useState('user');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser && parsedUser.name) setUserName(parsedUser.name);
        if (parsedUser && parsedUser.role) setUserRole(parsedUser.role);
      }
    } catch (err) {
      console.error('Failed to parse user data', err);
    }
  }, []);

  const handleLogoutAction = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    
    if (onLogout) {
      onLogout(); // This triggers setIsAuthenticated(false) in App.jsx
    }
    
    navigate('/login', { replace: true });
  };

  return (
    <header className="app-header-pro">
      <div className="header-container">
        
        {/* Brand / Logo */}
        <div className="header-brand" onClick={() => navigate('/dashboard')}>
          <div className="brand-logo-icon">🧠</div>
          <div className="brand-text">
            <h1>Revenue Lens <span>AI</span></h1>
            <span className="brand-sub">Llama 3B Suite</span>
          </div>
        </div>

        {/* Interactive Navigation Links */}
        <nav className="header-nav">
          <button 
            className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`} 
            onClick={() => navigate('/dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-link ${location.pathname === '/report_generation' ? 'active' : ''}`} 
            onClick={() => navigate('/report_generation')}
          >
            Reports
          </button>
          <button 
            className={`nav-link ${location.pathname === '/chat-rooms' || location.pathname.startsWith('/chat/') ? 'active' : ''}`} 
            onClick={() => navigate('/chat-rooms')}
          >
            Workspaces
          </button>
          <button 
            className={`nav-link ${location.pathname === '/history' ? 'active' : ''}`} 
            onClick={() => navigate('/history')}
          >
            History
          </button>
          {userRole === 'admin' && (
            <button 
              className={`nav-link admin-nav ${location.pathname === '/admin' ? 'active' : ''}`} 
              onClick={() => navigate('/admin')}
            >
              Admin Panel
            </button>
          )}
        </nav>

        {/* Action Controls & Profile Menu */}
        <div className="header-actions">
          
          {/* Requests Shortcut */}
          <button className="action-icon-btn" onClick={onOpenRequests} title="View Manual Requests">
            <span>📋 Requests</span>
            {myManualRequestsCount > 0 && <span className="notification-badge">{myManualRequestsCount}</span>}
          </button>

          {/* User Profile & Dropdown */}
          <div className="profile-menu-container">
            <div className="profile-chip" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <div className="avatar-circle">{userName.charAt(0).toUpperCase()}</div>
              <div className="profile-info-text">
                <span className="profile-name">{userName}</span>
                <span className="profile-role">{userRole.toUpperCase()}</span>
              </div>
              <span className={`dropdown-arrow ${dropdownOpen ? 'rotate' : ''}`}>▼</span>
            </div>

            {dropdownOpen && (
              <div className="profile-dropdown-menu animate-fade">
                <div className="dropdown-header-info">
                  <p>Signed in as</p>
                  <strong>{userName}</strong>
                </div>
                <div className="dropdown-divider"></div>
                <button onClick={() => { setDropdownOpen(false); navigate('/payment'); }}>Billing & Subscription</button>
                <button onClick={() => { setDropdownOpen(false); navigate('/terms'); }}>Terms & Conditions</button>
                <div className="dropdown-divider"></div>
                <button 
                  className="dropdown-logout-btn" 
                  onClick={handleLogoutAction}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};

export default Header;