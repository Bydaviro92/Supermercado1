# Añadir imágenes a los productos 🖼️

Puedes añadir imágenes a los productos editando `data/data.json` y usando la propiedad `image` en cada producto.

Formato recomendado:

{
  "name": "Manzana",
  "price": 0.30,
  "description": "Manzana roja",
  "destacado": true,
  "image": "images/manzana.jpg"
}

- `image` puede ser una ruta relativa (ej. `images/manzana.jpg` o `assets/images/manzana.jpg`) o una URL externa (`https://.../manzana.jpg`).
- Las imágenes se muestran en las tarjetas con `object-fit: cover`; se recomienda usar una relación 4:3 o 1:1 para mejores resultados.
- Coloca las imágenes dentro de la carpeta `images/` de tu proyecto (o la que prefieras) y usa la ruta relativa en `image`.
- Si no añades `image`, la tarjeta mostrará solo el nombre/descripción y el botón de añadir a la cesta.

Consejo: optimiza las imágenes (WebP o JPEG comprimido) para mejorar la carga. 👍