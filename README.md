# Sistema de Registro de Equipos Web (MVP)

Un sistema web completo para la gestión de reportes de equipos, desarrollado con Node.js/Express en el backend y React en el frontend.

## 🚀 Características

- **Frontend React**: Interfaz moderna y responsiva con navegación entre vistas
- **Backend Express**: API RESTful robusta con soporte para archivos
- **CRUD Completo**: Crear, leer, actualizar y eliminar reportes
- **Archivos Adjuntos**: Subida y descarga de archivos (imágenes, PDF, documentos)
- **Validaciones**: Límite de 1000 caracteres en mensajes y validación de archivos
- **Vistas Separadas**: Navegación clara entre crear reportes y visualizar enviados
- **Diseño Moderno**: Interfaz limpia con tarjetas, bordes redondeados y sombras
- **Tiempo Real**: Actualización automática de la lista de reportes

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
│   ├── uploads/            # Archivos subidos (creado automáticamente)
│   ├── package.json        # Dependencias del backend
│   └── index.js           # Servidor principal
├── frontend/               # Aplicación React
│   ├── public/            # Archivos públicos
│   │   └── index.html
│   ├── src/               # Código fuente
│   │   ├── components/    # Componentes React
│   │   │   ├── Navigation.js    # Navegación entre vistas
│   │   │   ├── ReportForm.js    # Formulario de creación
│   │   │   └── ReportList.js    # Lista de reportes
│   │   ├── styles/        # Estilos CSS
│   │   │   ├── index.css
│   │   │   ├── Navigation.css
│   │   │   ├── ReportForm.css
│   │   │   └── ReportList.css
│   │   ├── App.js         # Componente principal
│   │   └── index.js       # Punto de entrada
│   └── package.json       # Dependencias del frontend
├── start.bat              # Script de inicio para Windows
├── .gitignore            # Archivos a ignorar
└── README.md             # Este archivo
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

Doble clic en el archivo `start.bat` en la raíz del proyecto.

## 📋 Uso de la Aplicación

### Vista 1: Crear Reporte

1. Abre tu navegador en http://localhost:3001
2. En la navegación, selecciona "Crear Reporte" (vista por defecto)
3. Completa el formulario con:
   - **Para**: Destinatario del reporte
   - **Título**: Asunto del reporte
   - **De**: Remitente del reporte
   - **Mensaje**: Descripción detallada (máximo 1000 caracteres)
4. **Adjuntar archivo (opcional)**:
   - Haz clic en el ícono de clip 📎
   - Selecciona un archivo (imágenes, PDF, Word, texto)
   - Máximo 10MB por archivo
   - Para quitar el archivo, haz clic en la ✕ roja
5. **Limpiar formulario**: Usa el ícono de papelera para borrar todo
6. Haz clic en el botón morado "Enviar"
7. Verás un mensaje de confirmación y serás redirigido a la vista de reportes

### Vista 2: Reportes Enviados

1. En la navegación, selecciona "Reportes Enviados"
2. Visualiza todos los reportes enviados en formato de tarjetas
3. Cada reporte muestra:
   - Para, Título, De, Mensaje
   - Fecha de creación
   - Archivo adjunto (si existe) con opción de descarga
4. Puedes eliminar reportes individuales
5. Si no hay reportes, verás un mensaje informativo

### Funcionalidades de Archivos

- **Tipos permitidos**: Imágenes (JPG, PNG, GIF), PDF, Word, texto
- **Tamaño máximo**: 10MB por archivo
- **Visualización**: Iconos específicos según tipo de archivo
- **Descarga**: Clic en el botón de descarga ⬇️ para obtener el archivo

## 🔧 Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/reports` | Obtener todos los reportes |
| POST | `/api/reports` | Crear un nuevo reporte (con archivo opcional) |
| GET | `/api/reports/:id` | Obtener reporte por ID |
| PUT | `/api/reports/:id` | Actualizar reporte |
| DELETE | `/api/reports/:id` | Eliminar reporte específico |
| DELETE | `/api/reports` | Eliminar todos los reportes |
| GET | `/uploads/:filename` | Descargar archivo adjunto |
| GET | `/health` | Health check del servidor |

## 🎯 Funcionalidades Implementadas

### MVP Funcionando (30 pts)
- ✅ CRUD completo de reportes
- ✅ Formulario funcional con validaciones
- ✅ Manejo de archivos adjuntos
- ✅ Visualización de reportes en vistas separadas
- ✅ Backend en localhost:3000
- ✅ Frontend en React con navegación

### Estructura Visual (10 pts)
- ✅ Diseño moderno, limpio y minimalista
- ✅ Vistas separadas con navegación clara
- ✅ Formulario centrado con campos requeridos
- ✅ Solo dos íconos funcionales (adjuntar y limpiar)
- ✅ Botón morado "Enviar" con confirmación visual
- ✅ Tarjetas con bordes redondeados y sombras
- ✅ Manejo visual de archivos adjuntos
- ✅ Diseño responsivo

### Buenas Prácticas (5 pts)
- ✅ Código organizado en carpetas separadas
- ✅ Separación clara entre vistas
- ✅ Componentes React modulares
- ✅ Manejo correcto del estado
- ✅ Validaciones en frontend y backend
- ✅ Manejo de errores
- ✅ Comentarios en el código

## 🔍 Solución de Problemas

### El backend no inicia
- Verifica que estés en la carpeta `backend`
- Ejecuta `npm install` para instalar dependencias
- Verifica que el puerto 3000 esté disponible

### Error al subir archivos
- Verifica que el archivo sea menor a 10MB
- Asegúrate de que sea un tipo de archivo permitido
- El directorio `backend/uploads` se crea automáticamente

### Los archivos no se descargan
- Verifica que el backend esté ejecutándose
- Los archivos se sirven desde `http://localhost:3000/uploads/`

### El frontend no se conecta al backend
- Asegúrate de que el backend esté ejecutándose en localhost:3000
- Verifica la configuración del proxy en `frontend/package.json`

## 🚀 Futuras Mejoras

### Corto Plazo
- [ ] Base de datos persistente (MongoDB/PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Paginación de reportes
- [ ] Búsqueda y filtros
- [ ] Previsualización de imágenes

### Mediano Plazo
- [ ] Notificaciones por email
- [ ] Dashboard con estadísticas
- [ ] Exportar reportes a PDF/Excel
- [ ] Comentarios en reportes
- [ ] Categorías de reportes

### Largo Plazo
- [ ] Aplicación móvil
- [ ] Sistema de roles y permisos
- [ ] Integración con sistemas externos
- [ ] Análisis avanzado de datos
- [ ] Flujos de aprobación

## 📝 Notas Técnicas

- **Almacenamiento**: Los datos se guardan en memoria del servidor (se pierden al reiniciar)
- **Archivos**: Se almacenan en `backend/uploads/` (persisten al reiniciar)
- **Puerto Backend**: 3000 (configurable via variable de entorno PORT)
- **Puerto Frontend**: 3001 (asignado automáticamente por React)
- **Límites**: 10MB por archivo, 1000 caracteres por mensaje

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