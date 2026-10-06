@echo off
chcp 65001 >nul
title Mustafa Ashraf Portfolio
color 0B
cd /d "%~dp0"

echo ======================================================================
echo           Mustafa Ashraf - Production AI Systems Portfolio
echo ======================================================================
echo.
echo  [+] Local Web Server URL: http://localhost:8080
echo.
echo  [!] Close this window at any time to stop the server.
echo ======================================================================
echo.

if not exist "dist\index.html" (
    echo  [!] Building production assets...
    call node ./node_modules/vite/bin/vite.js build
)

start "" "http://localhost:8080"
python -m http.server 8080 -d dist
if errorlevel 1 (
    node ./node_modules/vite/bin/vite.js preview --port 8080
)
pause
