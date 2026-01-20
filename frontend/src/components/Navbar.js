import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <nav className="nav">
      <div className="nav-container">
        <Link to="/dashboard" className="nav-brand">
          GetYoPhysique
        </Link>
        <ul className="nav-links">
          <li>
            <Link 
              to="/dashboard" 
              className={location.pathname === '/dashboard' ? 'active' : ''}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/workout" 
              className={location.pathname === '/workout' ? 'active' : ''}
            >
              Workout
            </Link>
          </li>
          <li>
            <Link 
              to="/diet" 
              className={location.pathname === '/diet' ? 'active' : ''}
            >
              Diet
            </Link>
          </li>
          <li>
            <Link 
              to="/progress" 
              className={location.pathname === '/progress' ? 'active' : ''}
            >
              Progress
            </Link>
          </li>
          <li>
            <Link 
              to="/chatbot" 
              className={location.pathname === '/chatbot' ? 'active' : ''}
            >
              AI Assistant
            </Link>
          </li>
          <li>
            <Link 
              to="/profile" 
              className={location.pathname === '/profile' ? 'active' : ''}
            >
              Profile
            </Link>
          </li>
          <li>
            <button 
              onClick={onLogout} 
              className="btn btn-secondary"
              style={{ fontSize: '14px', padding: '8px 16px' }}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

