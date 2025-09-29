import React from 'react';
import { Download, Trash2, Calendar, Clock, User } from 'lucide-react';
import { exportToCSV } from '../utils/storage';

const AttendanceHistory = ({ records, onClearAll }) => {
  const handleExportCSV = () => {
    if (records.length === 0) {
      alert('Không có dữ liệu để xuất');
      return;
    }
    exportToCSV(records);
  };

  const handleClearAll = () => {
    if (window.confirm('Bạn có chắc muốn xóa toàn bộ lịch sử điểm danh?')) {
      onClearAll();
    }
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h2>Lịch sử điểm danh</h2>
        <div className="history-actions">
          <button 
            onClick={handleExportCSV}
            className="action-btn export-btn"
            disabled={records.length === 0}
          >
            <Download size={18} />
            Xuất CSV
          </button>
          <button 
            onClick={handleClearAll}
            className="action-btn delete-btn"
            disabled={records.length === 0}
          >
            <Trash2 size={18} />
            Xóa tất cả
          </button>
        </div>
      </div>

      <div className="records-stats">
        <div className="stat-item">
          <User size={20} />
          <span>Tổng: {records.length} lượt điểm danh</span>
        </div>
      </div>

      <div className="records-list">
        {records.length === 0 ? (
          <div className="empty-state">
            <Calendar size={48} />
            <p>Chưa có dữ liệu điểm danh</p>
            <small>Quét mã QR để bắt đầu điểm danh</small>
          </div>
        ) : (
          records.map((record) => (
            <div key={record.id} className="record-item">
              <div className="record-info">
                <div className="record-mssv">
                  <User size={18} />
                  <strong>{record.mssv}</strong>
                </div>
                <div className="record-time">
                  <Clock size={16} />
                  <span>{record.time}</span>
                </div>
                <div className="record-date">
                  <Calendar size={16} />
                  <span>{record.date}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AttendanceHistory;