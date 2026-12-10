/* =============================================================
   by koko — DATOS DEL SITIO
   -------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para cambiar el
   menú, los tamaños, la disponibilidad, los horarios, los avisos
   o el número de WhatsApp. No hace falta tocar el HTML ni el CSS.

   - Para marcar un producto como agotado: disponible: false
   - Para agregar un producto: copia un bloque { ... } de la
     lista "productos", pégalo al final y cambia sus datos.
   - Para poner foto: guarda la imagen en la carpeta assets/
     y escribe su ruta en "imagen", ej. "assets/red-velvet.jpg".
     Si "imagen" está vacío se muestra una ilustración genérica.
   ============================================================= */

window.BYKOKO = {
  whatsapp: {
    numero: "522721385928",           // con lada de país (52) para wa.me
    numeroVisible: "272 138 5928",
    mensaje: "Hola, me gustaría cotizar un pedido...",
  },

  anticipacion: "Todos los pedidos se realizan con mínimo 36 horas de anticipación",
  anticipo: "Se requiere un anticipo del 50% para confirmar tu pedido; el resto se liquida en la entrega.",

  /* Pausa de pedidos (temporada). Fechas en hora del centro de México (-06:00).
     - Antes de "inicio": se avisa la fecha límite.
     - Entre "inicio" y "fin": el cotizador se desactiva y se avisa cuándo se reanuda.
     - Después de "fin": el aviso desaparece solo.
     Para quitarla por completo, cambia a:  pausa: null,                        */
  pausa: {
    inicio: "2026-12-24T16:00:00-06:00",
    fin: "2027-01-03T00:00:00-06:00",
    avisoAntes: "Recibimos pedidos hasta el 24 de diciembre antes de las 4:00 PM. Reanudamos el 3 de enero.",
    avisoDurante: "Por ahora no estamos tomando pedidos. Reanudamos el 3 de enero. ¡Felices fiestas!",
  },

  horarios: [
    { dias: "Lunes a Viernes", horas: "10:00 AM a 6:00 PM" },
    { dias: "Sábado y Domingo", horas: "11:00 AM a 5:00 PM" },
  ],

  // Tabla estándar de tamaños (aplica a pasteles y mostachón)
  tamanos: [
    { nombre: "Individual", diametroCm: 10.5, personas: "1 a 2 personas" },
    { nombre: "Chico",      diametroCm: 21,   personas: "8 a 10 personas" },
    { nombre: "Mediano",    diametroCm: 24.5, personas: "14 a 16 personas" },
    { nombre: "Grande",     diametroCm: 27,   personas: "20 a 24 personas" },
  ],

  /* "articulo" se usa en el mensaje de WhatsApp: "Hola, me gustaría cotizar un Pastel Red Velvet..."
     Si un producto NO usa la tabla de tamaños, define "presentaciones" con sus opciones. */
  productos: [
    {
      nombre: "Mostachón de fresas",
      articulo: "un",
      descripcion: "Base crujiente de nuez y galleta, crema suave y fresas frescas.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: true,
    },
    {
      nombre: "Pastel Red Velvet",
      articulo: "un",
      descripcion: "Bizcocho aterciopelado de cacao con betún de queso crema.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: true,
    },
    {
      nombre: "Pastel de jengibre",
      articulo: "un",
      descripcion: "Pan especiado de jengibre, canela y piloncillo.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: true,
    },
    {
      nombre: "Galletas",
      articulo: "unas",
      descripcion: "Galletas artesanales horneadas el mismo día.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: false,
      // Presentación única; cuando se confirme, cambia el nombre y el detalle aquí.
      presentaciones: [
        { nombre: "Presentación única", detalle: "Por confirmar" },
      ],
      notaTamanos: "Se venden en una sola presentación (por confirmar).",
    },
  ],
};
