@echo off
chcp 65001 > nul
cd /d "%~dp0"

:: Kiểm tra xem server đã chạy chưa qua cổng 3000
netstat -ano | findstr :3000 | findstr LISTENING > nul
if %errorlevel% neq 0 (
    node build-data.js
    start "" /b node server.js
    timeout /t 1 /nobreak > nul
)

:: Tự động mở trình duyệt mặc định vào ứng dụng
start http://localhost:3000/
