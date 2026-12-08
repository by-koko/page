/* =============================================================
   by koko — DATOS DEL SITIO
   -------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para cambiar el
   menú, los tamaños, la disponibilidad, los horarios o el
   número de WhatsApp. No hace falta tocar el HTML ni el CSS.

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
    mensaje: "Hola by koko, me gustaría cotizar un pedido...",
  },

  anticipacion: "Todos los pedidos se realizan con mínimo 36 horas de anticipación",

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

  productos: [
    {
      nombre: "Mostachón de fresas",
      descripcion: "Base crujiente de nuez y galleta, crema suave y fresas frescas.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: true,
    },
    {
      nombre: "Pastel Red Velvet",
      descripcion: "Bizcocho aterciopelado de cacao con betún de queso crema.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: true,
    },
    {
      nombre: "Pastel de jengibre",
      descripcion: "Pan especiado de jengibre, canela y piloncillo.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: true,
    },
    {
      nombre: "Galletas",
      descripcion: "Galletas artesanales horneadas el mismo día.",
      imagen: "",
      disponible: true,
      usaTablaTamanos: false,
      notaTamanos: "Preguntar por tamaños y presentaciones disponibles",
    },
  ],
};
