"use strict";

(function ($) {
  /*------------------
        Pre-cargador (preloader)
        - Oculta el loader y el overlay cuando la página termina de cargar.
    --------------------*/
  $(window).on("load", function () {
    $(".loader").fadeOut();
    $("#preloder").delay(200).fadeOut("slow");

    /*------------------
      Filtro del portafolio
      - Añade la clase "active" al filtro seleccionado y configura MixItUp si existe la galería.
    --------------------*/
    $(".portfolio__filter li").on("click", function () {
      $(".portfolio__filter li").removeClass("active");
      $(this).addClass("active");
    });
    if ($(".portfolio__gallery").length > 0) {
      var containerEl = document.querySelector(".portfolio__gallery");
      var mixer = mixitup(containerEl);
    }
  });

  /*------------------
        Configuración de fondo (set-bg)
        - Lee el atributo data-setbg y aplica la imagen como background CSS.
    --------------------*/
  $(".set-bg").each(function () {
    var bg = $(this).data("setbg");
    $(this).css("background-image", "url(" + bg + ")");
  });

  // Masonry (grid de trabajo)
  // - Inicializa Masonry para organizar los elementos de la galería de trabajos.
  $(".work__gallery").masonry({
    itemSelector: ".work__item",
    columnWidth: ".grid-sizer",
    gutter: 10,
  });

  /*------------------
        Navegación (mobile)
        - Inicializa SlickNav para crear el menú responsive en dispositivos móviles.
    --------------------*/
  $(".mobile-menu").slicknav({
    prependTo: "#mobile-menu-wrap",
    allowParentLinks: true,
  });

  /*------------------
        Slider principal (Hero)
        - Inicializa el slider principal (Owl Carousel) que muestra elementos de presentación.
    --------------------*/
  $(".hero__slider").owlCarousel({
    loop: true,
    dots: true,
    mouseDrag: false,
    animateOut: "fadeOut",
    animateIn: "fadeIn",
    items: 1,
    margin: 0,
    smartSpeed: 1200,
    autoHeight: false,
    autoplay: true,
  });

  var dot = $(".hero__slider .owl-dot");
  dot.each(function () {
    var index = $(this).index() + 1;
    if (index < 10) {
      $(this).html("0").append(index);
    } else {
      $(this).html(index);
    }
  });

  /*------------------
        Slider de testimonios
        - Carrusel de testimonios con configuración responsive.
    --------------------*/
  $(".testimonial__slider").owlCarousel({
    loop: true,
    margin: 0,
    items: 3,
    dots: true,
    dotsEach: 2,
    smartSpeed: 1200,
    autoHeight: false,
    autoplay: true,
    responsive: {
      992: {
        items: 3,
      },
      768: {
        items: 2,
      },
      320: {
        items: 1,
      },
    },
  });

  /*------------------
        Slider de entradas recientes
        - Carrusel para la sección "latest" con configuración responsive.
    --------------------*/
  $(".latest__slider").owlCarousel({
    loop: true,
    margin: 0,
    items: 3,
    dots: true,
    dotsEach: 2,
    smartSpeed: 1200,
    autoHeight: false,
    autoplay: true,
    responsive: {
      992: {
        items: 3,
      },
      768: {
        items: 2,
      },
      320: {
        items: 1,
      },
    },
  });


  /*------------------
        Popup para vídeos
        - Usa Magnific Popup para abrir videos embebidos en iframe (YouTube/Vimeo u otros).
    --------------------*/
  $(".video-popup").magnificPopup({
    type: "iframe",
  });

  /*------------------
        Popup de imágenes (portafolio)
        - Inicializa Magnific Popup para enlaces con class="preview-link" dentro de la galería
        - delegate: selector de elementos hijo que abrirán el modal al hacer clic
        - habilita la navegación en galería si hay varias imágenes
    --------------------*/
  if ($(".portfolio__gallery").length > 0) {
    $(".portfolio__gallery").magnificPopup({
      delegate: "a.preview-link", // selector de elementos hijos que abren el popup
      type: "image",
      gallery: {
        enabled: true,
      },
    });
  }

  // Inicializar también en la galería de trabajos (página principal)
  // - Permite que cualquier <a class="preview-link"> dentro de .work__gallery abra la imagen en el modal
  if ($(".work__gallery").length > 0) {
    $(".work__gallery").magnificPopup({
      delegate: "a.preview-link",
      type: "image",
      gallery: { enabled: true },
    });
  }

  /*------------------
        Contador animado
        - Anima los números con un efecto de conteo hasta el valor final.
    --------------------*/
  $(".counter_num").each(function () {
    $(this)
      .prop("Counter", 0)
      .animate(
        {
          Counter: $(this).text(),
        },
        {
          duration: 4000,
          easing: "swing",
          step: function (now) {
            $(this).text(Math.ceil(now));
          },
        }
      );
  });
})(jQuery);
