
$(document).ready(function () {
  // ----- Toggle menú móvil -----
  $("#menu").on("click", function () {
    $("#nav").toggleClass("show");
  });

  // Cerrar menú al hacer click en un enlace (en móvil)
  $('#nav a[href^="#"]').on("click", function () {
    $("#nav").removeClass("show");
  });

  // ----- Scroll suave a secciones -----
  $('a[href^="#"]').on("click", function (event) {
    const target = $(this.hash);
    if (target.length) {
      event.preventDefault();
      $("html, body").animate(
        {
          scrollTop: target.offset().top - 70, // ajusta si quieres
        },
        800
      );
    }
  });


  $(".hero").hide().fadeIn(1000);
});
