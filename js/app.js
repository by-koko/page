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

  function waLink(mensaje) {
    return "https://wa.me/" + D.whatsapp.numero + "?text=" + encodeURIComponent(mensaje || D.whatsapp.mensaje);
  }

  // Enlaces de WhatsApp generales
  all(".js-wa").forEach(function (a) { a.href = waLink(); });
  all(".js-numero").forEach(function (s) { s.textContent = D.whatsapp.numeroVisible; });
  all(".js-anticipacion").forEach(function (p) { p.textContent = D.anticipacion; });
  all(".js-anio").forEach(function (s) { s.textContent = new Date().getFullYear(); });

  // Horarios
  all(".js-horarios").forEach(function (ul) {
    D.horarios.forEach(function (h) {
      var li = el("li");
      li.appendChild(el("strong", null, h.dias + ": "));
      li.appendChild(document.createTextNode(h.horas));
      ul.appendChild(li);
    });
  });

  // Productos
  var cont = document.querySelector(".js-productos");
  if (cont) {
    D.productos.forEach(function (p) {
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

      if (p.disponible) {
        var btn = el("a", "boton boton--rojo boton--chico", "Cotizar");
        btn.href = waLink("Hola by koko, me gustaría cotizar un pedido de " + p.nombre + "...");
        btn.target = "_blank"; btn.rel = "noopener";
        cuerpo.appendChild(btn);
      } else {
        var off = el("span", "boton boton--apagado boton--chico", "Agotado temporalmente");
        off.setAttribute("aria-disabled", "true");
        cuerpo.appendChild(off);
      }

      card.appendChild(cuerpo);
      cont.appendChild(card);
    });
  }

  // Guía visual de tamaños (círculos a escala)
  var guia = document.querySelector(".js-tamanos");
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
