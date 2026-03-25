import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-icon">🏢</span>
        <span className="nav-title">MeetingRooms</span>
      </div>
      <div className="nav-right">
        <div className="nav-user">
          <span className={`role-badge ${user?.role}`}>{user?.role}</span>
          <span className="user-name">{user?.name}</span>
        </div>
        <button className="btn-logout" onClick={logout}>
          Sign Out
        </button>
      </div>
    </nav>
  );
}
