@echo off
chcp 65001 >nul
title Mustafa Ashraf Portfolio - Dev Mode
color 0A
cd /d "%~dp0"

echo ======================================================================
echo           Mustafa Ashraf - AI Portfolio (Development Server)
echo ======================================================================
echo.
echo  [+] Launching Vite Development Server with Hot-Reload...
echo  [+] Local URL: http://localhost:3000
echo.
echo  ======================================================================
echo  Close this window or press Ctrl+C to stop.
echo  ======================================================================
echo.

start "" "http://localhost:3000"
call npm run dev

pause
