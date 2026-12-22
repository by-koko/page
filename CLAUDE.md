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

**Fuera de alcance (no construir):** backend o base de datos, panel administrativo con inicio de sesión en producción, carrito de compras transaccional (el carrito del cotizador solo arma el mensaje de WhatsApp, sin cobro), pasarela de pagos en línea, sistema automatizado de agenda/calendario, cálculo automático de precios y cupones de descuento.

---

## Reglas de negocio

### Arquitectura y despliegue
- El sitio debe ser 100% estático (HTML/CSS/JS sin compilación) y se publica con **GitHub Pages** desde la rama `main`, carpeta raíz: https://by-koko.github.io/page/
- Toda la información del menú, tamaños, disponibilidad, avisos, horarios y WhatsApp se centraliza en **`js/datos.js`** para que el admin edite contenido sin tocar la maquetación. `js/app.js` solo dibuja la página a partir de esos datos.

### Roles y permisos
- **Cliente final (público):** acceso de solo lectura al catálogo, guía de tamaños, horarios y enlaces de contacto. No requiere registro ni inicio de sesión.
- **Dueña / Admin:** único rol autorizado para agregar productos, modificar sabores, actualizar tamaños o cambiar estados de disponibilidad mediante edición directa en el repositorio/código fuente.

### Navegación y diseño
- **Sin encabezado/barra de secciones.** La portada concentra la navegación con tres botones circulares rojos: **Menú**, **Tamaños** y **Cotizar**.
- Al salir de la portada aparece un **botón flotante rojo con flecha** (arriba del botón de WhatsApp) que regresa al inicio con desplazamiento suave.
- **Botón flotante de WhatsApp** siempre visible en la esquina inferior derecha.
- La portada **no lleva lema ni párrafos de texto**: solo logo, círculos, horario y una nota breve de anticipación.
- Colores de marca (tomados de la página anterior): azul marino `#1e348a`, rojo `#e4233a`, crema `#f7f1e3`. Logo con texto azul y cacao rojo.
- El sitio debe ser **completamente responsivo** (desde 320 px de ancho hasta escritorio).
- Textos: usar "sobre pedido" en lugar de "por encargo".

### Catálogo de productos y tamaños
- El catálogo inicial consta de **4 productos**:
  1. Mostachón de fresas
  2. Pastel Red Velvet
  3. Pastel de jengibre
  4. Galletas
- **Tabla estándar de tamaños y porciones (aplica a pasteles y mostachón):**
  - **Individual (traste rectangular de 17 × 7 cm):** 1 a 2 personas *(porciones por confirmar con by koko)*.
  - **Chico (20 cm):** 8 a 10 personas. *(antes 21 cm; by koko lo cambió)*
  - **Mediano (24.5 cm):** 14 a 16 personas.
  - **Grande (27 cm):** 20 a 24 personas.
- La sección **Tamaños** dibuja todos los tamaños a escala entre sí: los redondos como círculos y el Individual como rectángulo, con la etiqueta "17 × 7 cm" (sin la palabra "traste"). No repite la nota de Galletas (esa información solo vive en su tarjeta del menú).
- El Individual redondo de 10.5 cm se eliminó; **regresó como traste rectangular de 17 × 7 cm** (en `js/datos.js` usa `largoCm`/`anchoCm` en lugar de `diametroCm`).
- **Excepción para Galletas:** (antes caja de 8, luego 10; la presentación final es de 12) no usan la tabla de centímetros. Se venden en **una sola presentación: caja de 12 galletas variadas**. Los sabores **no se eligen**, van variados y le tocan al cliente al azar. En la tarjeta del menú dice *"12 galletas variadas"* (sin cursiva) y en el cotizador *"Caja de 12 · Sabores variados"* y en el mensaje como *"• 2 × Galletas (caja de 12)"*.
- **Disponibilidad:** cada producto tiene la bandera `disponible: true/false`. Si es `false` se marca como *"Agotado temporalmente"* sin eliminarlo del catálogo y no se puede elegir en el cotizador.

### Flujo de cotización y contacto
- El **cotizador funciona como carrito** (sin pagos ni precios; solo arma el pedido para WhatsApp):
  1. Elige postre → 2. elige tamaño (o presentación; si solo hay una se selecciona sola) → 3. elige cantidad con −/+ y toca **"Agregar al pedido"**.
  - Se pueden agregar varios postres y tamaños. Si se agrega el mismo postre y tamaño otra vez, **se suman las cantidades** en la misma línea.
  - **"Tu pedido"** lista cada línea con su contador −/+ y botón para eliminar; el − en cantidad 1 (ícono de bote) también la elimina. Hay opción **"Vaciar"** (con confirmación). Máximo 99 por línea.
  - El pedido se guarda en el navegador del cliente (`localStorage`, clave `bykoko-pedido-v1`) para que no se pierda si va a WhatsApp y regresa.
  - **No se muestra vista previa del mensaje**; el cliente lo ve al abrir WhatsApp.
  - **Nombre obligatorio:** antes del botón de envío hay un campo *"Tu nombre"* (sin la palabra "obligatorio"; el bloqueo del botón y el mensaje de error ya lo indican). Sin nombre (mínimo 2 letras) no se puede enviar; al intentarlo aparece *"Escribe tu nombre para enviar tu pedido."* y se enfoca el campo. El nombre se recuerda en el navegador (`bykoko-nombre-v1`).
  - **"Enviar pedido por WhatsApp"** solo se activa con al menos un postre en el pedido **y** el nombre escrito.
