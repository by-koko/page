/* by koko — pinta el sitio a partir de js/datos.js.
   Para cambiar contenido edita js/datos.js, no este archivo. */
(function () {
  "use strict";
  var D = window.BYKOKO;
  if (!D) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function one(sel) { return document.querySelector(sel); }

  function waLink(mensaje) {
    return "https://wa.me/" + D.whatsapp.numero + "?text=" + encodeURIComponent(mensaje || D.whatsapp.mensaje);
  }

  /* ---------- Avisos clave (arriba del cotizador) ---------- */
  var ICONOS = {
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    anticipo: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r=".6"/><circle cx="14.5" cy="14.5" r=".6"/>',
    calendario: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    entrega: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  };
  function icono(nombre) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONOS[nombre] || ICONOS.reloj) + "</svg>";
  }

  /* ---------- Cierre de pedidos (temporada) ---------- */
  var C = D.cierrePedidos;
  var cerrado = !!(C && Date.now() >= Date.parse(C.inicio));
  var anuncio = C ? (cerrado ? C.cerrado : C.anuncio) : null;

  function tarjetaAnuncio(nodo, a) {
    nodo.innerHTML = "";
    var ic = el("span", "anuncio__icono");
    ic.innerHTML = icono("calendario");
    nodo.appendChild(ic);
    var tx = el("span", "anuncio__texto");
    tx.appendChild(el("strong", "anuncio__titulo", a.titulo));
    if (a.detalle) tx.appendChild(el("span", "anuncio__detalle", a.detalle));
    nodo.appendChild(tx);
    nodo.hidden = false;
  }
  if (anuncio) all(".js-anuncio").forEach(function (n) { tarjetaAnuncio(n, anuncio); });

  if (cerrado) {
    tarjetaAnuncio(one(".js-cerrado"), C.cerrado);
    all(".js-abierto").forEach(function (n) { n.hidden = true; });
    all(".wa-flotante, .pie__wa").forEach(function (n) { n.remove(); });
  } else if (C) {
    // Si la página queda abierta, se recarga sola a la hora del cierre
    var falta = Date.parse(C.inicio) - Date.now();
    if (falta > 0 && falta < 2147483647) setTimeout(function () { location.reload(); }, falta + 1000);
  }

  var avisos = (D.avisos || []).slice();
  if (C && !cerrado) avisos.unshift({ icono: "calendario", titulo: C.anuncio.titulo, detalle: C.anuncio.detalle });
  if (D.pausaEntregas && Date.now() < Date.parse(D.pausaEntregas.fin)) avisos.push(D.pausaEntregas);

  var claves = one(".js-claves");
  if (claves) {
    avisos.forEach(function (a) {
      var li = el("li", "clave");
      var ic = el("span", "clave__icono");
      ic.innerHTML = icono(a.icono);
      li.appendChild(ic);
      var tx = el("span", "clave__texto");
      tx.appendChild(el("strong", "clave__titulo", a.titulo));
      if (a.detalle) tx.appendChild(el("span", "clave__detalle", a.detalle));
      li.appendChild(tx);
      claves.appendChild(li);
    });
  }
  var notaPortada = avisos.filter(function (a) { return a.portada; })[0];
  all(".js-nota-portada").forEach(function (p) {
    if (notaPortada) p.textContent = notaPortada.portada; else p.hidden = true;
  });
  all(".js-zona-portada").forEach(function (s) {
    if (D.zona && D.zona.portada) s.textContent = D.zona.portada; else s.parentNode.hidden = true;
  });
  all(".js-zona-pie").forEach(function (s) {
    if (D.zona && D.zona.pie) s.textContent = D.zona.pie; else s.parentNode.hidden = true;
  });

  /* ---------- Textos generales ---------- */
  all(".js-wa").forEach(function (a) { a.href = waLink(); });
  all(".js-numero").forEach(function (s) { s.textContent = D.whatsapp.numeroVisible; });
  all(".js-anio").forEach(function (s) { s.textContent = new Date().getFullYear(); });

  all(".js-horarios").forEach(function (ul) {
    D.horarios.forEach(function (h) {
      var li = el("li");
      li.appendChild(el("strong", null, h.dias + ": "));
      li.appendChild(document.createTextNode(h.horas));
      ul.appendChild(li);
    });
  });

  /* ---------- Medidas ---------- */
  function medida(t) {
    return t.diametroCm ? t.diametroCm + " cm" : t.largoCm + " × " + t.anchoCm + " cm";
  }
  function ladoMayor(t) { return t.diametroCm || Math.max(t.largoCm, t.anchoCm); }

  /* ---------- Opciones de tamaño por producto ---------- */
  function opcionesDe(p) {
    if (p.usaTablaTamanos) {
      return D.tamanos.map(function (t) {
        return {
          titulo: t.nombre,
          detalle: medida(t) + " · " + t.personas
        };
      });
    }
    return (p.presentaciones || []).map(function (pr) {
      return {
        titulo: pr.nombre,
        detalle: pr.detalle || ""
      };
    });
  }

  /* ---------- Cotizador (carrito) ---------- */
  var form = one(".js-cotizador");
  var boxPostre = one(".js-opciones-postre");
  var boxTamano = one(".js-opciones-tamano");
  var enviar = one(".js-enviar");
  var numCant = one(".js-cantidad");
  var avisoAgregar = one(".js-aviso-agregar");
  var lista = one(".js-lista");
  var MAX = 99;
  var sel = { producto: null, opcion: null, cantidad: 1 };
  var pedido = []; // [{ producto, opcion, cantidad }]
  var LS = "bykoko-pedido-v1";
  var LS_NOMBRE = "bykoko-nombre-v1";
  var campoNombre = one(".js-nombre");
  var errorNombre = one(".js-nombre-error");
  function nombre() { return campoNombre ? campoNombre.value.replace(/\s+/g, " ").trim() : ""; }

  function radio(name, value, titulo, detalle, disabled, onChange) {
    var label = el("label", "opcion" + (disabled ? " opcion--off" : ""));
    var input = el("input");
    input.type = "radio"; input.name = name; input.value = value; input.disabled = !!disabled;
    input.addEventListener("change", onChange);
    label.appendChild(input);
    var caja = el("span", "opcion__caja");
    caja.appendChild(el("span", "opcion__titulo", titulo));
    if (detalle) caja.appendChild(el("span", "opcion__detalle", detalle));
    label.appendChild(caja);
    return label;
  }

  function sacudir(nodo) {
    nodo.classList.remove("opciones--falta");
    void nodo.offsetWidth;
    nodo.classList.add("opciones--falta");
  }

  /* Guardar el pedido en este navegador (si no se puede, no pasa nada) */
  function guardar() {
    try {
      localStorage.setItem(LS, JSON.stringify(pedido.map(function (l) {
        return { p: l.producto.nombre, t: l.opcion.titulo, n: l.cantidad };
      })));
    } catch (e) {}
  }
  function cargar() {
    try {
      var datos = JSON.parse(localStorage.getItem(LS) || "[]");
      datos.forEach(function (d) {
        var p = D.productos.filter(function (x) { return x.nombre === d.p && x.disponible; })[0];
        if (!p) return;
        var o = opcionesDe(p).filter(function (x) { return x.titulo === d.t; })[0];
        var n = Math.min(MAX, Math.max(1, parseInt(d.n, 10) || 1));
        if (o) pedido.push({ producto: p, opcion: o, cantidad: n });
      });
    } catch (e) { pedido = []; }
  }

  function mensajePedido() {
    var lineas = pedido.map(function (l) {
      return "• " + l.cantidad + " × " + l.producto.nombre + " (" + l.opcion.titulo.toLowerCase() + ")";
    });
    return "Hola, soy " + nombre() + ". Me gustaría cotizar el siguiente pedido:\n" + lineas.join("\n");
  }

  function pintarPedido() {
    lista.innerHTML = "";
    var total = 0;
    pedido.forEach(function (l, i) {
      total += l.cantidad;
      var li = el("li", "linea");
      var info = el("div", "linea__info");
      info.appendChild(el("span", "linea__nombre", l.producto.nombre));
      info.appendChild(el("span", "linea__tam", l.opcion.titulo + (l.opcion.detalle ? " · " + l.opcion.detalle : "")));
      li.appendChild(info);

      var cont = el("div", "contador contador--chico");
      cont.setAttribute("role", "group");
      cont.setAttribute("aria-label", "Cantidad de " + l.producto.nombre + " " + l.opcion.titulo);
      var menos = el("button", "contador__btn", l.cantidad === 1 ? "" : "−");
      menos.type = "button";
      if (l.cantidad === 1) {
        menos.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
        menos.setAttribute("aria-label", "Quitar del pedido");
      } else {
        menos.setAttribute("aria-label", "Quitar uno");
      }
      menos.addEventListener("click", function () {
        if (l.cantidad > 1) l.cantidad--; else pedido.splice(i, 1);
        cambio();
      });
      var mas = el("button", "contador__btn", "+");
      mas.type = "button"; mas.setAttribute("aria-label", "Agregar uno"); mas.disabled = l.cantidad >= MAX;
      mas.addEventListener("click", function () { if (l.cantidad < MAX) { l.cantidad++; cambio(); } });
      cont.appendChild(menos);
      cont.appendChild(el("output", "contador__num", String(l.cantidad)));
      cont.appendChild(mas);
      li.appendChild(cont);

      var quitar = el("button", "linea__quitar", "×");
      quitar.type = "button"; quitar.setAttribute("aria-label", "Eliminar " + l.producto.nombre + " " + l.opcion.titulo);
      quitar.addEventListener("click", function () { pedido.splice(i, 1); cambio(); });
      li.appendChild(quitar);
      lista.appendChild(li);
    });

    var hay = pedido.length > 0;
    one(".js-vacio").hidden = hay;
    one(".js-vaciar").hidden = !hay;
    one(".js-total").textContent = hay ? "(" + total + (total === 1 ? " postre)" : " postres)") : "";
    actualizarEnviar();
  }

  // El envío requiere al menos un postre y el nombre del cliente
  function actualizarEnviar() {
    var listo = pedido.length > 0 && nombre().length >= 2;
    enviar.href = listo ? waLink(mensajePedido()) : "#";
    enviar.setAttribute("aria-disabled", listo ? "false" : "true");
    enviar.classList.toggle("boton--apagado", !listo);
    enviar.classList.toggle("boton--rojo", listo);
  }

  function cambio() { guardar(); pintarPedido(); }

  function pintarCantidad() {
    numCant.textContent = sel.cantidad;
    one(".js-menos").disabled = sel.cantidad <= 1;
    one(".js-mas").disabled = sel.cantidad >= MAX;
  }

  function pintarTamanos() {
    boxTamano.innerHTML = "";
    sel.opcion = null;
    var ops = opcionesDe(sel.producto);
    ops.forEach(function (o, i) {
      boxTamano.appendChild(radio("tamano", i, o.titulo, o.detalle, false, function () { sel.opcion = o; }));
    });
    if (ops.length === 1) {
      boxTamano.querySelector("input").checked = true;
      sel.opcion = ops[0];
    }
  }

  function elegirProducto(i) {
    sel.producto = D.productos[i];
    avisoAgregar.textContent = "";
    pintarTamanos();
  }

  function agregar() {
    if (!sel.producto) { sacudir(boxPostre); return; }
    if (!sel.opcion) { sacudir(boxTamano); return; }
    var existe = pedido.filter(function (l) {
      return l.producto === sel.producto && l.opcion.titulo === sel.opcion.titulo;
    })[0];
    if (existe) existe.cantidad = Math.min(MAX, existe.cantidad + sel.cantidad);
    else pedido.push({ producto: sel.producto, opcion: sel.opcion, cantidad: sel.cantidad });
    avisoAgregar.textContent = "Listo: " + sel.cantidad + " × " + sel.producto.nombre + " (" + sel.opcion.titulo.toLowerCase() + ") en tu pedido.";
    // Reiniciar la selección para agregar otro postre
    sel.producto = null; sel.opcion = null; sel.cantidad = 1;
    all('.js-opciones-postre input').forEach(function (r) { r.checked = false; });
    boxTamano.innerHTML = '<p class="opciones__vacio">Primero elige un postre.</p>';
    pintarCantidad();
    cambio();
  }

  if (form) {
    D.productos.forEach(function (p, i) {
      boxPostre.appendChild(radio("postre", i, p.nombre,
        p.disponible ? "" : "Agotado temporalmente",
        !p.disponible,
        function () { elegirProducto(i); }));
    });
    one(".js-menos").addEventListener("click", function () { if (sel.cantidad > 1) { sel.cantidad--; pintarCantidad(); } });
    one(".js-mas").addEventListener("click", function () { if (sel.cantidad < MAX) { sel.cantidad++; pintarCantidad(); } });
    form.addEventListener("submit", function (e) { e.preventDefault(); agregar(); });
    one(".js-vaciar").addEventListener("click", function () {
      if (window.confirm("¿Quieres vaciar tu pedido?")) { pedido = []; avisoAgregar.textContent = ""; cambio(); }
    });
    enviar.addEventListener("click", function (e) {
      if (enviar.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        if (!pedido.length) {
          sacudir(!sel.producto ? boxPostre : boxTamano);
        } else {
          errorNombre.textContent = "Escribe tu nombre para enviar tu pedido.";
          campoNombre.setAttribute("aria-invalid", "true");
          campoNombre.focus();
        }
      }
    });
    try { campoNombre.value = localStorage.getItem(LS_NOMBRE) || ""; } catch (e) {}
    campoNombre.addEventListener("input", function () {
      if (nombre().length >= 2) { errorNombre.textContent = ""; campoNombre.removeAttribute("aria-invalid"); }
      try { localStorage.setItem(LS_NOMBRE, nombre()); } catch (e) {}
      actualizarEnviar();
    });
    // Enter en el nombre no debe "agregar al pedido": intenta enviar
    campoNombre.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); enviar.click(); }
    });
    cargar();
    pintarCantidad();
    pintarPedido();
  }

  /* ---------- Menú (tarjetas) ---------- */
  var cont = one(".js-productos");
  if (cont) {
    D.productos.forEach(function (p, i) {
      var card = el("article", "producto" + (p.disponible ? "" : " producto--agotado"));

      var foto = el("div", "producto__foto");
      if (p.imagen) {
        var img = el("img");
        img.src = p.imagen; img.alt = p.nombre; img.loading = "lazy";
        foto.appendChild(img);
      } else {
        foto.classList.add("producto__foto--vacia");
        foto.appendChild(el("span", "producto__inicial", p.nombre.charAt(0)));
      }
      if (!p.disponible) foto.appendChild(el("span", "producto__sello", "Agotado temporalmente"));
      card.appendChild(foto);

      var cuerpo = el("div", "producto__cuerpo");
      cuerpo.appendChild(el("h3", "producto__nombre", p.nombre));
      if (p.descripcion) cuerpo.appendChild(el("p", "producto__desc", p.descripcion));

      if (p.usaTablaTamanos) {
        var ul = el("ul", "producto__tamanos");
        D.tamanos.forEach(function (t) {
          var li = el("li");
          li.appendChild(el("span", "producto__tam", t.nombre + " · " + medida(t)));
          li.appendChild(el("span", "producto__pers", t.personas));
          ul.appendChild(li);
        });
        cuerpo.appendChild(ul);
      } else {
        cuerpo.appendChild(el("p", "producto__nota", p.notaTamanos || "Preguntar por tamaños y presentaciones disponibles"));
      }

      if (!p.disponible) {
        cuerpo.appendChild(el("span", "boton boton--apagado boton--chico", "Agotado temporalmente"));
      } else if (cerrado) {
        cuerpo.appendChild(el("span", "boton boton--apagado boton--chico", "Pedidos en pausa"));
      } else {
        var btn = el("a", "boton boton--rojo boton--chico", "Cotizar");
        btn.href = "#cotizar";
        btn.addEventListener("click", function () {
          var r = boxPostre.querySelectorAll("input")[i];
          if (r) { r.checked = true; elegirProducto(i); }
        });
        cuerpo.appendChild(btn);
      }

      card.appendChild(cuerpo);
      cont.appendChild(card);
    });
  }

  /* ---------- Botón "volver arriba": visible al salir de la portada ---------- */
  var subir = one(".js-subir"), portada = one("#inicio");
  if (subir && portada) {
    var mostrar = function (si) {
      subir.classList.toggle("subir--visible", si);
      subir.tabIndex = si ? 0 : -1;
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entradas) {
        mostrar(!entradas[0].isIntersecting);
      }).observe(portada);
    } else {
      window.addEventListener("scroll", function () {
        mostrar(portada.getBoundingClientRect().bottom < 0);
      }, { passive: true });
    }
    subir.addEventListener("click", function () {
      var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reducir ? "auto" : "smooth" });
    });
  }

  /* ---------- Guía visual de tamaños (círculos a escala) ---------- */
  var guia = one(".js-tamanos");
  if (guia) {
    var max = Math.max.apply(null, D.tamanos.map(ladoMayor));
    D.tamanos.forEach(function (t) {
      var item = el("div", "tamano");
      var zona = el("div", "tamano__zona");
      var c = el("div", "tamano__forma " + (t.diametroCm ? "tamano__forma--redonda" : "tamano__forma--traste"));
      if (t.diametroCm) {
        c.style.width = c.style.height = (t.diametroCm / max * 100) + "%";
      } else {
        c.style.width = (t.largoCm / max * 100) + "%";
        c.style.height = (t.anchoCm / max * 100) + "%";
      }
      zona.appendChild(c);
      item.appendChild(zona);
      item.appendChild(el("h3", "tamano__nombre", t.nombre));
      item.appendChild(el("p", "tamano__cm", medida(t)));
      item.appendChild(el("p", "tamano__personas", t.personas));
      guia.appendChild(item);
    });
  }
})();
