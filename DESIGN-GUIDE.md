# 🎨 Guía de Diseño - Sistema de Registro de Equipos Web

## Paleta de Colores Negro & Morado

### Colores Principales
```css
/* Fondos */
--bg-primary: #0f0f0f           /* Negro principal */
--bg-secondary: #1a1a1a         /* Gris muy oscuro */
--bg-card: #ffffff              /* Blanco para cards */
--bg-card-secondary: #f8f9fa    /* Gris muy claro */

/* Morados */
--purple-primary: #8b5cf6       /* Morado principal */
--purple-secondary: #a78bfa     /* Morado claro */
--purple-dark: #7c3aed          /* Morado oscuro */
--purple-light: #c4b5fd         /* Morado muy claro */
--purple-hover: #9333ea         /* Morado hover */

/* Textos */
--text-primary: #1f2937         /* Negro/gris oscuro */
--text-secondary: #6b7280       /* Gris medio */
--text-light: #9ca3af           /* Gris claro */
--text-white: #ffffff           /* Blanco */

/* Estados */
--success: #10b981              /* Verde suave */
--error: #ef4444                /* Rojo suave */
--warning: #f59e0b              /* Amarillo */
```

## Tipografía

### Fuente Principal
- **Familia**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700, 800
- **Características**: Sans-serif moderna, alta legibilidad

### Jerarquía de Tamaños
```css
--font-size-xs: 0.75rem     /* 12px - Texto muy pequeño */
--font-size-sm: 0.875rem    /* 14px - Texto pequeño */
--font-size-base: 1rem      /* 16px - Texto base */
--font-size-lg: 1.125rem    /* 18px - Texto grande */
--font-size-xl: 1.25rem     /* 20px - Subtítulos */
--font-size-2xl: 1.5rem     /* 24px - Títulos medianos */
--font-size-3xl: 1.875rem   /* 30px - Títulos grandes */
--font-size-4xl: 2.25rem    /* 36px - Títulos principales */
```

## Espaciado y Layout

### Sistema de Espaciado
```css
--spacing-xs: 0.25rem    /* 4px */
--spacing-sm: 0.5rem     /* 8px */
--spacing-md: 1rem       /* 16px */
--spacing-lg: 1.5rem     /* 24px */
--spacing-xl: 2rem       /* 32px */
--spacing-2xl: 3rem      /* 48px */
```

### Bordes Redondeados
```css
--border-radius-sm: 6px
--border-radius-md: 8px
--border-radius-lg: 12px
--border-radius-xl: 16px
```

### Sombras
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

## Componentes de Diseño

### 1. Navegación
- **Fondo**: Card blanco con sombra
- **Botones**: Bordes transparentes, hover morado
- **Estado activo**: Gradiente morado con texto blanco
- **Animaciones**: Hover con translateY y efectos shimmer

### 2. Formulario de Reportes
- **Container**: Card blanco con borde superior morado animado
- **Inputs**: Fondo gris claro, hover y focus con bordes morados
- **Botón enviar**: Gradiente morado con efectos de hover
- **Iconos**: Estilo lineal moderno, coherentes entre sí

### 3. Lista de Reportes
- **Cards**: Fondo blanco, borde izquierdo morado
- **Hover**: Elevación con sombra aumentada
- **Archivos adjuntos**: Fondo morado claro con bordes suaves
- **Estados**: Loading spinner, error y vacío bien definidos

## Animaciones

### Transiciones
```css
--transition-fast: 0.15s ease-in-out
--transition-normal: 0.3s ease-in-out
--transition-slow: 0.5s ease-in-out
```

### Animaciones Clave
- **fadeIn**: Entrada suave con opacidad y translateY
- **slideIn**: Entrada lateral con translateX
- **shimmer**: Efecto brillante en bordes superiores
- **bounce**: Rebote suave para iconos de archivos
- **pulse**: Pulsación para elementos de estado

## Iconografía

### Estilo de Iconos
- **Familia**: Feather Icons (estilo lineal)
- **Grosor**: 2px stroke
- **Esquinas**: Redondeadas (round)
- **Tamaño**: 24px por defecto

### Iconos Utilizados
- **📎 Adjuntar**: Clip moderno con líneas curvas
- **🗑️ Limpiar**: Papelera con líneas de contenido
- **⬇️ Descargar**: Flecha hacia abajo simple
- **✕ Quitar**: X simple para cerrar

## Estados de Interacción

### Hover
- **Elevación**: translateY(-2px a -8px)
- **Sombras**: Incremento de intensidad
- **Colores**: Transición a tonos más intensos
- **Escalado**: scale(1.05) para botones pequeños

### Focus
- **Outline**: Ring morado con transparencia
- **Sombras**: Combinación de sombra normal + ring
- **Accesibilidad**: Siempre visible para navegación por teclado

### Active
- **Reducción**: translateY(-1px)
- **Sombras**: Reducción temporal
- **Feedback**: Inmediato al hacer clic

## Responsive Design

### Breakpoints
```css
/* Tablet */
@media (max-width: 768px) {
  /* Navegación en columna */
  /* Formulario con padding reducido */
  /* Meta información en columna */
}

/* Móvil */
@media (max-width: 480px) {
  /* Padding mínimo */
  /* Tipografía reducida */
  /* Botones full-width */
}
```

### Adaptaciones Móviles
- **Navegación**: Botones apilados verticalmente
- **Formulario**: Padding reducido, botones full-width
- **Cards**: Información reorganizada en columnas
- **Archivos**: Layout vertical para mejor usabilidad

## Accesibilidad

### Contraste
- **Texto sobre blanco**: Ratio mínimo 4.5:1
- **Texto sobre morado**: Siempre blanco para máximo contraste
- **Estados de error**: Colores distintivos + iconos

### Navegación por Teclado
- **Focus visible**: Ring morado en todos los elementos
- **Tab order**: Lógico y secuencial
- **Skip links**: Para navegación rápida

### Semántica
- **Headers**: Jerarquía correcta (h1, h2, h3)
- **Labels**: Asociados correctamente con inputs
- **ARIA**: Atributos para estados dinámicos

## Mejores Prácticas

### Performance
- **CSS Variables**: Reutilización eficiente de valores
- **Animaciones**: GPU-accelerated (transform, opacity)
- **Lazy loading**: Para imágenes y componentes pesados

### Mantenibilidad
- **Nomenclatura**: BEM para clases CSS
- **Modularidad**: Un archivo CSS por componente
- **Documentación**: Comentarios explicativos en código

### Consistencia
- **Espaciado**: Sistema uniforme en toda la app
- **Colores**: Paleta limitada y coherente
- **Tipografía**: Jerarquía clara y consistente
- **Interacciones**: Comportamientos predecibles

## Ejemplos de Uso

### Botón Primario
```css
.primary-button {
  background: linear-gradient(135deg, var(--purple-primary), var(--purple-hover));
  color: var(--text-white);
  padding: var(--spacing-lg) var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  transition: all var(--transition-normal);
}

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}
```

### Card de Contenido
```css
.content-card {
  background: var(--bg-card);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  border-left: 4px solid var(--purple-primary);
  transition: all var(--transition-normal);
}

.content-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}
```

### Input de Formulario
```css
.form-input {
  padding: var(--spacing-lg);
  border: 2px solid #e5e7eb;
  border-radius: var(--border-radius-lg);
  background: var(--bg-card-secondary);
  transition: all var(--transition-normal);
}

.form-input:focus {
  border-color: var(--purple-primary);
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  transform: translateY(-1px);
}
```

---

**Diseño implementado con enfoque en estética, legibilidad y experiencia de usuario moderna.**