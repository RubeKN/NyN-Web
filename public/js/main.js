(function () {
  "use strict";

  var WHATSAPP = "542494371168";
  var nav = document.getElementById("nav");
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelectorAll(".nav-links a");
  var wa = document.querySelector(".wa-float");
  var contacto = document.getElementById("contacto");
  var toTop = document.querySelector(".to-top-btn");

  /* Año del footer */
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  /* Nav: fondo al scrollear */
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    if (wa && contacto) {
      var r = contacto.getBoundingClientRect();
      var hero = document.getElementById("inicio");
      var enInicio = hero && window.scrollY < hero.offsetHeight * 0.6;
      var enContacto = r.top < window.innerHeight * 0.6 && r.bottom > 0;
      wa.classList.toggle("is-hidden", enInicio || enContacto);
    }
    if (toTop) {
      toTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
      toTop.classList.toggle("solo", !!wa && wa.classList.contains("is-hidden"));
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menú mobile */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });
  links.forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* Animaciones al entrar en pantalla */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });

    /* Link activo en el nav según la sección visible */
    var navMap = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      if (id) navMap[id] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = navMap[entry.target.id];
        if (link && entry.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Hero: escala la escena (580x520) al ancho disponible */
  var visual = document.querySelector(".hero-visual");
  function escalarEscena() {
    if (!visual) return;
    visual.style.setProperty("--s", Math.min(1, visual.clientWidth / 580).toFixed(3));
  }
  window.addEventListener("resize", escalarEscena);
  escalarEscena();

  /* Hero: el panel cambia el precio y se actualiza en la tienda y el celular */
  var precios = ["$ 32.000", "$ 34.500", "$ 29.900"];
  var input = document.querySelector(".pn-input");
  var toast = document.querySelector(".pn-toast");
  var enTienda = document.querySelectorAll(".store [data-precio], .phone [data-precio]");
  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (input && !reducido) {
    var i = 0;
    setInterval(function () {
      i = (i + 1) % precios.length;
      var nuevo = precios[i];
      var txt = "$ ";
      input.textContent = txt;
      var digitos = nuevo.slice(2).split("");
      var t = setInterval(function () {
        txt += digitos.shift();
        input.textContent = txt;
        if (!digitos.length) {
          clearInterval(t);
          setTimeout(function () {
            toast.classList.add("is-on");
            enTienda.forEach(function (el) {
              el.textContent = nuevo;
              el.classList.add("flash");
            });
            setTimeout(function () {
              toast.classList.remove("is-on");
              enTienda.forEach(function (el) { el.classList.remove("flash"); });
            }, 1600);
          }, 350);
        }
      }, 120);
    }, 4200);
  }

  /* Formulario → WhatsApp con el mensaje armado */
  var form = document.getElementById("form-contacto");
  if (form) {
    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field && e.target.checkValidity()) field.classList.remove("has-error");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var valid = input.value.trim() !== "" && input.checkValidity();
        input.closest(".field").classList.toggle("has-error", !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;

      var data = new FormData(form);
      var texto =
        "Hola INNA! Soy " + data.get("nombre").trim() + " (" + data.get("email").trim() + ").\n" +
        "Necesito: " + data.get("servicio") + ".\n\n" +
        data.get("mensaje").trim();

      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
      form.reset();
    });
  }
})();
