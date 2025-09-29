import React, { useState } from 'react';
import QRScanner from './components/QRScanner';
import AttendanceHistory from './components/AttendanceHistory';
import Navigation from './components/Navigation';
import { useAttendance } from './hooks/useAttendance';
import { QrCodeIcon } from 'lucide-react'; // ✅ Sửa ở đây
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [showScanner, setShowScanner] = useState(false);
  const [lastScanResult, setLastScanResult] = useState('');
  
  const { records, addRecord, clearAllRecords } = useAttendance();

  const handleScan = (mssv) => {
    const record = addRecord(mssv);
    setLastScanResult(`Điểm danh thành công: ${mssv}`);
    setShowScanner(false);
    
    setTimeout(() => {
      setActiveTab('history');
    }, 1000);
  };

  const handleStartScan = () => {
    setLastScanResult('');
    setShowScanner(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>QR Attendance</h1>
        <p>Ứng dụng điểm danh bằng mã QR</p>
      </header>

      {lastScanResult && (
        <div className="scan-result-notification">
          {lastScanResult}
        </div>
      )}

      <main className="app-main">
        {showScanner ? (
          <QRScanner 
            onScan={handleScan} 
            onClose={() => setShowScanner(false)} 
          />
        ) : (
          <>
            {activeTab === 'scanner' && (
              <div className="scanner-tab">
                <div className="scanner-intro">
                  <QrCodeIcon size={64} /> {/* ✅ Sửa ở đây */}
                  <h2>Quét mã QR để điểm danh</h2>
                  <p>Đảm bảo mã QR có format: ATTEND:&lt;MSSV&gt;</p>
                </div>
                <button 
                  onClick={handleStartScan}
                  className="start-scan-btn"
                >
                  Bắt đầu quét
                </button>
                
                {records.length > 0 && (
                  <div className="recent-scans">
                    <h3>Điểm danh gần đây</h3>
                    {records.slice(0, 3).map(record => (
                      <div key={record.id} className="recent-item">
                        <strong>{record.mssv}</strong>
                        <span>{record.time} - {record.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'history' && (
              <AttendanceHistory 
                records={records} 
                onClearAll={clearAllRecords}
              />
            )}
          </>
        )}
      </main>

      {!showScanner && (
        <Navigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
      )}
    </div>
  );
}

export default App;