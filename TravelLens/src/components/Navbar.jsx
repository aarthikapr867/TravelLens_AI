import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Map, Camera, User, LayoutDashboard, LogOut, Compass, LogIn } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark glass-nav sticky-top py-2 px-md-4">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <Compass className="text-info" size={28} />
          <span className="font-heading fw-extrabold text-gradient fs-4">TravelLens AI</span>
        </Link>
        
        <button className="navbar-toggler border-0 shadow-none text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" style={{ filter: theme === 'light' ? 'invert(1)' : 'none' }}></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1 gap-lg-3 mt-2 mt-lg-0">
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-2 ${isActive ? 'text-primary' : (theme === 'light' ? 'text-secondary' : 'text-light')}`} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-2 ${isActive ? 'text-primary' : (theme === 'light' ? 'text-secondary' : 'text-light')}`} to="/destinations">
                Destinations
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-2 d-flex align-items-center gap-1 ${isActive ? 'text-primary' : (theme === 'light' ? 'text-secondary' : 'text-light')}`} to="/planner">
                <Map size={16} /> AI Trip Planner
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link fw-semibold px-2 d-flex align-items-center gap-1 ${isActive ? 'text-primary' : (theme === 'light' ? 'text-secondary' : 'text-light')}`} to="/gallery">
                <Camera size={16} /> Memory Lane
              </NavLink>
            </li>
          </ul>
          
          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            {/* Theme Toggle */}
            <div className="theme-switch text-dark" onClick={toggleTheme} title="Toggle Light/Dark Mode" style={{ color: theme === 'light' ? '#475569' : '#cbd5e1' }}>
              {theme === 'light' ? <Moon size={22} /> : <Sun size={22} className="text-warning" />}
            </div>

            {user ? (
              <div className="dropdown">
                <button className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2 rounded-pill px-3 py-1.5" type="button" id="userMenuButton" data-bs-toggle="dropdown" aria-expanded="false" style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
                  <User size={16} className="text-secondary" />
                  <span className="fw-medium">{user.first_name || user.username}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-2 p-2 rounded-3 bg-secondary" aria-labelledby="userMenuButton" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center gap-2 py-2 rounded-2 fw-medium" to="/profile" style={{ color: 'var(--text-primary)' }}>
                      <User size={16} /> My Profile
                    </Link>
                  </li>
                  {user.is_staff && (
                    <li>
                      <Link className="dropdown-item d-flex align-items-center gap-2 py-2 rounded-2 fw-medium text-info" to="/admin-dashboard">
                        <LayoutDashboard size={16} /> Admin Dashboard
                      </Link>
                    </li>
                  )}
                  <li><hr className="dropdown-divider" style={{ borderColor: 'var(--border-color)' }} /></li>
                  <li>
                    <button className="dropdown-item d-flex align-items-center gap-2 py-2 rounded-2 fw-medium text-danger" onClick={handleLogout}>
                      <LogOut size={16} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary rounded-pill px-4" to="/login">
                  <LogIn size={16} className="me-1" /> Login
                </Link>
                <Link className="btn btn-premium d-flex align-items-center" to="/register">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
