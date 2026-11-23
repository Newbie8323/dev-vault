@echo off
chcp 65001 > nul
echo ====================================================
echo 🚀 KHỞI ĐỘNG CẨM NANG LÀM VIỆC & KHO TRI THỨC
echo ====================================================
node build-data.js
node server.js
pause