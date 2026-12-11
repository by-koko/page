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
  };
  var avisos = (D.avisos || []).slice();
  if (D.pausaEntregas && Date.now() < Date.parse(D.pausaEntregas.fin)) avisos.push(D.pausaEntregas);

  var claves = one(".js-claves");
  if (claves) {
    avisos.forEach(function (a) {
      var li = el("li", "clave");
      var ic = el("span", "clave__icono");
      ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONOS[a.icono] || ICONOS.reloj) + "</svg>";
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
          detalle: medida(t) + " · " + t.personas,
          mensaje: "tamaño " + t.nombre + " (" + medida(t) + ", " + t.personas + ")",
        };
      });
    }
    return (p.presentaciones || []).map(function (pr) {
      return {
        titulo: pr.nombre,
        detalle: pr.detalle || "",
        mensaje: "en " + pr.nombre.charAt(0).toLowerCase() + pr.nombre.slice(1),
      };
    });
  }

  /* ---------- Cotizador ---------- */
  var form = one(".js-cotizador");
  var boxPostre = one(".js-opciones-postre");
  var boxTamano = one(".js-opciones-tamano");
  var vista = one(".js-mensaje");
  var enviar = one(".js-enviar");
  var sel = { producto: null, opcion: null };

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

  function actualizarMensaje() {
    var p = sel.producto, o = sel.opcion;
    var listo = !!(p && o);
    var msg = "Hola, me gustaría cotizar";
    if (p) msg += " " + (p.articulo ? p.articulo + " " : "") + p.nombre;
    if (o) msg += " " + o.mensaje;
    msg += (p && o) ? "." : "…";
    vista.textContent = msg;
    enviar.href = listo ? waLink(msg) : "#";
    enviar.setAttribute("aria-disabled", listo ? "false" : "true");
    enviar.classList.toggle("boton--apagado", !listo);
    enviar.classList.toggle("boton--rojo", listo);
  }

  function pintarTamanos() {
    boxTamano.innerHTML = "";
    sel.opcion = null;
    var ops = opcionesDe(sel.producto);
    ops.forEach(function (o, i) {
      boxTamano.appendChild(radio("tamano", i, o.titulo, o.detalle, false, function () {
        sel.opcion = o; actualizarMensaje();
      }));
    });
    if (ops.length === 1) {
      boxTamano.querySelector("input").checked = true;
      sel.opcion = ops[0];
    }
    actualizarMensaje();
  }

  function elegirProducto(i) {
    sel.producto = D.productos[i];
    pintarTamanos();
  }

  if (form) {
    D.productos.forEach(function (p, i) {
      boxPostre.appendChild(radio("postre", i, p.nombre,
        p.disponible ? "" : "Agotado temporalmente",
        !p.disponible,
        function () { elegirProducto(i); }));
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    enviar.addEventListener("click", function (e) {
      if (enviar.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        var falta = !sel.producto ? boxPostre : boxTamano;
        falta.classList.remove("opciones--falta");
        void falta.offsetWidth;
        falta.classList.add("opciones--falta");
      }
    });
    actualizarMensaje();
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
      item.appendChild(el("p", "tamano__cm", medida(t) + (t.diametroCm ? "" : " (traste)")));
      item.appendChild(el("p", "tamano__personas", t.personas));
      guia.appendChild(item);
    });
  }
})();
