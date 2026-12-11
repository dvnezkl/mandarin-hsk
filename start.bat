@echo off
REM Jalankan aplikasi belajar Mandarin HSK di http://localhost:5173
cd /d "%~dp0"
echo Membuka http://localhost:5173 ...
start "" http://localhost:5173
python -m http.server 5173
