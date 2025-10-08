import React, { useState, useEffect } from 'react';
import './OperatorDashboard.css';

const OperatorDashboard = ({ onLogout }) => {
  const [sensorReadings, setSensorReadings] = useState([
    {
      id: 1,
      sensorId: 'TEMP_001',
      location: 'Downtown A',
      timestamp: '2025-01-08 20:45:23',
      value: '32.1°C',
      offChainHash: '0xa1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
      onChainHash: '0xa1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456',
      verificationStatus: 'pending', // pending, verified, mismatch, error
      isVerifying: false
    },
    {
      id: 2,
      sensorId: 'AIR_002',
      location: 'Industrial Zone',
      timestamp: '2025-01-08 20:44:15',
      value: '85 AQI',
      offChainHash: '0xb2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1',
      onChainHash: '0xb2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1',
      verificationStatus: 'pending',
      isVerifying: false
    },
    {
      id: 3,
      sensorId: 'HUM_003',
      location: 'Park Central',
      timestamp: '2025-01-08 20:43:08',
      value: '68%',
      offChainHash: '0xc3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2',
      onChainHash: '0xc3d4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2',
      verificationStatus: 'pending',
      isVerifying: false
    },
    {
      id: 4,
      sensorId: 'TEMP_004',
      location: 'Commercial Hub',
      timestamp: '2025-01-08 20:42:30',
      value: '28.7°C',
      offChainHash: '0xd4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3',
      onChainHash: '0xd4e5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c4', // Different hash for demo
      verificationStatus: 'pending',
      isVerifying: false
    },
    {
      id: 5,
      sensorId: 'AIR_005',
      location: 'Residential A',
      timestamp: '2025-01-08 20:41:45',
      value: '42 AQI',
      offChainHash: '0xe5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3d4',
      onChainHash: '0xe5f6789012345678901234567890abcdef1234567890abcdef123456a1b2c3d4',
      verificationStatus: 'pending',
      isVerifying: false
    }
  ]);

  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  // Simulate fetching off-chain hash from database/IPFS
  const fetchOffChainHash = async (sensorId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate network delay
        const reading = sensorReadings.find(r => r.sensorId === sensorId);
        if (reading) {
          resolve(reading.offChainHash);
        } else {
          reject(new Error('Off-chain data not found'));
        }
      }, 800);
    });
  };

  // Simulate fetching on-chain hash from blockchain
  const fetchOnChainHash = async (sensorId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate blockchain network delay
        const reading = sensorReadings.find(r => r.sensorId === sensorId);
        if (reading) {
          resolve(reading.onChainHash);
        } else {
          reject(new Error('On-chain hash not found'));
        }
      }, 1200);
    });
  };

  // Show toast notification
  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 4000);
  };

  // Verify data integrity
  const verifyData = async (readingId) => {
    const reading = sensorReadings.find(r => r.id === readingId);
    if (!reading) return;

    // Set verifying state
    setSensorReadings(prev => 
      prev.map(r => 
        r.id === readingId 
          ? { ...r, isVerifying: true, verificationStatus: 'pending' }
          : r
      )
    );

    try {
      // Fetch both hashes concurrently
      const [offChainHash, onChainHash] = await Promise.all([
        fetchOffChainHash(reading.sensorId),
        fetchOnChainHash(reading.sensorId)
      ]);

      // Compare hashes
      const isMatch = offChainHash === onChainHash;
      const status = isMatch ? 'verified' : 'mismatch';

      // Update the reading
      setSensorReadings(prev => 
        prev.map(r => 
          r.id === readingId 
            ? { 
                ...r, 
                isVerifying: false, 
                verificationStatus: status,
                offChainHash,
                onChainHash
              }
            : r
        )
      );

      // Show toast notification
      if (isMatch) {
        showToast(`✅ Data verified for ${reading.sensorId} - Hashes match!`, 'success');
      } else {
        showToast(`❌ Data mismatch detected for ${reading.sensorId} - Possible tampering!`, 'error');
      }

    } catch (error) {
      // Handle errors
      setSensorReadings(prev => 
        prev.map(r => 
          r.id === readingId 
            ? { ...r, isVerifying: false, verificationStatus: 'error' }
            : r
        )
      );

      showToast(`⚠️ Verification failed for ${reading.sensorId}: ${error.message}`, 'warning');
    }
  };

  // Verify all data
  const verifyAllData = async () => {
    const pendingReadings = sensorReadings.filter(r => r.verificationStatus === 'pending');
    
    for (const reading of pendingReadings) {
      await verifyData(reading.id);
      // Small delay between verifications to avoid overwhelming the UI
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  const getStatusIcon = (status, isVerifying) => {
    if (isVerifying) {
      return <div className="spinner"></div>;
    }

    switch (status) {
      case 'verified':
        return <span className="status-icon verified">✅</span>;
      case 'mismatch':
        return <span className="status-icon mismatch">❌</span>;
      case 'error':
        return <span className="status-icon error">⚠️</span>;
      default:
        return <span className="status-icon pending">⏳</span>;
    }
  };

  const getStatusText = (status, isVerifying) => {
    if (isVerifying) return 'Verifying...';
    
    switch (status) {
      case 'verified':
        return 'Match';
      case 'mismatch':
        return 'Mismatch / Possible Tampering';
      case 'error':
        return 'Verification Failed';
      default:
        return 'Pending';
    }
  };

  const truncateHash = (hash) => {
    return `${hash.substring(0, 10)}...${hash.substring(hash.length - 8)}`;
  };

  return (
    <div className="operator-dashboard">
      {/* Header */}
      <header className="operator-header">
        <div className="header-left">
          <div className="logo-header">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M16 2L4 8V14C4 20.6 8.2 26.8 16 29C23.8 26.8 28 20.6 28 14V8L16 2Z" 
                stroke="#10B981" 
                strokeWidth="2" 
                fill="none"
              />
              <path d="M10 16L14 20L22 12" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="header-title">
            <h1>TriGuard Operator Dashboard</h1>
            <p>Data Verification & Integrity Monitoring</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="verify-all-btn" onClick={verifyAllData}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 4L6 12L2 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Verify All Data
          </button>
          <button className="logout-btn" onClick={onLogout}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 14H3C2.44772 14 2 13.5523 2 13V3C2 2.44772 2.44772 2 3 2H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M10 11L14 7L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 7H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Data Table */}
      <div className="data-table-container">
        <div className="table-header">
          <h2>Sensor Data Verification</h2>
          <p>Compare off-chain and on-chain hashes to ensure data integrity</p>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Sensor ID</th>
                <th>Location</th>
                <th>Timestamp</th>
                <th>Value</th>
                <th>Off-Chain Hash</th>
                <th>On-Chain Hash</th>
                <th>Verification Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sensorReadings.map((reading) => (
                <tr key={reading.id} className={`table-row ${reading.verificationStatus}`}>
                  <td className="sensor-id">{reading.sensorId}</td>
                  <td className="location">{reading.location}</td>
                  <td className="timestamp">{reading.timestamp}</td>
                  <td className="value">{reading.value}</td>
                  <td className="hash off-chain">
                    <span className="hash-text" title={reading.offChainHash}>
                      {truncateHash(reading.offChainHash)}
                    </span>
                  </td>
                  <td className="hash on-chain">
                    <span className="hash-text" title={reading.onChainHash}>
                      {truncateHash(reading.onChainHash)}
                    </span>
                  </td>
                  <td className="status">
                    <div className="status-content">
                      {getStatusIcon(reading.verificationStatus, reading.isVerifying)}
                      <span className={`status-text ${reading.verificationStatus}`}>
                        {getStatusText(reading.verificationStatus, reading.isVerifying)}
                      </span>
                    </div>
                  </td>
                  <td className="actions">
                    <button 
                      className={`verify-btn ${reading.isVerifying ? 'verifying' : ''}`}
                      onClick={() => verifyData(reading.id)}
                      disabled={reading.isVerifying}
                    >
                      {reading.isVerifying ? (
                        <>
                          <div className="spinner-small"></div>
                          Verifying...
                        </>
                      ) : (
                        <>
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4L5.5 10.5L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          Verify Data
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          <div className="toast-content">
            <span className="toast-message">{toast.message}</span>
            <button 
              className="toast-close" 
              onClick={() => setToast({ show: false, message: '', type: '' })}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OperatorDashboard;
