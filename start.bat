@echo off
echo ========================================
echo  Sistema de Registro de Equipos Web
echo ========================================
echo.
echo Iniciando servidores...
echo.

echo [1/2] Iniciando Backend (Puerto 3000)...
start "Backend Server" cmd /k "cd backend && npm run dev"

echo [2/2] Esperando 3 segundos antes de iniciar Frontend...
timeout /t 3 /nobreak > nul

echo [2/2] Iniciando Frontend (Puerto 3001)...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo  Servidores iniciados exitosamente!
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:3001
echo.
echo Presiona cualquier tecla para cerrar esta ventana...
pause > nul