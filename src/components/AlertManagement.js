import React, { useState, useEffect } from 'react';
import './AlertManagement.css';

const AlertManagement = ({ onBack }) => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'Downtown B',
      severity: 'CRITICAL',
      status: 'ACTIVE',
      message: 'Temperature exceeded safe threshold (32.1°C). Immediate attention required.',
      timestamp: '7:46:56 pm',
      investigating: false,
      acknowledged: false
    },
    {
      id: 2,
      type: 'Industrial Zone',
      severity: 'WARNING',
      status: 'ACKNOWLEDGED',
      message: 'Air quality index dropping. Monitor closely.',
      timestamp: '7:28:56 pm',
      investigating: false,
      acknowledged: true
    },
    {
      id: 3,
      type: 'Transit Center',
      severity: 'WARNING',
      status: 'INVESTIGATING',
      message: 'Unusual humidity pattern detected.',
      timestamp: '7:08:56 pm',
      investigating: true,
      acknowledged: false
    },
    {
      id: 4,
      type: 'Commercial Hub',
      severity: 'INFO',
      status: 'RESOLVED',
      message: 'Scheduled maintenance reminder.',
      timestamp: '6:08:56 pm',
      investigating: false,
      acknowledged: false
    }
  ]);

  const [chartData, setChartData] = useState([
    { time: '00:00', value: 2 },
    { time: '04:00', value: 1 },
    { time: '08:00', value: 5 },
    { time: '12:00', value: 8 },
    { time: '16:00', value: 7 },
    { time: '20:00', value: 3 }
  ]);

  const [hoveredPoint, setHoveredPoint] = useState(null);

  const stats = {
    total: alerts.length,
    active: alerts.filter(a => a.status === 'ACTIVE').length,
    critical: alerts.filter(a => a.severity === 'CRITICAL').length,
    resolved: alerts.filter(a => a.status === 'RESOLVED').length
  };

  const handleAcknowledge = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true, status: 'ACKNOWLEDGED' } : alert
    ));
  };

  const handleInvestigate = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, investigating: !alert.investigating, status: alert.investigating ? 'ACTIVE' : 'INVESTIGATING' } : alert
    ));
  };

  const handleFlagMaintenance = (id) => {
    alert('Maintenance team has been notified for alert #' + id);
  };

  const handleAcknowledgeAll = () => {
    setAlerts(alerts.map(alert => 
      alert.status === 'ACTIVE' ? { ...alert, acknowledged: true, status: 'ACKNOWLEDGED' } : alert
    ));
  };

  const handleExportReport = () => {
    alert('Exporting alert report...');
  };

  const handleConfigureAlerts = () => {
    alert('Opening alert configuration...');
  };

  // Calculate chart path
  const chartWidth = 300;
  const chartHeight = 150;
  const maxValue = Math.max(...chartData.map(d => d.value));
  const points = chartData.map((d, i) => {
    const x = (i / (chartData.length - 1)) * chartWidth;
    const y = chartHeight - (d.value / maxValue) * chartHeight;
    return { x, y, value: d.value, time: d.time };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');
  const areaD = `${pathD} L ${chartWidth},${chartHeight} L 0,${chartHeight} Z`;

  return (
    <div className="alert-management">
      {/* Header */}
      <header className="alert-header">
        <div className="header-left">
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="alert-icon-header">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 4L4 28H28L16 4Z" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M16 12V18" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="16" cy="23" r="1" fill="#F59E0B"/>
            </svg>
          </div>
          <div className="header-title">
            <h1>Alert Management</h1>
            <p>Monitor and respond to system alerts</p>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="alert-stats">
        <div className="stat-card-alert">
          <span className="stat-label-alert">Total Alerts</span>
          <span className="stat-value-alert">{stats.total}</span>
        </div>
        <div className="stat-card-alert active-card">
          <span className="stat-label-alert">Active</span>
          <span className="stat-value-alert active-value">{stats.active}</span>
        </div>
        <div className="stat-card-alert critical-card">
          <span className="stat-label-alert">Critical</span>
          <span className="stat-value-alert critical-value">{stats.critical}</span>
        </div>
        <div className="stat-card-alert resolved-card">
          <span className="stat-label-alert">Resolved</span>
          <span className="stat-value-alert resolved-value">{stats.resolved}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="alert-content">
        {/* Alerts List */}
        <div className="alerts-section">
          <h2>Current Alerts</h2>
          <div className="alerts-list">
            {alerts.map((alert) => (
              <div key={alert.id} className={`alert-card ${alert.severity.toLowerCase()}`}>
                <div className="alert-card-header">
                  <div className="alert-info">
                    <div className="alert-type-badge">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 2L2 14H14L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                        <path d="M8 6V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        <circle cx="8" cy="11.5" r="0.5" fill="currentColor"/>
                      </svg>
                      <span className="type-label">AREA</span>
                      <span className="type-value">{alert.type}</span>
                    </div>
                    <div className="alert-badges">
                      <span className={`severity-badge ${alert.severity.toLowerCase()}`}>{alert.severity}</span>
                      <span className={`status-badge ${alert.status.toLowerCase()}`}>{alert.status}</span>
                    </div>
                  </div>
                  <div className="alert-message">{alert.message}</div>
                  <div className="alert-timestamp">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="7" cy="7" r="6" stroke="#64748B" strokeWidth="1.5"/>
                      <path d="M7 3.5V7L9 9" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <span>{alert.timestamp}</span>
                  </div>
                </div>
                
                <div className="alert-actions">
                  <button 
                    className={`action-btn acknowledge-btn ${alert.acknowledged ? 'active' : ''}`}
                    onClick={() => handleAcknowledge(alert.id)}
                    disabled={alert.acknowledged}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13 4L6 11L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {alert.acknowledged ? 'Acknowledged' : 'Acknowledge'}
                  </button>
                  
                  <button 
                    className={`action-btn investigate-btn ${alert.investigating ? 'active' : ''}`}
                    onClick={() => handleInvestigate(alert.id)}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    {alert.investigating ? 'Investigating' : 'Investigate'}
                  </button>
                  
                  <button 
                    className="action-btn maintenance-btn"
                    onClick={() => handleFlagMaintenance(alert.id)}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 8L8 2L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 2V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    Flag for Maintenance
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="alert-sidebar">
          {/* Alert Frequency Chart */}
          <div className="frequency-chart-container">
            <h3>Alert Frequency (24h)</h3>
            <svg 
              className="frequency-chart" 
              viewBox={`0 0 ${chartWidth + 40} ${chartHeight + 40}`}
              onMouseLeave={() => setHoveredPoint(null)}
            >
              <defs>
                <linearGradient id="alertGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#00D9FF" stopOpacity="0"/>
                </linearGradient>
              </defs>
              
              {/* Y-axis labels */}
              <text x="25" y="15" textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="500">8</text>
              <text x="25" y={chartHeight/3 + 15} textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="500">6</text>
              <text x="25" y={(chartHeight/3)*2 + 15} textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="500">4</text>
              <text x="25" y={chartHeight + 15} textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="500">2</text>
              <text x="25" y={chartHeight + 30} textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="500">0</text>
              
              <g transform="translate(40, 10)">
                {/* Grid lines */}
                <line x1="0" y1="0" x2={chartWidth} y2="0" stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1" strokeDasharray="4 4"/>
                <line x1="0" y1={chartHeight/4} x2={chartWidth} y2={chartHeight/4} stroke="rgba(71, 85, 105, 0.2)" strokeWidth="1" strokeDasharray="4 4"/>
                <line x1="0" y1={chartHeight/2} x2={chartWidth} y2={chartHeight/2} stroke="rgba(71, 85, 105, 0.2)" strokeWidth="1" strokeDasharray="4 4"/>
                <line x1="0" y1={(chartHeight/4)*3} x2={chartWidth} y2={(chartHeight/4)*3} stroke="rgba(71, 85, 105, 0.2)" strokeWidth="1" strokeDasharray="4 4"/>
                <line x1="0" y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="rgba(71, 85, 105, 0.3)" strokeWidth="1"/>
                
                {/* Vertical grid lines */}
                {points.map((point, i) => (
                  <line 
                    key={i}
                    x1={point.x} 
                    y1="0" 
                    x2={point.x} 
                    y2={chartHeight} 
                    stroke="rgba(71, 85, 105, 0.15)" 
                    strokeWidth="1" 
                    strokeDasharray="4 4"
                  />
                ))}
                
                {/* Area */}
                <path d={areaD} fill="url(#alertGradient)" />
                
                {/* Line */}
                <path 
                  d={pathD} 
                  fill="none" 
                  stroke="#00D9FF" 
                  strokeWidth="3" 
                  className="chart-line-alert"
                />
                
                {/* Points */}
                {points.map((point, i) => (
                  <g key={i}>
                    <circle 
                      cx={point.x} 
                      cy={point.y} 
                      r={hoveredPoint === i ? 7 : 5} 
                      fill="#00D9FF"
                      className="chart-point"
                      onMouseEnter={() => setHoveredPoint(i)}
                      style={{ cursor: 'pointer' }}
                    />
                    {hoveredPoint === i && (
                      <g>
                        <rect 
                          x={point.x - 45} 
                          y={point.y - 60} 
                          width="90" 
                          height="50" 
                          fill="rgba(15, 23, 42, 0.95)" 
                          stroke="#00D9FF"
                          strokeWidth="1.5"
                          rx="6"
                        />
                        <text 
                          x={point.x} 
                          y={point.y - 38} 
                          textAnchor="middle" 
                          fill="#94A3B8" 
                          fontSize="13"
                          fontWeight="400"
                        >
                          {point.time}
                        </text>
                        <text 
                          x={point.x} 
                          y={point.y - 20} 
                          textAnchor="middle" 
                          fill="#00D9FF" 
                          fontSize="16"
                          fontWeight="600"
                        >
                          count : {point.value}
                        </text>
                      </g>
                    )}
                  </g>
                ))}
                
                {/* X-axis labels */}
                {chartData.map((d, i) => (
                  <text 
                    key={i}
                    x={points[i].x} 
                    y={chartHeight + 20} 
                    textAnchor="middle" 
                    fill="#94A3B8" 
                    fontSize="12"
                    fontWeight="500"
                  >
                    {d.time}
                  </text>
                ))}
              </g>
            </svg>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <button className="quick-action-btn primary" onClick={handleAcknowledgeAll}>
              Acknowledge All
            </button>
            <button className="quick-action-btn secondary" onClick={handleExportReport}>
              Export Report
            </button>
            <button className="quick-action-btn secondary" onClick={handleConfigureAlerts}>
              Configure Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertManagement;
