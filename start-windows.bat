@echo off
REM Khởi động chatbot NẤC Coffee trên Windows (CHƯA kiểm thử trên máy Windows thật).
REM Cần: đã cài Node.js, Ollama (đang chạy) và cloudflared. Để file này cùng thư mục với server.js.
REM Đổi tên mô hình bên dưới cho đúng với kết quả lệnh:  ollama list
cd /d "%~dp0"
set OLLAMA_MODEL=qwen3.5:4b
set TRUST_PROXY=1
set PORT=3000

echo Dang mo server tai http://localhost:%PORT% ...
start "Server chatbot" cmd /k node server.js
timeout /t 3 >nul

echo Dang mo cloudflared. Hay tim dong co duoi .trycloudflare.com trong cua so "Tunnel" de lay link cho khach.
start "Tunnel" cmd /k cloudflared tunnel --url http://localhost:%PORT%
