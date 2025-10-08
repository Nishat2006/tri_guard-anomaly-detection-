import React, { useState, useEffect } from 'react';
import './BlockchainLog.css';

const BlockchainLog = ({ onBack }) => {
  const [blockchainRecords, setBlockchainRecords] = useState([
    {
      id: 1,
      type: 'Downtown B',
      badge: 'Confidence: 94%',
      badgeColor: 'critical',
      category: 'Temperature Spike',
      timestamp: '8/10/2025, 7:03:23 pm',
      blockNumber: '#1,542,891',
      transactionHash: '0x7f99a9...11a9f1b2',
      previousHash: '0a1f99a8a8b12c3a4e5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b',
      verified: true
    },
    {
      id: 2,
      type: 'Industrial Zone',
      badge: 'Confidence: 98%',
      badgeColor: 'warning',
      category: 'Air Quality Drop',
      timestamp: '8/10/2025, 7:01:23 pm',
      blockNumber: '#1,542,856',
      transactionHash: '0x3a8d47f9...c2a6f1b2',
      previousHash: 'b2e8f1a7c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
      verified: true
    },
    {
      id: 3,
      type: 'Transit Center',
      badge: 'Confidence: 85%',
      badgeColor: 'warning',
      category: 'Humidity Anomaly',
      timestamp: '8/10/2025, 6:51:23 pm',
      blockNumber: '#1,542,823',
      transactionHash: '0xaa9133fa...c1a6f1b2',
      previousHash: '9ea81c3b4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a',
      verified: true
    },
    {
      id: 4,
      type: 'Downtown B',
      badge: 'Confidence: 88%',
      badgeColor: 'critical',
      category: 'Sensor Malfunction',
      timestamp: '8/10/2025, 5:51:23 pm',
      blockNumber: '#1,542,792',
      transactionHash: '0xc12a9d7b...ef2a1c82',
      previousHash: '4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a',
      verified: true
    },
    {
      id: 5,
      type: 'Downtown A',
      badge: 'Confidence: 93%',
      badgeColor: 'warning',
      category: 'Data Integrity Check',
      timestamp: '8/10/2025, 4:51:23 pm',
      blockNumber: '#1,542,765',
      transactionHash: '0xaa9f7c3a...14a9f1b2',
      previousHash: 'a6ea81c3b4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a',
      verified: true
    }
  ]);

  const [stats, setStats] = useState({
    totalBlocks: 5,
    totalData: '1.54.32.891',
    verifiedToday: 127,
    avgConfidence: '7.4%'
  });

  const [expandedBlock, setExpandedBlock] = useState(null);

  const toggleBlock = (id) => {
    setExpandedBlock(expandedBlock === id ? null : id);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="blockchain-log">
      {/* Header */}
      <header className="blockchain-header">
        <div className="header-left">
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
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
            <h1>Blockchain Trust Ledger</h1>
            <p>Immutable Anomaly Records</p>
          </div>
        </div>
        <div className="header-right">
          <button className="consensus-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 1L1 5V9C1 12.3 3.6 15.4 8 16.5C12.4 15.4 15 12.3 15 9V5L8 1Z" stroke="#10B981" strokeWidth="1.5" fill="none"/>
              <path d="M5 8L7 10L11 6" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Blockchain Consensus
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="blockchain-stats">
        <div className="stat-card-bc">
          <span className="stat-label-bc">Total Blocks</span>
          <span className="stat-value-bc">{stats.totalBlocks}</span>
        </div>
        <div className="stat-card-bc">
          <span className="stat-label-bc">Total Data</span>
          <span className="stat-value-bc">{stats.totalData}</span>
        </div>
        <div className="stat-card-bc">
          <span className="stat-label-bc">Verified Today</span>
          <span className="stat-value-bc">{stats.verifiedToday}</span>
        </div>
        <div className="stat-card-bc">
          <span className="stat-label-bc">Avg Confidence</span>
          <span className="stat-value-bc">{stats.avgConfidence}</span>
        </div>
      </div>

      {/* Recent Anomaly Records */}
      <div className="records-section">
        <div className="section-header">
          <h2>Recent Anomaly Records</h2>
          <button className="refresh-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C9.84 2 11.48 2.84 12.56 4.16" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M10 4H14V8" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Refresh on Blockchain
          </button>
        </div>

        <div className="records-list">
          {blockchainRecords.map((record) => (
            <div key={record.id} className={`record-card ${expandedBlock === record.id ? 'expanded' : ''}`}>
              <div className="record-header" onClick={() => toggleBlock(record.id)}>
                <div className="record-info">
                  <div className="record-type-badge">
                    <span className="type-label">Type</span>
                    <span className="type-value">{record.type}</span>
                  </div>
                  <span className={`confidence-badge ${record.badgeColor}`}>{record.badge}</span>
                </div>
                <div className="record-category">{record.category}</div>
                <div className="record-meta">
                  <div className="meta-item">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="7" cy="7" r="6" stroke="#64748B" strokeWidth="1.5"/>
                      <path d="M7 3.5V7L9 9" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <span>{record.timestamp}</span>
                  </div>
                  <div className="meta-item">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="2" width="10" height="10" rx="1" stroke="#64748B" strokeWidth="1.5"/>
                      <path d="M2 5H12" stroke="#64748B" strokeWidth="1.5"/>
                      <path d="M5 2V5" stroke="#64748B" strokeWidth="1.5"/>
                      <path d="M9 2V5" stroke="#64748B" strokeWidth="1.5"/>
                    </svg>
                    <span>{record.blockNumber}</span>
                  </div>
                  <div className="meta-item transaction">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 1L1 4V8C1 10.2 3 12.3 7 13C11 12.3 13 10.2 13 8V4L7 1Z" stroke="#00D9FF" strokeWidth="1.5"/>
                    </svg>
                    <span>{record.transactionHash}</span>
                    <button className="copy-btn" onClick={(e) => { e.stopPropagation(); copyToClipboard(record.transactionHash); }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M2 8V2C2 1.44772 2.44772 1 3 1H8" stroke="currentColor" strokeWidth="1.5"/>
                      </svg>
                    </button>
                  </div>
                  <button className="verify-btn">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 1L1 4V8C1 10.2 3 12.3 7 13C11 12.3 13 10.2 13 8V4L7 1Z" stroke="#10B981" strokeWidth="1.5"/>
                      <path d="M4 7L6 9L10 5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Verified on Blockchain
                  </button>
                </div>
              </div>
              
              {expandedBlock === record.id && (
                <div className="record-details">
                  <div className="detail-row">
                    <span className="detail-label">Full Transaction Hash</span>
                    <div className="detail-value hash-value">
                      <span>{record.transactionHash}</span>
                      <button className="copy-btn" onClick={() => copyToClipboard(record.transactionHash)}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                          <path d="M2 8V2C2 1.44772 2.44772 1 3 1H8" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Previous Hash</span>
                    <div className="detail-value hash-value">
                      <span>{record.previousHash}</span>
                      <button className="copy-btn" onClick={() => copyToClipboard(record.previousHash)}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                          <path d="M2 8V2C2 1.44772 2.44772 1 3 1H8" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Blockchain Verification Notice */}
      <div className="verification-notice">
        <div className="notice-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7V13C2 18.5 6 23.5 12 25C18 23.5 22 18.5 22 13V7L12 2Z" stroke="#00D9FF" strokeWidth="2"/>
            <circle cx="12" cy="12" r="3" fill="#00D9FF"/>
          </svg>
        </div>
        <div className="notice-content">
          <h3>Blockchain Verification</h3>
          <p>All anomaly detections are permanently recorded on the blockchain, ensuring data integrity and creating an immutable audit trail. Each entry includes sensor data, AI confidence scores, and timestamps verified by distributed consensus.</p>
        </div>
      </div>
    </div>
  );
};

export default BlockchainLog;
