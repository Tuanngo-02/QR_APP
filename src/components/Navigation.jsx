import React from 'react';
import { QrCodeIcon, History } from 'lucide-react'; // ✅ Sửa ở đây

const Navigation = ({ activeTab, onTabChange }) => {
  return (
    <nav className="navigation">
      <button
        className={`nav-btn ${activeTab === 'scanner' ? 'active' : ''}`}
        onClick={() => onTabChange('scanner')}
      >
        <QrCodeIcon size={24} /> {/* ✅ Sửa ở đây */}
        <span>Quét QR</span>
      </button>
      <button
        className={`nav-btn ${activeTab === 'history' ? 'active' : ''}`}
        onClick={() => onTabChange('history')}
      >
        <History size={24} />
        <span>Lịch sử</span>
      </button>
    </nav>
  );
};

export default Navigation;