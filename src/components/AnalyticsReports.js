import React, { useState, useEffect } from 'react';
import './AnalyticsReports.css';

const AnalyticsReports = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState('Last 7 Days');
  const [sensorFilter, setSensorFilter] = useState('All Sensors');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [hoveredTrendPoint, setHoveredTrendPoint] = useState(null);
  const [hoveredActivityPoint, setHoveredActivityPoint] = useState(null);

  // Anomaly Detection Trends Data
  const trendData = [
    { date: 'Oct 1', critical: 8, total: 15 },
    { date: 'Oct 2', critical: 12, total: 18 },
    { date: 'Oct 3', critical: 6, total: 10 },
    { date: 'Oct 4', critical: 4, total: 8 },
    { date: 'Oct 5', critical: 10, total: 20 },
    { date: 'Oct 6', critical: 4, total: 14 },
    { date: 'Oct 7', critical: 8, total: 16 },
    { date: 'Oct 8', critical: 6, total: 12 }
  ];

  // Sensor Uptime Statistics
  const uptimeData = [
    { name: 'Downtown A', uptime: 98 },
    { name: 'Downtown B', uptime: 92 },
    { name: 'Park Central', uptime: 97 },
    { name: 'Industrial Zone', uptime: 95 },
    { name: 'Residential A', uptime: 99 },
    { name: 'Commercial Hub', uptime: 96 }
  ];

  // 24-Hour Activity Pattern - Static data
  const activityData = [
    { hour: 0, value: 25 },
    { hour: 1, value: 20 },
    { hour: 2, value: 18 },
    { hour: 3, value: 22 },
    { hour: 4, value: 28 },
    { hour: 5, value: 35 },
    { hour: 6, value: 42 },
    { hour: 7, value: 48 },
    { hour: 8, value: 52 },
    { hour: 9, value: 55 },
    { hour: 10, value: 58 },
    { hour: 11, value: 60 },
    { hour: 12, value: 62 },
    { hour: 13, value: 60 },
    { hour: 14, value: 58 },
    { hour: 15, value: 55 },
    { hour: 16, value: 52 },
    { hour: 17, value: 50 },
    { hour: 18, value: 48 },
    { hour: 19, value: 45 },
    { hour: 20, value: 40 },
    { hour: 21, value: 35 },
    { hour: 22, value: 30 },
    { hour: 23, value: 28 }
  ];

  // Anomaly Type Distribution
  const distributionData = [
    { type: 'Temperature', percentage: 35, color: '#F59E0B' },
    { type: 'Air Quality', percentage: 25, color: '#10B981' },
    { type: 'Humidity', percentage: 20, color: '#00D9FF' },
    { type: 'Malfunction', percentage: 15, color: '#EF4444' },
    { type: 'Other', percentage: 5, color: '#8B5CF6' }
  ];

  // Calculate pie chart paths
  const calculatePieChart = () => {
    let currentAngle = -90;
    return distributionData.map(item => {
      const angle = (item.percentage / 100) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;
      
      const x1 = 100 + 80 * Math.cos((startAngle * Math.PI) / 180);
      const y1 = 100 + 80 * Math.sin((startAngle * Math.PI) / 180);
      const x2 = 100 + 80 * Math.cos((endAngle * Math.PI) / 180);
      const y2 = 100 + 80 * Math.sin((endAngle * Math.PI) / 180);
      
      const largeArc = angle > 180 ? 1 : 0;
      const path = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;
      
      currentAngle = endAngle;
      return { ...item, path };
    });
  };

  const pieChartData = calculatePieChart();

  // Trend chart calculations
  const trendWidth = 380;
  const trendHeight = 160;
  const maxTotal = Math.max(...trendData.map(d => d.total));
  const padding = 20;
  
  const trendPoints = trendData.map((d, i) => ({
    x: padding + (i / (trendData.length - 1)) * (trendWidth - padding * 2),
    critical: trendHeight - (d.critical / maxTotal) * (trendHeight - 20),
    total: trendHeight - (d.total / maxTotal) * (trendHeight - 20),
    date: d.date,
    criticalValue: d.critical,
    totalValue: d.total
  }));

  const criticalPath = trendPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.critical}`).join(' ');
  const totalPath = trendPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.total}`).join(' ');

  // Activity chart calculations
  const activityWidth = 520;
  const activityHeight = 120;
  const maxActivity = 80; // Fixed max value for consistent scale
  
  const activityPoints = activityData.map((d, i) => ({
    x: (i / (activityData.length - 1)) * activityWidth,
    y: activityHeight - (d.value / maxActivity) * activityHeight,
    hour: d.hour,
    value: d.value
  }));

  const activityPath = activityPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');

  return (
    <div className="analytics-reports">
      {/* Header */}
      <header className="analytics-header">
        <div className="header-left">
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="analytics-icon-header">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 28V12L16 4L28 12V28" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10 28V18H22V28" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="header-title">
            <h1>Analytics & Reports</h1>
            <p>Historical trends and system performance</p>
          </div>
        </div>
        <button className="export-report-btn">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 10V13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M8 2V10M8 10L11 7M8 10L5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Export Report
        </button>
      </header>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 4H14M4 8H12M6 12H10" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="filter-select">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
          </select>
        </div>
        <div className="filter-group">
          <select value={sensorFilter} onChange={(e) => setSensorFilter(e.target.value)} className="filter-select">
            <option>All Sensors</option>
            <option>Temperature Sensors</option>
            <option>Air Quality Sensors</option>
          </select>
        </div>
        <div className="filter-group">
          <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className="filter-select">
            <option>All Locations</option>
            <option>Downtown</option>
            <option>Industrial Zone</option>
          </select>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Response Time</div>
          <div className="metric-value">125 <span className="metric-unit">ms</span></div>
          <div className="metric-change positive">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9V3M6 3L3 6M6 3L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            +2.3% from last week
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Detection Rate</div>
          <div className="metric-value">96.5 <span className="metric-unit">%</span></div>
          <div className="metric-change positive">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9V3M6 3L3 6M6 3L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            +2.3% from last week
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">False Positives</div>
          <div className="metric-value">3.2 <span className="metric-unit">%</span></div>
          <div className="metric-change positive">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9V3M6 3L3 6M6 3L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            +2.5% from last week
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Data Throughput</div>
          <div className="metric-value">847 <span className="metric-unit">KB/s</span></div>
          <div className="metric-change positive">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9V3M6 3L3 6M6 3L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            +2.7% from last week
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Anomaly Detection Trends */}
        <div className="chart-container trend-chart">
          <h3>Anomaly Detection Trends</h3>
          <svg 
            className="trend-svg" 
            viewBox={`0 0 ${trendWidth + 80} ${trendHeight + 80}`}
            onMouseLeave={() => setHoveredTrendPoint(null)}
          >
            <g transform="translate(50, 30)">
              {/* Y-axis labels */}
              <text x="-15" y="5" textAnchor="end" fill="#64748B" fontSize="11">24</text>
              <text x="-15" y={trendHeight/3 + 5} textAnchor="end" fill="#64748B" fontSize="11">18</text>
              <text x="-15" y={(trendHeight/3)*2 + 5} textAnchor="end" fill="#64748B" fontSize="11">12</text>
              <text x="-15" y={trendHeight - 10} textAnchor="end" fill="#64748B" fontSize="11">6</text>
              <text x="-15" y={trendHeight + 5} textAnchor="end" fill="#64748B" fontSize="11">0</text>
              
              {/* Grid lines */}
              {[0, 1, 2, 3].map(i => (
                <line 
                  key={i}
                  x1="0" 
                  y1={(trendHeight/3) * i} 
                  x2={trendWidth} 
                  y2={(trendHeight/3) * i} 
                  stroke="rgba(71, 85, 105, 0.2)" 
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              ))}
              
              {/* Total Anomalies Line */}
              <path 
                d={totalPath} 
                fill="none" 
                stroke="#00D9FF" 
                strokeWidth="3" 
                className="chart-line-animated"
              />
              
              {/* Critical Anomalies Line */}
              <path 
                d={criticalPath} 
                fill="none" 
                stroke="#EF4444" 
                strokeWidth="3" 
                className="chart-line-animated"
                style={{ animationDelay: '0.3s' }}
              />
              
              {/* Points with hover areas */}
              {trendPoints.map((point, i) => (
                <g key={i}>
                  {/* Invisible hover area */}
                  <rect
                    x={point.x - 15}
                    y={0}
                    width={30}
                    height={trendHeight}
                    fill="transparent"
                    onMouseEnter={() => setHoveredTrendPoint(i)}
                    onMouseLeave={() => setHoveredTrendPoint(null)}
                    style={{ cursor: 'pointer' }}
                  />
                  
                  {/* Total Anomalies Point (Blue) */}
                  <circle 
                    cx={point.x} 
                    cy={point.total} 
                    r={hoveredTrendPoint === i ? 7 : 5} 
                    fill="#00D9FF"
                    className="chart-point-interactive"
                    style={{ pointerEvents: 'none' }}
                  />
                  
                  {/* Critical Anomalies Point (Red) */}
                  <circle 
                    cx={point.x} 
                    cy={point.critical} 
                    r={hoveredTrendPoint === i ? 7 : 5} 
                    fill="#EF4444"
                    className="chart-point-interactive"
                    style={{ pointerEvents: 'none' }}
                  />
                  
                  {hoveredTrendPoint === i && (
                    <g>
                      <rect 
                        x={i < 2 ? point.x + 15 : i > trendData.length - 3 ? point.x - 135 : point.x - 60} 
                        y={-80} 
                        width="120" 
                        height="60" 
                        fill="rgba(15, 23, 42, 0.98)" 
                        stroke="#00D9FF"
                        strokeWidth="2"
                        rx="8"
                        filter="drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))"
                      />
                      <text 
                        x={i < 2 ? point.x + 75 : i > trendData.length - 3 ? point.x - 75 : point.x} 
                        y={-58} 
                        textAnchor="middle" 
                        fill="#94A3B8" 
                        fontSize="12"
                        fontWeight="500"
                      >
                        {point.date}
                      </text>
                      <text 
                        x={i < 2 ? point.x + 75 : i > trendData.length - 3 ? point.x - 75 : point.x} 
                        y={-40} 
                        textAnchor="middle" 
                        fill="#EF4444" 
                        fontSize="12"
                        fontWeight="600"
                      >
                        Critical: {point.criticalValue}
                      </text>
                      <text 
                        x={i < 2 ? point.x + 75 : i > trendData.length - 3 ? point.x - 75 : point.x} 
                        y={-25} 
                        textAnchor="middle" 
                        fill="#00D9FF" 
                        fontSize="12"
                        fontWeight="600"
                      >
                        Total Anomalies: {point.totalValue}
                      </text>
                      
                      {/* Point labels below the chart */}
                      <text 
                        x={point.x} 
                        y={point.critical + 20} 
                        textAnchor="middle" 
                        fill="#EF4444" 
                        fontSize="9"
                        fontWeight="500"
                        opacity="0.8"
                      >
                        Critical
                      </text>
                      <text 
                        x={point.x} 
                        y={point.total + 20} 
                        textAnchor="middle" 
                        fill="#00D9FF" 
                        fontSize="9"
                        fontWeight="500"
                        opacity="0.8"
                      >
                        Total
                      </text>
                    </g>
                  )}
                </g>
              ))}
              
              {/* X-axis labels */}
              {trendData.map((d, i) => (
                <text 
                  key={i}
                  x={trendPoints[i].x} 
                  y={trendHeight + 25} 
                  textAnchor="middle" 
                  fill="#64748B" 
                  fontSize="11"
                >
                  {d.date}
                </text>
              ))}
            </g>
            
            {/* Legend - moved to top right */}
            <g transform={`translate(${trendWidth - 200}, -10)`}>
              <circle cx="0" cy="0" r="4" fill="#EF4444"/>
              <text x="10" y="4" fill="#EF4444" fontSize="11" fontWeight="500">Critical Anomalies</text>
              <circle cx="120" cy="0" r="4" fill="#00D9FF"/>
              <text x="130" y="4" fill="#00D9FF" fontSize="11" fontWeight="500">Total Anomalies</text>
            </g>
          </svg>
        </div>

        {/* Sensor Uptime Statistics */}
        <div className="chart-container uptime-chart">
          <h3>Sensor Uptime Statistics</h3>
          <div className="uptime-bars">
            {uptimeData.map((sensor, i) => (
              <div key={i} className="uptime-bar-container">
                <div className="uptime-bar-wrapper">
                  <div 
                    className="uptime-bar" 
                    style={{ 
                      height: `${sensor.uptime}%`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  >
                    <div className="uptime-value">{sensor.uptime}%</div>
                  </div>
                </div>
                <div className="uptime-label">{sensor.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Charts Grid */}
      <div className="charts-grid-bottom">
        {/* Anomaly Type Distribution */}
        <div className="chart-container pie-chart">
          <h3>Anomaly Type Distribution</h3>
          <div className="pie-chart-content">
            <svg viewBox="0 0 200 200" className="pie-svg">
              {pieChartData.map((item, i) => (
                <path 
                  key={i}
                  d={item.path} 
                  fill={item.color}
                  className="pie-slice"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </svg>
            <div className="pie-legend">
              {distributionData.map((item, i) => (
                <div key={i} className="pie-legend-item">
                  <div className="legend-color" style={{ background: item.color }}></div>
                  <span className="legend-text" style={{ color: item.color }}>
                    {item.type}: {item.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 24-Hour Activity Pattern */}
        <div className="chart-container activity-chart">
          <h3>24-Hour Activity Pattern</h3>
          <svg 
            className="activity-svg" 
            viewBox={`0 0 ${activityWidth + 60} ${activityHeight + 60}`}
            onMouseLeave={() => setHoveredActivityPoint(null)}
          >
            <g transform="translate(40, 20)">
              {/* Y-axis labels */}
              <text x="-10" y="0" textAnchor="end" fill="#64748B" fontSize="11">80</text>
              <text x="-10" y={activityHeight/2} textAnchor="end" fill="#64748B" fontSize="11">40</text>
              <text x="-10" y={activityHeight} textAnchor="end" fill="#64748B" fontSize="11">20</text>
              <text x="-10" y={activityHeight + 15} textAnchor="end" fill="#64748B" fontSize="11">0</text>
              
              {/* Grid lines */}
              {[0, 1, 2, 3].map(i => (
                <line 
                  key={i}
                  x1="0" 
                  y1={(activityHeight/3) * i} 
                  x2={activityWidth} 
                  y2={(activityHeight/3) * i} 
                  stroke="rgba(71, 85, 105, 0.2)" 
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              ))}
              
              {/* 3D Shadow Effect */}
              <path 
                d={activityPath} 
                fill="none" 
                stroke="rgba(139, 92, 246, 0.3)" 
                strokeWidth="5" 
                className="chart-line-3d-shadow"
                transform="translate(2, 4)"
              />
              
              {/* Activity Line with 3D effect */}
              <path 
                d={activityPath} 
                fill="none" 
                stroke="url(#activityGradient)" 
                strokeWidth="4" 
                className="chart-line-3d"
              />
              
              <defs>
                <linearGradient id="activityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              
              {/* Interactive Points with 3D effect */}
              {activityPoints.map((point, i) => (
                <g key={i}>
                  <>
                    {/* Shadow circle */}
                    <circle 
                      cx={point.x + 1} 
                      cy={point.y + 2} 
                      r="5" 
                      fill="rgba(0, 0, 0, 0.3)"
                      className="point-3d-shadow"
                    />
                    {/* Main circle */}
                    <circle 
                      cx={point.x} 
                      cy={point.y} 
                      r={hoveredActivityPoint === i ? 7 : 5} 
                      fill="url(#pointGradient)"
                      className="chart-point-3d-interactive"
                      onMouseEnter={() => setHoveredActivityPoint(i)}
                      style={{ cursor: 'pointer' }}
                    />
                    {/* Highlight */}
                    <circle 
                      cx={point.x - 1} 
                      cy={point.y - 1} 
                      r="2" 
                      fill="rgba(255, 255, 255, 0.6)"
                      style={{ pointerEvents: 'none' }}
                    />
                    
                    {/* Tooltip */}
                    {hoveredActivityPoint === i && (
                      <g>
                        <rect 
                          x={i < 3 ? point.x + 10 : i > activityData.length - 4 ? point.x - 90 : point.x - 40} 
                          y={point.y < activityHeight / 2 ? point.y + 15 : point.y - 55} 
                          width="80" 
                          height="40" 
                          fill="rgba(15, 23, 42, 0.98)" 
                          stroke="#8B5CF6"
                          strokeWidth="2"
                          rx="8"
                          filter="drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))"
                        />
                        <text 
                          x={i < 3 ? point.x + 50 : i > activityData.length - 4 ? point.x - 50 : point.x} 
                          y={point.y < activityHeight / 2 ? point.y + 33 : point.y - 37} 
                          textAnchor="middle" 
                          fill="#94A3B8" 
                          fontSize="11"
                          fontWeight="500"
                        >
                          {point.hour}:00
                        </text>
                        <text 
                          x={i < 3 ? point.x + 50 : i > activityData.length - 4 ? point.x - 50 : point.x} 
                          y={point.y < activityHeight / 2 ? point.y + 48 : point.y - 22} 
                          textAnchor="middle" 
                          fill="#8B5CF6" 
                          fontSize="13"
                          fontWeight="600"
                        >
                          Activity: {point.value}
                        </text>
                      </g>
                    )}
                  </>
                </g>
              ))}
              
              <defs>
                <radialGradient id="pointGradient">
                  <stop offset="0%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </radialGradient>
              </defs>
              
              {/* X-axis labels */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map((hour, i) => (
                <text 
                  key={i}
                  x={activityPoints[i].x} 
                  y={activityHeight + 25} 
                  textAnchor="middle" 
                  fill="#64748B" 
                  fontSize="10"
                >
                  {hour}
                </text>
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Report Summary */}
      <div className="report-summary">
        <h3>Report Summary</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Reporting Period</span>
            <span className="summary-value">October 1-8, 2025</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Anomalies Detected</span>
            <span className="summary-value">115 incidents</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">System Availability</span>
            <span className="summary-value">99.2% uptime</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsReports;
