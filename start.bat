@echo off
chcp 65001 > nul
echo ====================================================
echo 🚀 KHỞI ĐỘNG DEVVAULT (KHO TRI THỨC & CẨM NANG)
echo ====================================================
node build-data.js
node server.js
pause