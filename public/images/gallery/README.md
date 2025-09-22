# Guía de Imágenes para la Galería

## Tamaños recomendados de imágenes

### Para la galería Before/After:
- **Tamaño óptimo:** 1200x800 px
- **Formato:** JPG o PNG
- **Peso máximo:** 500KB por imagen
- **Proporción:** 3:2 o 16:9

### Nomenclatura de archivos:
- `cessna-citation-before.jpg`
- `cessna-citation-after.jpg`
- `gulfstream-g650-before.jpg`
- `gulfstream-g650-after.jpg`
- `bombardier-global-before.jpg`
- `bombardier-global-after.jpg`

## Cómo agregar las imágenes:

1. Coloca todas las imágenes en esta carpeta: `/public/images/gallery/`

2. Actualiza el archivo `Gallery.tsx` con las rutas de las imágenes:
   ```javascript
   const galleryItems = [
     {
       id: 1,
       before: "/images/gallery/cessna-citation-before.jpg",
       after: "/images/gallery/cessna-citation-after.jpg",
       aircraft: "Cessna Citation X",
       service: "Detailing Premium"
     },
     // más items...
   ];
   ```

## Optimización de imágenes:

Para optimizar las imágenes antes de subirlas:
1. Usa herramientas como TinyPNG o Squoosh
2. Mantén la calidad en 80-85%
3. Asegúrate de que las imágenes before/after tengan el mismo tamaño

## Imágenes de miniaturas:

Las miniaturas en los botones de navegación usan las mismas imágenes pero se muestran más pequeñas, no necesitas crear versiones separadas.