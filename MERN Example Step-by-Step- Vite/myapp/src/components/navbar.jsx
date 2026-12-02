import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      padding: '1rem 2rem'
    }}>
      <div className="container-fluid">
        <Link to="/" className="navbar-brand" style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          color: 'white',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
          letterSpacing: '0.5px'
        }}>
          📝 Todo List Maker
        </Link>
        <div className="navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="navbar-item">
              <Link to="/" className="nav-link" style={{
                color: 'white',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                transition: 'all 0.3s ease',
                marginRight: '0.5rem'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}>
                ✅ Tasks
              </Link>
            </li>
            <li className="navbar-item">
              <Link to="/create" className="nav-link" style={{
                color: 'white',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
              }}>
                ➕ Add A Task
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
