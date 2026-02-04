@echo off
echo ========================================
echo  INSTALACION DE DEPENDENCIAS
echo  Sistema de Registro de Equipos Web
echo ========================================
echo.

echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js no está instalado
    echo 💡 Descarga Node.js desde: https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✅ Node.js encontrado: 
    node --version
)

echo.
echo [2/4] Verificando npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm no está disponible
    pause
    exit /b 1
) else (
    echo ✅ npm encontrado: 
    npm --version
)

echo.
echo [3/4] Instalando dependencias del Backend...
cd backend
if exist package-lock.json del package-lock.json
if exist node_modules rmdir /s /q node_modules
npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias del backend
    pause
    exit /b 1
)
echo ✅ Dependencias del backend instaladas

echo.
echo [4/4] Instalando dependencias del Frontend...
cd ../frontend
if exist package-lock.json del package-lock.json
if exist node_modules rmdir /s /q node_modules
npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias del frontend
    pause
    exit /b 1
)
echo ✅ Dependencias del frontend instaladas

cd ..
echo.
echo ========================================
echo  ✅ INSTALACION COMPLETADA EXITOSAMENTE
echo ========================================
echo.
echo Próximos pasos:
echo 1. Ejecutar: start.bat
echo 2. O manualmente:
echo    - Backend: cd backend ^&^& npm run dev
echo    - Frontend: cd frontend ^&^& npm start
echo.
pause