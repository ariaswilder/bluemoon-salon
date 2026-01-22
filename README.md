# Salon Belleza BlueMoon

Sitio web premium para Salon Belleza BlueMoon - Experiencias de lujo en belleza y estética.

## 🚀 Despliegue en Vercel

### Despliegue Automático

1. **Conecta tu repositorio a Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "New Project"
   - Importa tu repositorio de GitHub/GitLab/Bitbucket
   - Vercel detectará automáticamente la configuración de Vite

2. **Configuración automática:**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Deploy:**
   - Haz clic en "Deploy"
   - Vercel construirá y desplegará tu sitio automáticamente

### Despliegue Manual

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Desplegar a producción
vercel --prod
```

## 🏗️ Desarrollo Local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📁 Estructura del Proyecto

```
salon-belleza-bluemoon/
├── public/              # Archivos estáticos
│   └── .htaccess       # Configuración para Apache
├── src/
│   ├── assets/         # Imágenes, iconos, estilos
│   ├── components/     # Componentes Vue reutilizables
│   ├── router/         # Configuración de Vue Router
│   ├── stores/         # Estado global con Pinia
│   ├── views/          # Páginas/Vistas
│   ├── App.vue         # Componente raíz
│   ├── main.ts         # Punto de entrada
│   └── style.css       # Estilos globales
├── vercel.json         # Configuración de Vercel
└── vite.config.ts      # Configuración de Vite
```

## 🛠️ Tecnologías

- **Framework:** Vue 3 + TypeScript
- **Build Tool:** Vite
- **Routing:** Vue Router (History Mode)
- **State Management:** Pinia
- **Styling:** Tailwind CSS
- **Animations:** @vueuse/motion
- **SEO:** @unhead/vue

## 🌐 Migración a Hosting Tradicional (Apache)

El proyecto incluye un archivo `.htaccess` en la carpeta `public/` para soporte de Vue Router en servidores Apache.

**Pasos para desplegar en hosting tradicional:**

1. Ejecuta `npm run build`
2. Sube el contenido de la carpeta `dist/` a tu servidor
3. El archivo `.htaccess` se copiará automáticamente
4. Asegúrate de que `mod_rewrite` esté habilitado en Apache

## 📝 Notas de Producción

- ✅ Build optimizado y minificado
- ✅ Configuración de TypeScript estricta
- ✅ Sin console.logs en producción
- ✅ SEO configurado con meta tags
- ✅ Soporte para Vercel y Apache
- ✅ Código limpio y estructurado

## 📧 Contacto

Para consultas sobre el sitio web, contacta al equipo de desarrollo.
