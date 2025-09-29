import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import { Camera, X } from 'lucide-react';

const QRScanner = ({ onScan, onClose }) => {
  const videoRef = useRef(null);
  const codeReader = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    startScanning();
    return () => {
      stopScanning();
    };
  }, []);

  const startScanning = async () => {
    try {
      setError('');
      setIsScanning(true);
      codeReader.current = new BrowserMultiFormatReader();
      
      const videoInputDevices = await codeReader.current.listVideoInputDevices();
      if (videoInputDevices.length === 0) {
        throw new Error('Không tìm thấy camera');
      }

      // Ưu tiên camera sau (rear camera)
      const selectedDeviceId = videoInputDevices.find(device => 
        device.label.toLowerCase().includes('back') || 
        device.label.toLowerCase().includes('rear')
      )?.deviceId || videoInputDevices[0].deviceId;

      await codeReader.current.decodeFromVideoDevice(
        selectedDeviceId,
        videoRef.current,
        (result, error) => {
          if (result) {
            const text = result.getText();
            handleScanResult(text);
          }
        }
      );
    } catch (err) {
      console.error('Scanner error:', err);
      setError('Lỗi khởi động camera: ' + err.message);
      setIsScanning(false);
    }
  };

  const stopScanning = () => {
    if (codeReader.current) {
      codeReader.current.reset();
      codeReader.current = null;
    }
    setIsScanning(false);
  };

  const handleScanResult = (text) => {
    console.log('Scanned:', text);
    
    // Kiểm tra format: ATTEND:<MSSV>
    if (text.startsWith('ATTEND:')) {
      const mssv = text.replace('ATTEND:', '').trim();
      if (mssv) {
        onScan(mssv);
        stopScanning();
      } else {
        setError('MSSV không hợp lệ');
      }
    } else {
      setError('QR code không đúng định dạng. Cần format: ATTEND:<MSSV>');
    }
  };

  return (
    <div className="scanner-container">
      <div className="scanner-header">
        <h2>Quét mã QR điểm danh</h2>
        <button onClick={onClose} className="close-btn">
          <X size={24} />
        </button>
      </div>

      <div className="scanner-content">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="video-container">
          <video
            ref={videoRef}
            className="scanner-video"
            autoPlay
            playsInline
          />
          <div className="scan-frame"></div>
        </div>

        <div className="scanner-info">
          <Camera size={24} />
          <p>Đặt mã QR vào khung hình để quét</p>
          <small>Format: ATTEND:&lt;MSSV&gt;</small>
        </div>

        {!isScanning && !error && (
          <button onClick={startScanning} className="retry-btn">
            Thử lại
          </button>
        )}
      </div>
    </div>
  );
};

export default QRScanner;