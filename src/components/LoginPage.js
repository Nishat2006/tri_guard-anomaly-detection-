import React from 'react';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const handleLoginClick = (role) => {
    if (onLogin) {
      onLogin(role);
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        {/* Logo and Title */}
        <div className="logo-section">
          <div className="shield-icon">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M40 5L10 20V35C10 51.5 20.5 67 40 72.5C59.5 67 70 51.5 70 35V20L40 5Z" 
                stroke="url(#gradient)" 
                strokeWidth="2.5" 
                fill="none"
              />
              <defs>
                <linearGradient id="gradient" x1="40" y1="5" x2="40" y2="72.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00D9FF" />
                  <stop offset="1" stopColor="#0099FF" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 className="title">TriGuard</h1>
          <p className="subtitle">AI-Powered Trust for Smart Cities</p>
        </div>

        {/* Login Options */}
        <div className="login-options">
          {/* Admin Login */}
          <div className="login-card" onClick={() => onLogin('admin')}>
            <div className="icon-wrapper admin-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 10C20 12.2091 18.2091 14 16 14C13.7909 14 12 12.2091 12 10C12 7.79086 13.7909 6 16 6C18.2091 6 20 7.79086 20 10Z" stroke="white" strokeWidth="2"/>
                <path d="M24 22C24 24.2091 20.4183 26 16 26C11.5817 26 8 24.2091 8 22C8 19.7909 11.5817 18 16 18C20.4183 18 24 19.7909 24 22Z" stroke="white" strokeWidth="2"/>
                <circle cx="22" cy="10" r="3" stroke="white" strokeWidth="2"/>
              </svg>
            </div>
            <div className="card-text">
              <h3>Login as Admin</h3>
              <p>Full system access & control</p>
            </div>
          </div>

          {/* Operator Login */}
          <div className="login-card" onClick={() => onLogin('operator')}>
            <div className="icon-wrapper operator-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 16L14 18L20 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M28 16C28 22.6274 22.6274 28 16 28C9.37258 28 4 22.6274 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16Z" stroke="white" strokeWidth="2"/>
              </svg>
            </div>
            <div className="card-text">
              <h3>Login as Operator</h3>
              <p>Data verification & monitoring</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>Blockchain-Backed AI System for Anomaly Detection</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
