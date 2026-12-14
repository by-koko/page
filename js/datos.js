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
    mensaje: "Hola, tengo una pregunta...",  // botón flotante y pie: para dudas (las cotizaciones van por el cotizador)
  },

  // Zona de servicio: by koko atiende exclusivamente en Orizaba.
  zona: {
    portada: "Orizaba, Ver.",   // píldora dentro del recuadro de horario
    pie: "Orizaba, Veracruz",           // pie de página
  },

  /* Avisos clave: se muestran como tarjetas cortas arriba del cotizador.
     "icono" puede ser: reloj, anticipo, calendario.
     El primero también aparece como nota breve en la portada ("portada"). */
  avisos: [
    {
      icono: "reloj",
      titulo: "Recuerda realizar tus pedidos con 36 h de anticipación.",
      portada: "Recibimos pedidos con 36 horas de anticipación",
    },
    {
      icono: "anticipo",
      titulo: "Apártalo con el 50%",
      detalle: "El resto lo pagas cuando recibes tu pedido.",
    },
  ],

  /* Pausa de ENTREGAS (los pedidos se siguen recibiendo).
     Se muestra como un aviso más hasta la fecha "fin" y luego desaparece sola.
     Fechas en hora del centro de México (-06:00). Para quitarla: pausaEntregas: null, */
  pausaEntregas: {
    fin: "2027-01-04T00:00:00-06:00",
    icono: "calendario",
    titulo: "Última entrega: 24 de diciembre, 4 PM",
    detalle: "Entregamos de nuevo desde el 4 de enero.",
  },

  horarios: [
    { dias: "Lunes a Viernes", horas: "10:00 AM a 6:00 PM" },
    { dias: "Sábado y Domingo", horas: "11:00 AM a 5:00 PM" },
  ],

  /* Tabla estándar de tamaños (aplica a pasteles y mostachón).
     Redondos: diametroCm. Rectangulares (traste): largoCm y anchoCm. */
  tamanos: [
    { nombre: "Individual", largoCm: 17, anchoCm: 7, personas: "1 a 2 personas" },
    { nombre: "Chico",      diametroCm: 20,   personas: "8 a 10 personas" },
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
      // Presentación única: caja de 8 galletas surtidas (los sabores no se eligen).
      presentaciones: [
        { nombre: "Caja de 8", detalle: "Sabores surtidos" },
      ],
      notaTamanos: "Caja con 8 galletas de sabores surtidos. Los sabores van variados y no se pueden elegir: ¡te tocan de sorpresa!",
    },
  ],
};
