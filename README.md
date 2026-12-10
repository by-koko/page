# by koko — sitio web

Catálogo estático de by koko (repostería artesanal) para GitHub Pages.

## Editar el menú

Todo el contenido vive en **`js/datos.js`**: productos, disponibilidad, tamaños, horarios, aviso de anticipación y número de WhatsApp.

- **Marcar como agotado:** cambia `disponible: true` a `disponible: false`.
- **Agregar un producto:** copia un bloque `{ ... }` de `productos` y cambia sus datos.
- **Poner foto:** sube la imagen a `assets/` y escribe su ruta en `imagen` (ej. `"assets/red-velvet.jpg"`).
- **Presentación de galletas:** cuando se confirme, cambia `presentaciones` y `notaTamanos` del producto Galletas.
- **Pausa de pedidos:** el bloque `pausa` define la fecha límite y la de reanudación. La página cambia sola: antes avisa la fecha límite, durante la pausa desactiva el cotizador y después el aviso desaparece. Para quitarla, pon `pausa: null`.

## Caché (importante al publicar cambios)

GitHub Pages deja que los navegadores guarden los archivos hasta ~10 minutos. Para que los celulares bajen la versión nueva, `index.html` carga los archivos con `?v=AAAAMMDD`:

```html
<link rel="stylesheet" href="css/estilos.css?v=20261210">
<script src="js/datos.js?v=20261210"></script>
<script src="js/app.js?v=20261210"></script>
```

**Cada vez que cambies `css/`, `js/app.js` o `js/datos.js`, cambia ese número** (por ejemplo a la fecha del día) en las tres líneas.

## Estructura

```
index.html        página
css/estilos.css   estilos (colores en :root)
js/datos.js       contenido editable
js/app.js         dibuja el catálogo a partir de datos.js
assets/           logo, favicon y fotos
```

## Publicar en GitHub Pages

Settings → Pages → *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
