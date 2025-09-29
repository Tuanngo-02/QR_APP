# Ứng dụng Điểm Danh QR (QR Attendance)

## Mô tả dự án
- Ứng dụng điểm danh thông minh sử dụng mã QR, hỗ trợ đa nền tảng (web, Android, iOS)
- Cho phép quét mã QR định dạng `ATTEND:<MSSV>` để ghi nhận thông tin điểm danh
- Lưu trữ và quản lý lịch sử điểm danh, xuất dữ liệu dưới dạng CSV
- Giao diện đơn giản, thân thiện người dùng

## Cách cài đặt và chạy ứng dụng

### 1. Cài đặt Node.js và npm
- Tải và cài đặt Node.js tại: https://nodejs.org/

### 2. Cài đặt thư viện
```bash
npm install
```

### 3. Chạy ứng dụng ở chế độ phát triển
```bash
npm run dev
```
- Truy cập: http://localhost:5173

### 4. Build ứng dụng
```bash 
npm run build
```

## Hướng dẫn sử dụng
- **Quét mã QR:**
  - Nhấn nút "Quét QR" để mở camera
  - Quét mã QR có định dạng `ATTEND:<MSSV>`
  - Thông tin điểm danh sẽ được lưu tự động
- **Xem lịch sử:**
  - Danh sách điểm danh được hiển thị theo thời gian
  - Có thể xuất file CSV hoặc xóa toàn bộ dữ liệu

## Công nghệ sử dụng
- React + Vite
- Capacitor
- HTML5 QR Scanner
- LocalStorage

## Tác giả
- Nguyễn Thanh Kha

---

