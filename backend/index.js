/**
 * Servidor principal del backend
 * Sistema de Registro de Equipos Web - MVP
 * Configuración robusta y segura
 */

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');

// Importar rutas
const reportRoutes = require('./routes/reportRoutes');

// Crear aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// ===== CONFIGURACIÓN DE SEGURIDAD =====

// Helmet para headers de seguridad
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Rate limiting para prevenir ataques
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por ventana de tiempo
  message: {
    error: 'Demasiadas peticiones desde esta IP, intenta de nuevo en 15 minutos.'
  }
});
app.use('/api/', limiter);

// ===== CONFIGURACIÓN DE CORS =====
const corsOptions = {
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};
app.use(cors(corsOptions));

// ===== CONFIGURACIÓN DE BODY PARSING =====
// Aumentar límites para evitar errores 431 y manejar archivos grandes
app.use(express.json({ 
  limit: '50mb',
  parameterLimit: 50000
}));

app.use(express.urlencoded({ 
  limit: '50mb',
  extended: true,
  parameterLimit: 50000
}));

// ===== CONFIGURACIÓN DE ARCHIVOS =====

// Crear directorio de uploads si no existe
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configuración de multer para archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    // Generar nombre único para evitar conflictos
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const extension = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${extension}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB límite
    files: 1, // máximo 1 archivo por request
    fields: 10, // máximo 10 campos de formulario
    fieldSize: 1024 * 1024 // 1MB por campo
  },
  fileFilter: (req, file, cb) => {
    // Tipos de archivo permitidos
    const allowedMimes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Tipo de archivo no permitido: ${file.mimetype}`), false);
    }
  }
});

// Servir archivos estáticos con headers apropiados
app.use('/uploads', express.static(uploadsDir, {
  maxAge: '1d', // Cache por 1 día
  setHeaders: (res, path) => {
    // Headers de seguridad para archivos
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
  }
}));

// ===== MIDDLEWARE DE LOGGING =====
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  next();
});

// ===== MIDDLEWARE PARA MANEJO DE ERRORES DE HEADERS =====
app.use((req, res, next) => {
  // Prevenir error 431 limitando headers
  const headerSize = JSON.stringify(req.headers).length;
  if (headerSize > 8192) { // 8KB límite
    return res.status(431).json({
      success: false,
      message: 'Headers de request demasiado grandes'
    });
  }
  next();
});

// Hacer upload disponible globalmente
app.locals.upload = upload;

// ===== RUTAS PRINCIPALES =====
app.use('/api/reports', reportRoutes);

// Ruta de información del servidor
app.get('/', (req, res) => {
  res.json({
    message: 'Sistema de Registro de Equipos Web - Backend API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString(),
    endpoints: {
      reports: '/api/reports',
      uploads: '/uploads',
      health: '/health'
    },
    limits: {
      fileSize: '10MB',
      bodySize: '50MB',
      rateLimit: '100 requests per 15 minutes'
    }
  });
});

// Ruta de health check
app.get('/health', (req, res) => {
  const uptime = process.uptime();
  const memoryUsage = process.memoryUsage();
  
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(uptime / 60)} minutes`,
    memory: {
      used: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)} MB`,
      total: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)} MB`
    },
    environment: process.env.NODE_ENV || 'development'
  });
});

// ===== MIDDLEWARE PARA RUTAS NO ENCONTRADAS =====
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    path: req.originalUrl,
    method: req.method,
    availableEndpoints: [
      'GET /',
      'GET /health',
      'GET /api/reports',
      'POST /api/reports',
      'DELETE /api/reports/:id'
    ]
  });
});

// ===== MIDDLEWARE PARA MANEJO DE ERRORES =====
app.use((error, req, res, next) => {
  console.error('=== ERROR DETECTADO ===');
  console.error('Timestamp:', new Date().toISOString());
  console.error('URL:', req.url);
  console.error('Method:', req.method);
  console.error('Error:', error.message);
  console.error('Stack:', error.stack);
  console.error('========================');
  
  // Errores específicos de Multer
  if (error instanceof multer.MulterError) {
    switch (error.code) {
      case 'LIMIT_FILE_SIZE':
        return res.status(400).json({
          success: false,
          message: 'El archivo es demasiado grande (máximo 10MB)',
          code: 'FILE_TOO_LARGE'
        });
      case 'LIMIT_FILE_COUNT':
        return res.status(400).json({
          success: false,
          message: 'Demasiados archivos (máximo 1)',
          code: 'TOO_MANY_FILES'
        });
      case 'LIMIT_UNEXPECTED_FILE':
        return res.status(400).json({
          success: false,
          message: 'Campo de archivo inesperado',
          code: 'UNEXPECTED_FILE'
        });
      default:
        return res.status(400).json({
          success: false,
          message: `Error de archivo: ${error.message}`,
          code: 'FILE_ERROR'
        });
    }
  }
  
  // Error de tipo de archivo
  if (error.message.includes('Tipo de archivo no permitido')) {
    return res.status(400).json({
      success: false,
      message: error.message,
      code: 'INVALID_FILE_TYPE',
      allowedTypes: ['JPG', 'PNG', 'GIF', 'PDF', 'DOC', 'DOCX', 'TXT']
    });
  }
  
  // Errores de sintaxis JSON
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      success: false,
      message: 'JSON malformado en el request',
      code: 'INVALID_JSON'
    });
  }
  
  // Error genérico del servidor
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    code: 'INTERNAL_ERROR',
    ...(process.env.NODE_ENV === 'development' && { 
      details: error.message 
    })
  });
});

// ===== MANEJO DE SEÑALES DEL SISTEMA =====
process.on('SIGTERM', () => {
  console.log('SIGTERM recibido, cerrando servidor gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT recibido, cerrando servidor gracefully...');
  process.exit(0);
});

// ===== INICIAR SERVIDOR =====
const server = app.listen(PORT, () => {
  console.log('=================================');
  console.log('🚀 SERVIDOR INICIADO EXITOSAMENTE');
  console.log('=================================');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📋 API: http://localhost:${PORT}/api/reports`);
  console.log(`📁 Archivos: http://localhost:${PORT}/uploads`);
  console.log(`❤️  Health: http://localhost:${PORT}/health`);
  console.log(`🛡️  Seguridad: Helmet + Rate Limiting activados`);
  console.log(`📊 Límites: 10MB archivos, 50MB body, 100 req/15min`);
  console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
  console.log('=================================');
});

// Manejo de errores del servidor
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Error: Puerto ${PORT} ya está en uso`);
    console.error('💡 Soluciones:');
    console.error('   1. Cambiar el puerto: PORT=3001 npm run dev');
    console.error('   2. Matar proceso: npx kill-port 3000');
    console.error('   3. Usar otro puerto disponible');
  } else {
    console.error('❌ Error del servidor:', error.message);
  }
  process.exit(1);
});