- Formato del mensaje (sin medidas en cm ni porciones):
  ```
  Hola, soy Ana López. Me gustaría cotizar el siguiente pedido:
  • 2 × Mostachón de fresas (grande)
  • 1 × Pastel Red Velvet (individual)
  • 5 × Pastel de jengibre (grande)
  ```
- El botón **Cotizar** de cada producto del menú lleva al cotizador con ese postre ya seleccionado.
- El **botón flotante de WhatsApp y el del pie** son para **dudas** (zonas de envío, etc.), no para cotizar: mensaje *"Hola, tengo una pregunta..."*.
- Todos los mensajes empiezan con **"Hola, …"** (no "Hola by koko") y usan `https://wa.me/522721385928?text=...`.
- Aún **no** se muestran precios (ver Pendientes).

### Avisos operativos (informativos)
- Los avisos se muestran de forma **breve, visual y con tono cálido/cercano** (nada de tono de reglamento, párrafos largos ni franjas llamativas):
  - **Portada:** solo dos píldoras cortas dentro del recuadro de horario: *"Recibimos pedidos con 36 horas de anticipación"* y *"📍 Orizaba, Ver."*.
  - **Cotizar:** un panel suave titulado *"Para que tu pedido salga perfecto"* con tres puntos con ícono:
    - *Recuerda realizar tus pedidos con 36 h de anticipación.*
    - *Apártalo con el 50%* — El resto lo pagas cuando recibes tu pedido.
    - *Último día para pedidos: 23 de diciembre, 9 AM* — Después pausamos pedidos hasta nuevo aviso. *(solo antes del cierre)*
    - *Última entrega: 24 de diciembre, 4 PM* (sin fecha de regreso, para no contradecir el "hasta nuevo aviso").
- **Anticipación mínima:** pedidos con mínimo **36 horas** de anticipación.
- **Anticipo:** se requiere un **50% de anticipo**; el resto se liquida en la entrega.
- **Última entrega del año:** **24 de diciembre a las 4:00 PM** (`pausaEntregas`; el aviso desaparece solo a esa hora). Ya no se anuncia fecha de reanudación de entregas.
- **Cierre de pedidos (programado, `cierrePedidos` en `js/datos.js`):**
  - **Antes del 23 de diciembre de 2026, 9:00 AM:** tarjeta suave con ícono de calendario en la portada, arriba de los círculos: *"Último día para pedidos: 23 de diciembre, 9 AM · Después pausamos pedidos hasta nuevo aviso."* El mismo aviso encabeza el panel del cotizador.
  - **Desde el 23 de diciembre, 9:00 AM y hasta nuevo aviso:** la tarjeta de portada y la sección Cotizar muestran *"Por ahora no estamos recibiendo pedidos · Reanudaremos pedidos hasta nuevo aviso. ¡Gracias por tu cariño esta temporada!"*. El cotizador y su panel de avisos se ocultan, los botones del menú dicen *"Pedidos en pausa"* y **se quitan la bola flotante de WhatsApp y el WhatsApp del pie de página**.
  - Si alguien tiene la página abierta, se recarga sola a la hora del cierre.
  - **Para reabrir pedidos:** poner `cierrePedidos: null` en `js/datos.js` (y cambiar el `?v=`).
- **Zona de servicio:** by koko atiende **exclusivamente en Orizaba, Veracruz** (no Córdoba, no Puebla ni otras ciudades). Se avisa de forma discreta con una píldora con ícono de ubicación en el recuadro de horario (*"Orizaba, Ver."*; **sin "Solo en"**, by koko lo sintió agresivo) y con *"Orizaba, Veracruz"* en el pie de página. Textos en `zona` de `js/datos.js`.
- **Horarios de atención:** visibles en la portada y en el pie de página:
  - Lunes a Viernes: 10:00 AM a 6:00 PM
  - Sábado y Domingo: 11:00 AM a 5:00 PM

---

## Pendientes

- **Reabrir pedidos:** cuando by koko avise, quitar el cierre (`cierrePedidos: null`).
- **Precios:** by koko enviará los precios. Se mostrarán **precios exactos por postre y tamaño** en el cotizador (agregar `precios` por producto en `js/datos.js`), junto con el cálculo del 50% de anticipo.
- **Individual:** confirmar cuántas personas alcanza el traste de 17 × 7 cm (se dejó "1 a 2 personas").
- **Contenido real:** descripciones de los postres (las actuales son de ejemplo) y fotos de producto (`assets/`, campo `imagen`).

---

## Notas técnicas

- **Estructura:** `index.html`, `css/estilos.css`, `js/datos.js` (contenido), `js/app.js` (lógica), `assets/` (logos, favicon, fotos).
- **Caché:** GitHub Pages cachea ~10 min. Al modificar `css/estilos.css`, `js/app.js` o `js/datos.js`, actualizar el parámetro `?v=...` de esas tres referencias en `index.html` (y el ejemplo del `README.md`).
- **Fechas:** las fechas en `js/datos.js` van en hora del centro de México (`-06:00`).
- La imagen de referencia de la página anterior (`WhatsApp Image*.jpeg`) está en `.gitignore` y no se publica.
- **Mantener este archivo al día:** cada cambio de reglas o diseño pedido por by koko se refleja aquí siguiendo este mismo formato.
