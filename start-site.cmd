@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm.cmd install
)
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:5173/"
call npm.cmd run dev
pause
