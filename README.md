# ECOZ Industrial — Landing page

React 19 + Vite + Tailwind CSS v4 + lucide-react.

## Uso
```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # producción en /dist (listo para Netlify, Vercel, cPanel, etc.)
```

## Dónde editar
| Qué | Archivo |
|---|---|
| Colores y tipografía (paleta azul) | `src/index.css` → bloque `@theme` |
| Productos, categorías y marcas | `src/data/catalog.js` |
| Teléfonos, correo y WhatsApp | `src/lib/contact.js` |
| Fotos del hero (Unsplash, uso libre) | `src/assets/hero/` (recomendado 1280×960 WebP) |
| Imágenes de producto | `src/assets/products/<id>.webp` (el nombre = `id` en catalog.js) |

Para agregar un producto: copie la imagen a `src/assets/products/mi-producto.webp`
y añada una línea `p('mi-producto', 'Marca', 'Nombre', 'categoria', 'Descripción')` en `catalog.js`.

## Secciones
Header fijo con menú móvil · Hero con slideshow · Categorías (filtran el catálogo) ·
Catálogo con carrusel scroll-snap / vista cuadrícula, búsqueda, filtros y modal de detalle ·
Marcas en marquee · Proceso de cotización · Contacto con formulario que abre WhatsApp · Footer · Botón flotante de WhatsApp.
