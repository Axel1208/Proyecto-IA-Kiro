@echo off
echo ========================================
echo  VERIFICACION DEL PROYECTO
echo  Sistema de Registro de Equipos Web
echo ========================================
echo.

echo [1/8] Verificando estructura de archivos...
if not exist "backend\package.json" (
    echo ❌ backend\package.json no encontrado
    set /a errors+=1
) else (
    echo ✅ backend\package.json
)

if not exist "frontend\package.json" (
    echo ❌ frontend\package.json no encontrado
    set /a errors+=1
) else (
    echo ✅ frontend\package.json
)

if not exist "backend\index.js" (
    echo ❌ backend\index.js no encontrado
    set /a errors+=1
) else (
    echo ✅ backend\index.js
)

echo.
echo [2/8] Verificando dependencias del Backend...
cd backend
if not exist "node_modules" (
    echo ❌ node_modules no encontrado en backend
    echo 💡 Ejecuta: npm install
    set /a errors+=1
) else (
    echo ✅ node_modules del backend
)

echo.
echo [3/8] Verificando dependencias críticas del Backend...
if exist "node_modules\express" (
    echo ✅ express instalado
) else (
    echo ❌ express no instalado
    set /a errors+=1
)

if exist "node_modules\multer" (
    echo ✅ multer instalado
) else (
    echo ❌ multer no instalado
    set /a errors+=1
)

if exist "node_modules\cors" (
    echo ✅ cors instalado
) else (
    echo ❌ cors no instalado
    set /a errors+=1
)

echo.
echo [4/8] Verificando dependencias del Frontend...
cd ..\frontend
if not exist "node_modules" (
    echo ❌ node_modules no encontrado en frontend
    echo 💡 Ejecuta: npm install
    set /a errors+=1
) else (
    echo ✅ node_modules del frontend
)

echo.
echo [5/8] Verificando dependencias críticas del Frontend...
if exist "node_modules\react" (
    echo ✅ react instalado
) else (
    echo ❌ react no instalado
    set /a errors+=1
)

if exist "node_modules\react-scripts" (
    echo ✅ react-scripts instalado
) else (
    echo ❌ react-scripts no instalado
    set /a errors+=1
)

echo.
echo [6/8] Verificando puertos disponibles...
netstat -an | find "LISTENING" | find ":3000" >nul
if %errorlevel% equ 0 (
    echo ⚠️  Puerto 3000 está ocupado
    echo 💡 Detén otros servicios o usa otro puerto
) else (
    echo ✅ Puerto 3000 disponible
)

netstat -an | find "LISTENING" | find ":3001" >nul
if %errorlevel% equ 0 (
    echo ⚠️  Puerto 3001 está ocupado
    echo 💡 React usará el siguiente puerto disponible
) else (
    echo ✅ Puerto 3001 disponible
)

echo.
echo [7/8] Verificando directorio de uploads...
cd ..\backend
if not exist "uploads" (
    echo ⚠️  Directorio uploads no existe (se creará automáticamente)
) else (
    echo ✅ Directorio uploads existe
)

echo.
echo [8/8] Verificando archivos de configuración...
if exist "..\package.json" (
    echo ⚠️  package.json en raíz encontrado (puede causar conflictos)
)

cd ..
echo.
echo ========================================
if defined errors (
    echo  ❌ VERIFICACION COMPLETADA CON ERRORES
    echo  Errores encontrados: %errors%
    echo ========================================
    echo.
    echo Soluciones recomendadas:
    echo 1. Ejecutar: install-dependencies.bat
    echo 2. Verificar que Node.js esté instalado
    echo 3. Revisar los errores mostrados arriba
) else (
    echo  ✅ VERIFICACION COMPLETADA EXITOSAMENTE
    echo  El proyecto está listo para ejecutarse
    echo ========================================
    echo.
    echo Para iniciar el proyecto:
    echo 1. Ejecutar: start.bat
    echo 2. Abrir: http://localhost:3001
)
echo.
pause