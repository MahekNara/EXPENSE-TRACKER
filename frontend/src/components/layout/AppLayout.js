import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ShieldIcon from '../common/ShieldIcon';

const AppLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user
    ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase()
    : 'U';

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <ShieldIcon size={32} color="#ffffff" className="sidebar-logo" />
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            title="Dashboard"
          >
            <LayoutDashboard size={20} />
          </NavLink>
          <NavLink
            to="/transactions"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            title="Transactions"
          >
            <ArrowLeftRight size={20} />
          </NavLink>
        </nav>
      </aside>

      <div className="main-content">
        <header className="app-header">
          <div className="header-brand">
            <ShieldIcon size={28} color="#3b3bd4" />
            <span>Expense Tracker</span>
          </div>
          <div className="header-actions">
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
            <div className="user-avatar" title={user?.firstName}>{initials}</div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
