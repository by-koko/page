# by koko — Catálogo Web y Cotizador Estático

## Contexto del proyecto

**by koko** es una startup de repostería artesanal que actualmente opera sin presencia web centralizada, lo que genera tres problemas principales:

1. Falta de visibilidad digital para dar a conocer la marca y su oferta de repostería.
2. Los clientes no tienen un lugar claro donde consultar el menú disponible ni los tamaños reales de los postres.
3. El primer contacto para pedir informes o cotizar depende de explicar manualmente cada opción desde cero.

**Objetivo:** construir un sitio web estático (desplegable en **GitHub Pages**) que funcione como catálogo digital con guía visual de tamaños y canal directo de contacto/cotización hacia el WhatsApp de la dueña (`2721385928`).

**Para quién:**
- **Cliente final:** consulta el menú, revisa tamaños/porciones y solicita cotizaciones vía WhatsApp.
- **Dueña / Admin:** gestiona el catálogo, precios y disponibilidad directamente desde los archivos de datos/código del repositorio.

**Fuera de alcance (no construir):** backend o base de datos, panel administrativo con inicio de sesión en producción, carrito de compras transaccional, pasarela de pagos en línea, sistema automatizado de agenda/calendario, cálculo automático de precios y cupones de descuento.

---

## Reglas de negocio

### Arquitectura y despliegue
- El sitio debe ser 100% estático (HTML/CSS/JS o framework compilable a estáticos) compatible con **GitHub Pages**.
- Toda la información del menú, tamaños y estados de disponibilidad debe centralizarse en una estructura de datos limpia en el código (por ejemplo, un archivo `menu.json` o `products.js`) para facilitar que el admin agregue o edite productos sin tocar la maquetación.

### Roles y permisos
- **Cliente final (público):** acceso de solo lectura al catálogo, guía de tamaños, horarios y enlaces de contacto. No requiere registro ni inicio de sesión.
- **Dueña / Admin:** único rol autorizado para agregar productos, modificar sabores, actualizar tamaños o cambiar estados de disponibilidad mediante edición directa en el repositorio/código fuente.

### Catálogo de productos y tamaños
- El catálogo inicial consta de **4 productos**:
  1. Mostachón de fresas
  2. Pastel Red Velvet
  3. Pastel de jengibre
  4. Galletas
- **Tabla estándar de tamaños y porciones (aplica a pasteles y mostachón):**
  - **Individual (10.5 cm):** 1 a 2 personas.
  - **Chico (21 cm):** 8 a 10 personas.
  - **Mediano (24.5 cm):** 14 a 16 personas.
  - **Grande (27 cm):** 20 a 24 personas.
- **Excepción para Galletas:** al no manejarse por diámetro de molde estándar, su ficha debe mostrar la leyenda *"Preguntar por tamaños y presentaciones disponibles"* en lugar de la tabla de centímetros.
- **Disponibilidad:** cada producto debe contar con una bandera booleana en el código (ej. `disponible: true/false`) para poder marcarlo visualmente como *"Agotado temporalmente"* sin eliminarlo del catálogo.

### Flujo de cotización y contacto
- La sección/botón **"Cotizar"** no calculará precios automáticamente en esta versión; debe mostrar un aviso claro indicando: *"Próximamente podrás cotizar directamente desde aquí. Por lo mientras, mándanos mensaje para cotizar tu pedido"*.
- Todos los llamados a la acción (botones de cotizar e ícono de WhatsApp) deben redirigir mediante enlace directo (`https://wa.me/522721385928`) con un mensaje predeterminado opcional (ej. *"Hola by koko, me gustaría cotizar un pedido..."*).

### Avisos operativos (informativos)
- **Anticipación mínima:** debe mostrarse de forma visible en la portada y en la vista de cotización el aviso: *"Todos los pedidos se realizan con mínimo 36 horas de anticipación"*.
- **Horarios de atención:** debe mostrarse visiblemente en la portada:
  - Lunes a Viernes: 10:00 AM a 6:00 PM
  - Sábado y Domingo: 11:00 AM a 5:00 PM

---

## Notas técnicas

- **Caché:** al modificar `css/estilos.css`, `js/app.js` o `js/datos.js`, actualizar el parámetro `?v=AAAAMMDD` de esas tres referencias en `index.html` (GitHub Pages cachea ~10 min).
