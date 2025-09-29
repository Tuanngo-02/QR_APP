import { useState, useEffect } from 'react';
import { saveAttendanceRecord, getAttendanceRecords, clearAttendanceRecords } from '../utils/storage';

export const useAttendance = () => {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = () => {
    const savedRecords = getAttendanceRecords();
    setRecords(savedRecords);
  };

  const addRecord = (mssv) => {
    const now = new Date();
    const record = {
      id: Date.now(),
      mssv: mssv,
      time: now.toLocaleTimeString('vi-VN'),
      date: now.toLocaleDateString('vi-VN'),
      timestamp: now.getTime()
    };

    saveAttendanceRecord(record);
    setRecords(prev => [record, ...prev]);
    return record;
  };

  const clearAllRecords = () => {
    clearAttendanceRecords();
    setRecords([]);
  };

  return {
    records,
    addRecord,
    clearAllRecords,
    loadRecords,
    isLoading,
    setIsLoading
  };
};