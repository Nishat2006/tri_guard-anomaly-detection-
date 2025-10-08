import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';
import BlockchainLog from './BlockchainLog';
import AlertManagement from './AlertManagement';
import AnalyticsReports from './AnalyticsReports';

const AdminDashboard = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sensors, setSensors] = useState([
    { id: 1, x: 25, y: 35, status: 'normal', pulse: 0 },
    { id: 2, x: 40, y: 25, status: 'critical', pulse: 0 },
    { id: 3, x: 55, y: 35, status: 'normal', pulse: 0 },
    { id: 4, x: 35, y: 50, status: 'warning', pulse: 0 },
    { id: 5, x: 48, y: 55, status: 'normal', pulse: 0 },
    { id: 6, x: 60, y: 45, status: 'warning', pulse: 0 },
    { id: 7, x: 38, y: 45, status: 'normal', pulse: 0 },
    { id: 8, x: 21, y: 52, status: 'normal', pulse: 0 }
  ]);

  const [liveData, setLiveData] = useState({
    temperature: 26.8,
    airQuality: 87.0,
    humidity: 59.0,
    activityLevel: 70.8
  });

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Add notification function
  const addNotification = (type, title, message, sensorId = null) => {
    const notification = {
      id: Date.now() + Math.random(),
      type, // 'critical', 'warning', 'info', 'success'
      title,
      message,
      sensorId,
      timestamp: new Date().toLocaleTimeString(),
      read: false
    };
    
    setNotifications(prev => [notification, ...prev.slice(0, 9)]); // Keep only 10 notifications
    
    // Auto-remove notification after 5 seconds for non-critical alerts
    if (type !== 'critical') {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, 5000);
    }
  };

  // Remove notification
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Mark notification as read
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Animate sensor pulses
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => prev.map(sensor => ({
        ...sensor,
        pulse: (sensor.pulse + 1) % 100
      })));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Animate live data with anomaly detection
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => {
        const newData = {
          temperature: parseFloat((parseFloat(prev.temperature) + (Math.random() - 0.5) * 0.2).toFixed(1)),
          airQuality: parseFloat(Math.max(0, Math.min(100, parseFloat(prev.airQuality) + (Math.random() - 0.5) * 2)).toFixed(1)),
          humidity: parseFloat(Math.max(0, Math.min(100, parseFloat(prev.humidity) + (Math.random() - 0.5) * 1)).toFixed(1)),
          activityLevel: parseFloat(Math.max(0, Math.min(100, parseFloat(prev.activityLevel) + (Math.random() - 0.5) * 3)).toFixed(1))
        };

        // Anomaly detection logic
        if (newData.temperature > 35) {
          addNotification('critical', 'Critical Temperature Alert', `Temperature reached ${newData.temperature}°C - Immediate action required!`);
        } else if (newData.temperature > 32) {
          addNotification('warning', 'Temperature Warning', `Temperature is ${newData.temperature}°C - Monitor closely`);
        }

        if (newData.airQuality > 95) {
          addNotification('critical', 'Air Quality Critical', `Air Quality Index: ${newData.airQuality} - Hazardous levels detected!`);
        } else if (newData.airQuality > 90) {
          addNotification('warning', 'Air Quality Alert', `Air Quality Index: ${newData.airQuality} - Poor air quality`);
        }

        if (newData.humidity > 85) {
          addNotification('warning', 'High Humidity Alert', `Humidity at ${newData.humidity}% - Risk of condensation`);
        }

        if (newData.activityLevel > 90) {
          addNotification('info', 'High Activity Detected', `Activity level: ${newData.activityLevel}% - Peak usage detected`);
        }

        return newData;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const normalCount = sensors.filter(s => s.status === 'normal').length;
  const warningCount = sensors.filter(s => s.status === 'warning').length;
  const criticalCount = sensors.filter(s => s.status === 'critical').length;

  // If blockchain view is selected, show BlockchainLog component
  if (currentView === 'blockchain') {
    return <BlockchainLog onBack={() => setCurrentView('dashboard')} />;
  }

  // If alert management view is selected, show AlertManagement component
  if (currentView === 'alerts') {
    return <AlertManagement onBack={() => setCurrentView('dashboard')} />;
  }

  // If analytics & reports view is selected, show AnalyticsReports component
  if (currentView === 'analytics') {
    return <AnalyticsReports onBack={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-header">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M16 2L4 8V14C4 20.6 8.2 26.8 16 29C23.8 26.8 28 20.6 28 14V8L16 2Z" 
                stroke="#00D9FF" 
                strokeWidth="1.5" 
                fill="none"
              />
            </svg>
          </div>
          <div className="header-title">
            <h1>TriGuard</h1>
            <p>Smart City Monitoring</p>
          </div>
        </div>
        <div className="header-right">
          <div 
            className={`notification-icon ${notifications.length > 0 ? 'has-notifications' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 6.66667C15 5.34058 14.4732 4.06881 13.5355 3.13113C12.5979 2.19345 11.3261 1.66667 10 1.66667C8.67392 1.66667 7.40215 2.19345 6.46447 3.13113C5.52678 4.06881 5 5.34058 5 6.66667C5 12.5 2.5 14.1667 2.5 14.1667H17.5C17.5 14.1667 15 12.5 15 6.66667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11.4417 17.5C11.2952 17.7526 11.0849 17.9622 10.8319 18.1079C10.5789 18.2537 10.292 18.3304 10 18.3304C9.70802 18.3304 9.42115 18.2537 9.16814 18.1079C8.91513 17.9622 8.70484 17.7526 8.55835 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {notifications.length > 0 && (
              <span className="notification-badge">{notifications.length}</span>
            )}
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V4.16667C2.5 3.72464 2.67559 3.30072 2.98816 2.98816C3.30072 2.67559 3.72464 2.5 4.16667 2.5H7.5" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.3333 14.1667L17.5 10L13.3333 5.83334" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M17.5 10H7.5" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="dashboard-nav">
        <button className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>Dashboard</button>
        <button className={`nav-item ${currentView === 'blockchain' ? 'active' : ''}`} onClick={() => setCurrentView('blockchain')}>Blockchain Log</button>
        <button className={`nav-item ${currentView === 'alerts' ? 'active' : ''}`} onClick={() => setCurrentView('alerts')}>Alert Management</button>
        <button className={`nav-item ${currentView === 'analytics' ? 'active' : ''}`} onClick={() => setCurrentView('analytics')}>Analytics & Reports</button>
      </nav>

      {/* Stats Cards */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Total Sensors</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-value">{sensors.length}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Normal</span>
            <div className="status-indicator normal"></div>
          </div>
          <div className="stat-value">{normalCount}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Warning</span>
            <div className="status-indicator warning"></div>
          </div>
          <div className="stat-value">{warningCount}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Critical</span>
            <div className="status-indicator critical"></div>
          </div>
          <div className="stat-value">{criticalCount}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* City Map */}
        <div className="content-left">
          <div className="city-map-container">
            <div className="map-header">
              <h2>City Overview</h2>
              <div className="view-toggle">
                <button className="toggle-btn active">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    <rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    <rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    <rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  City-Wide View
                </button>
                <button className="toggle-btn">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="8" cy="8" r="2" fill="currentColor"/>
                  </svg>
                  Sensor-Level View
                </button>
              </div>
            </div>
            
            <div className="city-map">
              {/* Satellite Image Background */}
              <div className="satellite-image">
                <img 
                  src="https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/77.2090,28.6139,11,0/800x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw"
                  alt="Delhi Satellite View"
                  className="map-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              
              {/* Overlay for better contrast */}
              <div className="map-overlay"></div>
              
              {/* Sensor Markers */}
              {sensors.map(sensor => (
                <div
                  key={sensor.id}
                  className={`sensor-marker ${sensor.status}`}
                  style={{
                    left: `${sensor.x}%`,
                    top: `${sensor.y}%`,
                    animationDelay: `${sensor.id * 0.2}s`
                  }}
                >
                  <div className="sensor-pulse"></div>
                  <div className="sensor-dot"></div>
                </div>
              ))}
              
              <div className="map-legend">
                <div className="legend-item">
                  <div className="legend-dot normal"></div>
                  <span>Normal</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot warning"></div>
                  <span>Warning</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot critical"></div>
                  <span>Critical</span>
                </div>
              </div>
            </div>
          </div>

          {/* Anomaly Chart */}
          <div className="anomaly-chart-container">
            <h2>Anomaly Score Over Time</h2>
            <div className="chart-wrapper">
              {/* Y-axis labels */}
              <div className="y-axis-labels">
                <span className="y-label">100</span>
                <span className="y-label">75</span>
                <span className="y-label">50</span>
                <span className="y-label">25</span>
                <span className="y-label">0</span>
              </div>
              
              {/* Chart SVG */}
              <div className="chart-content">
                <svg className="anomaly-chart" viewBox="0 0 700 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0"/>
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Grid lines */}
                  <line x1="0" y1="0" x2="700" y2="0" stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1"/>
                  <line x1="0" y1="50" x2="700" y2="50" stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1"/>
                  <line x1="0" y1="100" x2="700" y2="100" stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1"/>
                  <line x1="0" y1="150" x2="700" y2="150" stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1"/>
                  <line x1="0" y1="200" x2="700" y2="200" stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1"/>
                  
                  {/* Vertical grid lines */}
                  <line x1="0" y1="0" x2="0" y2="200" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="1"/>
                  <line x1="100" y1="0" x2="100" y2="200" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1"/>
                  <line x1="200" y1="0" x2="200" y2="200" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1"/>
                  <line x1="300" y1="0" x2="300" y2="200" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1"/>
                  <line x1="400" y1="0" x2="400" y2="200" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1"/>
                  <line x1="500" y1="0" x2="500" y2="200" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1"/>
                  <line x1="600" y1="0" x2="600" y2="200" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1"/>
                  <line x1="700" y1="0" x2="700" y2="200" stroke="rgba(71, 85, 105, 0.2)" strokeWidth="1"/>
                  
                  {/* Chart area fill */}
                  <path
                    d="M0,150 L30,120 L60,110 L90,100 L120,130 L150,120 L180,90 L210,70 L240,60 L270,80 L300,100 L330,110 L360,90 L390,70 L420,50 L450,60 L480,80 L510,100 L540,110 L570,100 L600,110 L630,120 L660,115 L700,120 L700,200 L0,200 Z"
                    fill="url(#chartGradient)"
                    stroke="none"
                  />
                  
                  {/* Chart line */}
                  <path
                    d="M0,150 L30,120 L60,110 L90,100 L120,130 L150,120 L180,90 L210,70 L240,60 L270,80 L300,100 L330,110 L360,90 L390,70 L420,50 L450,60 L480,80 L510,100 L540,110 L570,100 L600,110 L630,120 L660,115 L700,120"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    className="chart-line"
                    filter="url(#glow)"
                  />
                  
                  {/* Data points */}
                  <circle cx="0" cy="150" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="90" cy="100" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="180" cy="90" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="240" cy="60" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="300" cy="100" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="360" cy="90" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="420" cy="50" r="3" fill="#EF4444" className="data-point critical-point"/>
                  <circle cx="480" cy="80" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="540" cy="110" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="600" cy="110" r="3" fill="#F59E0B" className="data-point"/>
                  <circle cx="700" cy="120" r="3" fill="#F59E0B" className="data-point"/>
                </svg>
                
                <div className="chart-labels">
                  <span>20:00</span>
                  <span>21:00</span>
                  <span>22:00</span>
                  <span>23:00</span>
                  <span>0:00</span>
                  <span>1:00</span>
                  <span>2:00</span>
                  <span>3:00</span>
                  <span>4:00</span>
                  <span>5:00</span>
                  <span>6:00</span>
                  <span>7:00</span>
                  <span>8:00</span>
                  <span>9:00</span>
                  <span>10:00</span>
                  <span>11:00</span>
                  <span>12:00</span>
                  <span>13:00</span>
                  <span>14:00</span>
                  <span>15:00</span>
                  <span>16:00</span>
                  <span>17:00</span>
                  <span>18:00</span>
                  <span>19:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Data Streams */}
        <div className="content-right">
          <div className="live-data-container">
            <div className="live-data-header">
              <h2>Live Data Streams</h2>
              <div className="live-indicator">
                <div className="live-dot"></div>
                <span>Live</span>
              </div>
            </div>

            <div className="data-stream-item">
              <div className="stream-icon temperature">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 15C11.6569 15 13 13.6569 13 12C13 10.3431 11.6569 9 10 9C8.34315 9 7 10.3431 7 12C7 13.6569 8.34315 15 10 15Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 2V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M10 9V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="stream-content">
                <div className="stream-label">Temperature</div>
                <div className="stream-value">{liveData.temperature} °C</div>
                <div className="stream-bar">
                  <div className="stream-progress temperature" style={{width: `${(liveData.temperature / 50) * 100}%`}}></div>
                </div>
              </div>
            </div>

            <div className="data-stream-item">
              <div className="stream-icon air-quality">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 10H7C8.10457 10 9 9.10457 9 8C9 6.89543 8.10457 6 7 6H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M3 14H9C10.6569 14 12 12.6569 12 11C12 9.34315 10.6569 8 9 8H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="stream-content">
                <div className="stream-label">Air Quality</div>
                <div className="stream-value">{liveData.airQuality} AQI</div>
                <div className="stream-bar">
                  <div className="stream-progress air-quality" style={{width: `${liveData.airQuality}%`}}></div>
                </div>
              </div>
            </div>

            <div className="data-stream-item">
              <div className="stream-icon humidity">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 2C10 2 4 8 4 12C4 15.3137 6.68629 18 10 18C13.3137 18 16 15.3137 16 12C16 8 10 2 10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="stream-content">
                <div className="stream-label">Humidity</div>
                <div className="stream-value">{liveData.humidity} %</div>
                <div className="stream-bar">
                  <div className="stream-progress humidity" style={{width: `${liveData.humidity}%`}}></div>
                </div>
              </div>
            </div>

            <div className="data-stream-item">
              <div className="stream-icon activity">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10H6L8 4L12 16L14 10H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="stream-content">
                <div className="stream-label">Activity Level</div>
                <div className="stream-value">{liveData.activityLevel} %</div>
                <div className="stream-bar">
                  <div className="stream-progress activity" style={{width: `${liveData.activityLevel}%`}}></div>
                </div>
              </div>
            </div>

            <div className="system-status">
              <div className="status-header">
                <span>System Status</span>
                <div className="status-indicator-dot operational"></div>
              </div>
              <div className="status-text">All Systems Operational</div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Panel */}
      {showNotifications && (
        <div className="notification-panel">
          <div className="notification-header">
            <h3>Notifications</h3>
            <div className="notification-actions">
              {notifications.length > 0 && (
                <button className="clear-all-btn" onClick={clearAllNotifications}>
                  Clear All
                </button>
              )}
              <button className="close-btn" onClick={() => setShowNotifications(false)}>
                ×
              </button>
            </div>
          </div>
          <div className="notification-list">
            {notifications.length === 0 ? (
              <div className="no-notifications">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M36 16C36 12.8174 34.7357 9.76516 32.4853 7.51472C30.2348 5.26428 27.1826 4 24 4C20.8174 4 17.7652 5.26428 15.5147 7.51472C13.2643 9.76516 12 12.8174 12 16C12 30 6 34 6 34H42C42 34 36 30 36 16Z" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M27.46 42C27.1084 42.6056 26.6061 43.1149 26.0007 43.4805C25.3952 43.8461 24.7058 44.0529 24 44.0529C23.2942 44.0529 22.6048 43.8461 21.9993 43.4805C21.3939 43.1149 20.8916 42.6056 20.54 42" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`notification-item ${notification.type} ${notification.read ? 'read' : 'unread'}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-icon">
                    {notification.type === 'critical' && (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 6V10M10 14H10.01M19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1C14.9706 1 19 5.02944 19 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {notification.type === 'warning' && (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM10 8.5v3M10 15h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {notification.type === 'info' && (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 14V10M10 6H10.01M19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1C14.9706 1 19 5.02944 19 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {notification.type === 'success' && (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="currentColor"/>
                      </svg>
                    )}
                  </div>
                  <div className="notification-content">
                    <div className="notification-title">{notification.title}</div>
                    <div className="notification-message">{notification.message}</div>
                    <div className="notification-time">{notification.timestamp}</div>
                  </div>
                  <button 
                    className="remove-notification"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeNotification(notification.id);
                    }}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Notification Overlay */}
      {showNotifications && (
        <div 
          className="notification-overlay" 
          onClick={() => setShowNotifications(false)}
        ></div>
      )}
    </div>
  );
};

export default AdminDashboard;
