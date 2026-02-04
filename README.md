# Sistema de Registro de Equipos Web (MVP)

Un sistema web completo para la gestión de reportes de equipos, desarrollado con Node.js/Express en el backend y React en el frontend.

## 🚀 Características

- **Frontend React**: Interfaz moderna y responsiva
- **Backend Express**: API RESTful robusta
- **CRUD Completo**: Crear, leer, actualizar y eliminar reportes
- **Validaciones**: Límite de 1000 caracteres en mensajes
- **Tiempo Real**: Actualización automática de la lista de reportes
- **Diseño Intuitivo**: Interfaz fácil de usar basada en el diseño proporcionado

## 📁 Estructura del Proyecto

```
sistema-registro-equipos/
├── backend/                 # Servidor Node.js + Express
│   ├── controllers/         # Lógica de negocio
│   │   └── reportController.js
│   ├── models/             # Modelos de datos
│   │   └── Report.js
│   ├── routes/             # Definición de rutas
│   │   └── reportRoutes.js
│   ├── package.json        # Dependencias del backend
│   └── index.js           # Servidor principal
├── frontend/               # Aplicación React
│   ├── public/            # Archivos públicos
│   │   └── index.html
│   ├── src/               # Código fuente
│   │   ├── components/    # Componentes React
│   │   │   ├── ReportForm.js
│   │   │   └── ReportList.js
│   │   ├── styles/        # Estilos CSS
│   │   │   ├── index.css
│   │   │   ├── ReportForm.css
│   │   │   └── ReportList.css
│   │   ├── App.js         # Componente principal
│   │   └── index.js       # Punto de entrada
│   └── package.json       # Dependencias del frontend
└── README.md              # Este archivo
```

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm (viene incluido con Node.js)

### 1. Clonar o descargar el proyecto

```bash
# Si tienes git instalado
git clone <url-del-repositorio>
cd sistema-registro-equipos

# O simplemente descarga y extrae los archivos
```

### 2. Instalar dependencias del Backend

```bash
cd backend
npm install
```

### 3. Instalar dependencias del Frontend

```bash
cd ../frontend
npm install
```

## 🚀 Ejecución de la Aplicación

### Opción 1: Ejecución Manual (Recomendada)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# O alternativamente: npm start
```

El backend se ejecutará en: http://localhost:3000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

El frontend se ejecutará en: http://localhost:3001 (o el siguiente puerto disponible)

### Opción 2: Ejecución con un solo comando (Windows)

Crear un archivo `start.bat` en la raíz del proyecto:

```batch
@echo off
echo Iniciando Sistema de Registro de Equipos...
start cmd /k "cd backend && npm run dev"
timeout /t 3
start cmd /k "cd frontend && npm start"
echo Aplicacion iniciada!
```

## 📋 Uso de la Aplicación

### Crear un Reporte

1. Abre tu navegador en http://localhost:3001
2. Completa el formulario con:
   - **Para**: Destinatario del reporte
   - **Título**: Asunto del reporte
   - **De**: Remitente del reporte
   - **Mensaje**: Descripción detallada (máximo 1000 caracteres)
3. Haz clic en el botón morado "Enviar"

### Visualizar Reportes

- Los reportes aparecen automáticamente en la sección "Reportes Enviados"
- Cada reporte muestra toda la información enviada
- Puedes eliminar reportes individuales con el botón "Eliminar"

### Probar la API (Opcional)

Puedes probar los endpoints directamente:

```bash
# Obtener todos los reportes
curl http://localhost:3000/api/reports

# Crear un nuevo reporte
curl -X POST http://localhost:3000/api/reports \
  -H "Content-Type: application/json" \
  -d '{
    "para": "Administrador",
    "titulo": "Reporte de prueba",
    "de": "Usuario Test",
    "mensaje": "Este es un mensaje de prueba"
  }'

# Health check
curl http://localhost:3000/health
```

## 🔧 Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/reports` | Obtener todos los reportes |
| POST | `/api/reports` | Crear un nuevo reporte |
| GET | `/api/reports/:id` | Obtener reporte por ID |
| PUT | `/api/reports/:id` | Actualizar reporte |
| DELETE | `/api/reports/:id` | Eliminar reporte específico |
| DELETE | `/api/reports` | Eliminar todos los reportes |
| GET | `/health` | Health check del servidor |

## 🎯 Funcionalidades Implementadas

### MVP Funcionando (30 pts)
- ✅ CRUD completo de reportes
- ✅ Formulario funcional con validaciones
- ✅ Visualización de reportes en tiempo real
- ✅ Backend en localhost:3000
- ✅ Frontend en React con interfaz intuitiva

### Estructura Visual (10 pts)
- ✅ Diseño basado en la imagen proporcionada
- ✅ Formulario con campos: Para, Título, De, Mensaje
- ✅ Botón morado "Enviar"
- ✅ Contador de caracteres (máximo 1000)
- ✅ Iconos decorativos en el formulario
- ✅ Lista de reportes con diseño de tarjetas

### Buenas Prácticas (5 pts)
- ✅ Código organizado en carpetas separadas
- ✅ Separación clara entre frontend y backend
- ✅ Comentarios en el código
- ✅ Manejo de errores
- ✅ Validaciones tanto en frontend como backend
- ✅ Estructura de archivos coherente

## 🔍 Solución de Problemas

### El backend no inicia
- Verifica que estés en la carpeta `backend`
- Ejecuta `npm install` para instalar dependencias
- Verifica que el puerto 3000 esté disponible

### El frontend no se conecta al backend
- Asegúrate de que el backend esté ejecutándose en localhost:3000
- Verifica la configuración del proxy en `frontend/package.json`
- Revisa la consola del navegador para errores

### Error de CORS
- El backend ya incluye configuración CORS
- Si persiste, verifica que ambos servidores estén ejecutándose

### Los reportes no se guardan
- Los reportes se almacenan en memoria (se pierden al reiniciar el servidor)
- Esto es normal para el MVP, los datos persisten mientras el servidor esté activo

## 🚀 Futuras Mejoras

### Corto Plazo
- [ ] Base de datos persistente (MongoDB/PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Paginación de reportes
- [ ] Búsqueda y filtros

### Mediano Plazo
- [ ] Adjuntar archivos a los reportes
- [ ] Notificaciones por email
- [ ] Dashboard con estadísticas
- [ ] Exportar reportes a PDF/Excel

### Largo Plazo
- [ ] Aplicación móvil
- [ ] Sistema de roles y permisos
- [ ] Integración con sistemas externos
- [ ] Análisis avanzado de datos

## 📝 Notas Técnicas

- **Almacenamiento**: Los datos se guardan en memoria del servidor (se pierden al reiniciar)
- **Puerto Backend**: 3000 (configurable via variable de entorno PORT)
- **Puerto Frontend**: 3001 (asignado automáticamente por React)
- **Base de Datos**: No implementada en el MVP (usar memoria)

## 👥 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE para más detalles.

---

**Desarrollado como MVP para Sistema de Registro de Equipos Web**