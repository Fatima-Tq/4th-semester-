@echo off
TITLE MedCore Hospital Management System
echo ===================================================
echo       MedCore Hospital Management System
echo ===================================================
echo.
echo ⚠️ PLEASE ENSURE XAMPP MYSQL IS RUNNING FIRST ⚠️
echo If you haven't started XAMPP, please start it now.
echo.
echo [1/2] Starting Application Server...
cd backend
REM Start the Node server in a new window
start "MedCore Server" cmd /k "node server.js"

echo [2/2] Launching MedCore in your Browser...
timeout /t 3 /nobreak > NUL
start http://localhost:5000

echo.
echo ===================================================
echo ✅ System is starting up! 
echo 🌐 URL: http://localhost:5000
echo.
echo ⚠️ Note: A new black window has opened for the server.
echo Keep it open while using the software.
echo To completely stop everything, close both black windows.
echo ===================================================
pause
