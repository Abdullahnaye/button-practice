$(document).ready(function() {
      var swiper = new Swiper(".creative-slider", {
        spaceBetween: 30,
        effect: "fade",
        speed: 100, 
        fadeEffect: {
          crossFade: true
        },
        autoplay: {
          delay:1000,
          disableOnInteraction: false, 
        },

      });
    });