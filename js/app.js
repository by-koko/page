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

  /* ---------- Estado de pausa de pedidos ---------- */
  var estadoPausa = null; // null | "antes" | "durante"
  if (D.pausa) {
    var ahora = Date.now();
    var ini = Date.parse(D.pausa.inicio), fin = Date.parse(D.pausa.fin);
    if (ahora < ini) estadoPausa = "antes";
    else if (ahora < fin) estadoPausa = "durante";
  }
  var enPausa = estadoPausa === "durante";
  if (estadoPausa) {
    var txt = estadoPausa === "antes" ? D.pausa.avisoAntes : D.pausa.avisoDurante;
    var banda = one(".js-pausa");
    banda.textContent = txt;
    banda.hidden = false;
    if (enPausa) banda.classList.add("pausa--activa");
  }

  /* ---------- Textos generales ---------- */
  var msgGeneral = enPausa ? "Hola, tengo una pregunta..." : D.whatsapp.mensaje;
  all(".js-wa").forEach(function (a) { a.href = waLink(msgGeneral); });
  all(".js-numero").forEach(function (s) { s.textContent = D.whatsapp.numeroVisible; });
  all(".js-anticipacion").forEach(function (p) { p.textContent = D.anticipacion; });
  all(".js-anticipo").forEach(function (p) { p.textContent = D.anticipo; });
  all(".js-anio").forEach(function (s) { s.textContent = new Date().getFullYear(); });

  all(".js-horarios").forEach(function (ul) {
    D.horarios.forEach(function (h) {
      var li = el("li");
      li.appendChild(el("strong", null, h.dias + ": "));
      li.appendChild(document.createTextNode(h.horas));
      ul.appendChild(li);
    });
  });

  /* ---------- Opciones de tamaño por producto ---------- */
  function opcionesDe(p) {
    if (p.usaTablaTamanos) {
      return D.tamanos.map(function (t) {
        return {
          titulo: t.nombre,
          detalle: t.diametroCm + " cm · " + t.personas,
          mensaje: "tamaño " + t.nombre + " (" + t.diametroCm + " cm, " + t.personas + ")",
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
    var listo = !!(p && o) && !enPausa;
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
      boxTamano.appendChild(radio("tamano", i, o.titulo, o.detalle, enPausa, function () {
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
        !p.disponible || enPausa,
        function () { elegirProducto(i); }));
    });
    if (enPausa) {
      var aviso = one(".js-pausa-cotizar");
      aviso.textContent = D.pausa.avisoDurante;
      aviso.hidden = false;
      form.classList.add("cotizar__tarjeta--pausa");
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    enviar.addEventListener("click", function (e) {
      if (enviar.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        if (!enPausa) {
          var falta = !sel.producto ? boxPostre : boxTamano;
          falta.classList.remove("opciones--falta");
          void falta.offsetWidth;
          falta.classList.add("opciones--falta");
        }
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
          li.appendChild(el("span", "producto__tam", t.nombre + " · " + t.diametroCm + " cm"));
          li.appendChild(el("span", "producto__pers", t.personas));
          ul.appendChild(li);
        });
        cuerpo.appendChild(ul);
      } else {
        cuerpo.appendChild(el("p", "producto__nota", p.notaTamanos || "Preguntar por tamaños y presentaciones disponibles"));
      }

      if (!p.disponible) {
        cuerpo.appendChild(el("span", "boton boton--apagado boton--chico", "Agotado temporalmente"));
      } else if (enPausa) {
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
    var max = Math.max.apply(null, D.tamanos.map(function (t) { return t.diametroCm; }));
    D.tamanos.forEach(function (t) {
      var item = el("div", "tamano");
      var zona = el("div", "tamano__zona");
      var c = el("div", "tamano__circulo");
      c.style.width = c.style.height = (t.diametroCm / max * 100) + "%";
      c.appendChild(el("span", "tamano__cm", t.diametroCm + " cm"));
      zona.appendChild(c);
      item.appendChild(zona);
      item.appendChild(el("h3", "tamano__nombre", t.nombre));
      item.appendChild(el("p", "tamano__personas", t.personas));
      guia.appendChild(item);
    });
  }
})();
