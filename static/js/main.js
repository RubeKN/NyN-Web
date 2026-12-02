(function () {
  "use strict";

  var WHATSAPP = "542494371168";
  var nav = document.getElementById("nav");
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelectorAll(".nav-links a");
  var wa = document.querySelector(".wa-float");
  var contacto = document.getElementById("contacto");

  /* Año del footer */
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  /* Nav: fondo al scrollear */
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    if (wa && contacto) {
      var r = contacto.getBoundingClientRect();
      wa.classList.toggle("is-hidden", r.top < window.innerHeight * 0.6 && r.bottom > 0);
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
        "Hola sinter! Soy " + data.get("nombre").trim() + " (" + data.get("email").trim() + ").\n" +
        "Necesito: " + data.get("servicio") + ".\n\n" +
        data.get("mensaje").trim();

      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
      form.reset();
    });
  }
})();
