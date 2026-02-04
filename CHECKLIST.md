# ✅ Checklist de Verificación del Proyecto

## 🔧 Instalación y Configuración

### Prerrequisitos
- [ ] Node.js instalado (versión 14+)
- [ ] npm instalado (versión 6+)
- [ ] Puertos 3000 y 3001 disponibles

### Instalación de Dependencias
- [ ] Ejecutar `install-dependencies.bat` o instalar manualmente
- [ ] Backend: `cd backend && npm install`
- [ ] Frontend: `cd frontend && npm install`
- [ ] Verificar que no hay errores de instalación

## 🏗️ Estructura del Proyecto

### Archivos Principales
- [ ] `backend/package.json` existe y tiene todas las dependencias
- [ ] `frontend/package.json` existe y tiene todas las dependencias
- [ ] `backend/index.js` existe y está configurado
- [ ] `frontend/src/App.js` existe
- [ ] `README.md` actualizado

### Dependencias Críticas del Backend
- [ ] express
- [ ] cors
- [ ] multer
- [ ] helmet
- [ ] express-rate-limit

### Dependencias Críticas del Frontend
- [ ] react
- [ ] react-dom
- [ ] react-scripts

## 🚀 Funcionalidad

### Backend
- [ ] Servidor inicia sin errores en puerto 3000
- [ ] Endpoint `/health` responde correctamente
- [ ] Endpoint `/api/reports` funciona (GET y POST)
- [ ] Subida de archivos funciona
- [ ] Directorio `uploads` se crea automáticamente
- [ ] CORS configurado correctamente
- [ ] Rate limiting activo
- [ ] Manejo de errores implementado

### Frontend
- [ ] Aplicación inicia sin errores en puerto 3001
- [ ] Formulario de creación funciona
- [ ] Validaciones de campos funcionan
- [ ] Subida de archivos funciona
- [ ] Lista de reportes se muestra
- [ ] Navegación entre vistas funciona
- [ ] Descarga de archivos funciona

## 🔒 Seguridad

### Configuración de Seguridad
- [ ] Helmet configurado para headers de seguridad
- [ ] Rate limiting implementado
- [ ] Validación de tipos de archivo
- [ ] Límites de tamaño de archivo
- [ ] Validación de entrada de datos
- [ ] Manejo seguro de errores

### Validaciones
- [ ] Campos obligatorios validados
- [ ] Límite de caracteres en mensaje (1000)
- [ ] Tipos de archivo permitidos
- [ ] Tamaño máximo de archivo (10MB)
- [ ] Headers de request limitados

## 🧪 Pruebas

### Pruebas Manuales
- [ ] Crear reporte sin archivo
- [ ] Crear reporte con archivo válido
- [ ] Intentar subir archivo muy grande (debe fallar)
- [ ] Intentar subir archivo no permitido (debe fallar)
- [ ] Llenar formulario con datos inválidos
- [ ] Eliminar reporte
- [ ] Navegar entre vistas
- [ ] Descargar archivo adjunto

### Pruebas de Error
- [ ] Servidor backend apagado (debe mostrar error)
- [ ] Archivo demasiado grande (debe mostrar error)
- [ ] Campos vacíos (debe mostrar error)
- [ ] Conexión lenta (debe manejar timeout)

## 🌐 Conectividad

### Comunicación Frontend-Backend
- [ ] Frontend puede conectarse al backend
- [ ] Proxy configurado correctamente
- [ ] CORS permite peticiones
- [ ] Errores HTTP manejados correctamente
- [ ] Timeouts configurados

### URLs y Endpoints
- [ ] `http://localhost:3000` - Backend
- [ ] `http://localhost:3001` - Frontend
- [ ] `http://localhost:3000/health` - Health check
- [ ] `http://localhost:3000/api/reports` - API de reportes
- [ ] `http://localhost:3000/uploads/` - Archivos estáticos

## 📱 Experiencia de Usuario

### Interfaz
- [ ] Diseño responsivo
- [ ] Mensajes de error claros
- [ ] Mensajes de éxito visibles
- [ ] Loading states implementados
- [ ] Navegación intuitiva

### Funcionalidad
- [ ] Formulario se limpia después de envío
- [ ] Archivos se pueden quitar antes de envío
- [ ] Contador de caracteres funciona
- [ ] Validaciones en tiempo real
- [ ] Confirmación antes de eliminar

## 🔍 Solución de Problemas Comunes

### Si el backend no inicia:
- [ ] Verificar que el puerto 3000 esté libre
- [ ] Revisar que todas las dependencias estén instaladas
- [ ] Verificar permisos de escritura en directorio uploads
- [ ] Revisar logs de error en consola

### Si el frontend no se conecta:
- [ ] Verificar que el backend esté ejecutándose
- [ ] Revisar configuración de proxy en package.json
- [ ] Verificar configuración de CORS en backend
- [ ] Revisar consola del navegador para errores

### Si los archivos no se suben:
- [ ] Verificar que multer esté instalado
- [ ] Verificar permisos del directorio uploads
- [ ] Verificar límites de tamaño configurados
- [ ] Revisar tipos de archivo permitidos

## 📊 Métricas de Rendimiento

### Tiempos de Respuesta
- [ ] Carga inicial < 3 segundos
- [ ] Envío de reporte < 5 segundos
- [ ] Carga de lista < 2 segundos
- [ ] Subida de archivo < 10 segundos

### Límites Configurados
- [ ] Archivo máximo: 10MB
- [ ] Mensaje máximo: 1000 caracteres
- [ ] Rate limit: 100 requests/15min
- [ ] Body limit: 50MB
- [ ] Timeout: 30 segundos

## 🎯 Criterios de Aceptación MVP

### Funcionalidad Básica (30 pts)
- [ ] CRUD de reportes funciona completamente
- [ ] Formulario envía datos correctamente
- [ ] Lista muestra reportes enviados
- [ ] Archivos se pueden adjuntar y descargar

### Estructura Visual (10 pts)
- [ ] Diseño moderno y limpio
- [ ] Vistas separadas claramente
- [ ] Formulario centrado y organizado
- [ ] Tarjetas de reportes bien diseñadas

### Buenas Prácticas (5 pts)
- [ ] Código organizado y comentado
- [ ] Manejo de errores implementado
- [ ] Validaciones en frontend y backend
- [ ] Estructura de archivos coherente

---

## 🚨 Comandos de Emergencia

Si algo falla, ejecutar en orden:

1. **Limpiar e instalar:**
   ```bash
   # Backend
   cd backend
   rm -rf node_modules package-lock.json
   npm install
   
   # Frontend
   cd ../frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Verificar puertos:**
   ```bash
   netstat -an | find ":3000"
   netstat -an | find ":3001"
   ```

3. **Matar procesos en puertos:**
   ```bash
   npx kill-port 3000
   npx kill-port 3001
   ```

4. **Verificar proyecto:**
   ```bash
   # Ejecutar check-project.bat
   ```

---

**✅ Proyecto verificado y listo para producción académica**