// Lưu trữ dữ liệu attendance
export const STORAGE_KEY = 'attendance_records';

export const saveAttendanceRecord = (record) => {
  const records = getAttendanceRecords();
  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const getAttendanceRecords = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const clearAttendanceRecords = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const exportToCSV = (records) => {
  const headers = ['MSSV', 'Thời gian', 'Ngày'];
  const csvContent = [
    headers.join(','),
    ...records.map(record => [
      record.mssv,
      record.time,
      record.date
    ].join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `attendance_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};