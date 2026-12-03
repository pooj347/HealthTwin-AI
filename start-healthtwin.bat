@echo off
cd /d "C:\Users\hp\.gemini\antigravity\scratch\healthtwin-ai"
start "" cmd /c "npm.cmd run dev"
timeout /t 3 /nobreak >nul
start "" "http://localhost:5173"