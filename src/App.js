import React, { useState } from 'react';
import './App.css';
import LoginPage from './components/LoginPage';
import AdminDashboard from './components/AdminDashboard';
import OperatorDashboard from './components/OperatorDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (userType) => {
    setCurrentUser(userType);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="App">
      {!currentUser ? (
        <LoginPage onLogin={handleLogin} />
      ) : currentUser === 'admin' ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : currentUser === 'operator' ? (
        <OperatorDashboard onLogout={handleLogout} />
      ) : (
        <div>Invalid user type</div>
      )}
    </div>
  );
}

export default App;
