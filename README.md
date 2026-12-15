# M.K Taller Metalúrgico — Landing Page

Landing page oficial para **M.K: Herrería y Metalurgia** (`M.K Taller Metalúrgico`), ubicada en **27 de abril 1348, Mayor Buratovich, Argentina**.

## Stack tecnológico

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** para iconografía

## Estructura del proyecto

- `src/data/brand.ts` — Datos del taller (dirección, teléfonos/WhatsApp, enlace a Facebook).
- `src/data/catalog.ts` — Servicios, trabajos destacados y galería fotográfica.
- `src/components/` — Componentes modulares (`Navbar`, `Hero`, `ServicesSection`, `CatalogSection`, `GallerySection`, `ContactSection`, `Footer`, `FloatingWhatsApp`).
- `src/assets/images/` — Imágenes seleccionadas en alta resolución.

## Comandos locales

```bash
npm install
npm run dev
```

Para generar el build de producción:

```bash
npm run build
```

## Despliegue en Vercel

1. Importar el repositorio en [Vercel](https://vercel.com).
2. Framework Preset: **Vite** (detectado automáticamente).
3. Build Command: `npm run build` · Output Directory: `dist`.
