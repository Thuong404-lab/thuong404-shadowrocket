# Changelog

Tất cả thay đổi đáng chú ý của **Thuong404 All In One (Shadowrocket)** được ghi lại tại đây.

## [v1.0.0] - 2026-12-23

### Added
- Cấu trúc thư mục chuẩn theo nhóm domain (`locket/`, `media/`, `photo-video/`, `productivity/`, `sub-store/`, `archive/`).
- Tích hợp đầy đủ 4 script Locket 15s VIP (RevenueCat + Firebase Remote Config 15s / 280 caption / HD), giữ tương thích Scanner Pro.
- Phát hành đồng bộ `thuong404-all-in-one.sgmodule` và `thuong404-all-in-one.conf` trên GitHub Releases.
- Trang web giới thiệu & theo dõi phiên bản (GitHub Pages).

### Fixed
- Sửa lỗi `youtube.request` trỏ nhầm vào `youtube.response.js`.
- Đổi `argument` của YouTube sang dạng query-string (`key=value&...`) chống lỗi cắt dấu phẩy của INI parser; hỗ trợ cả JSON lẫn query-string trong `decodeParams`.
- Bổ sung 2 endpoint `/queryProperty` và `/getPrivilegeItem` bị thiếu ở regex CamScanner.
- Sửa lỗi crash khi protobuf rỗng hoặc nhánh không khớp trong `spotify.response.js`.
- Thêm `try/catch`, IIFE và null-safety cho toàn bộ script (`soundcloud`, `wink`, `camscanner`, `duolingo`, `truecaller`, `wps`, `xmind`, `lightroom`).
- Loại bỏ `JSON.parse` thừa ở `alight-motion`, `beauty-plus`, `kinemaster`.
- Đổi `requires-body=false` cho `photo.picsart.request` để giảm tải.

### Security
- Xóa `ca-p12` và `ca-passphrase` hardcode khỏi file `.conf` (mỗi thiết bị tự tạo CA riêng trong Shadowrocket).
- Loại bỏ `console.log` in toàn bộ header request trong `revenuecat.request.js`.
- Sửa regex ReDoS `(.*?)*$` ở `[Header Rewrite]` và bổ sung `api.rc-backup.com`.
- Tắt mặc định 3 script Sub-Store (~1.3 MB mỗi file + cron hằng ngày).
