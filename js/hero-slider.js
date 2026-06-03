/* =======================================
   HERO SLIDER
======================================= */

const slides =
    document.querySelectorAll(".hero-slide");

const dots =
    document.querySelectorAll(".dot");

let currentSlide = 0;

/* =======================================
   CAMBIAR SLIDE
======================================= */

function changeSlide() {

    slides[currentSlide]
        .classList.remove("active");

    if (dots.length) {

        dots[currentSlide]
            .classList.remove("active");

    }

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    slides[currentSlide]
        .classList.add("active");

    if (dots.length) {

        dots[currentSlide]
            .classList.add("active");

    }

}

/* =======================================
   AUTO PLAY
======================================= */

if (slides.length > 1) {

    setInterval(changeSlide, 6000);

}