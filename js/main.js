/* =======================================
MENU MOVIL
======================================= */

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

}

/* =======================================
CERRAR MENU AL HACER CLICK
======================================= */

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });

});

/* =======================================
HEADER SCROLL
======================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 100) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

/* =======================================
SCROLL SUAVE
======================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const destino =
            document.querySelector(this.getAttribute("href"));

        if (destino) {
            destino.scrollIntoView({
                behavior: "smooth"
            });
        }
    });

});

/* =======================================
ANIMACIONES AL APARECER
======================================= */

const elementos =
    document.querySelectorAll(
        ".feature-card, .product-card, .testimonial-card"
    );

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });

    },

    {
        threshold: 0.15
    }

);

elementos.forEach(elemento => {

    observer.observe(elemento);

});

/* =======================================
BOTON VOLVER ARRIBA
======================================= */

const scrollTopBtn =
    document.createElement("button");

scrollTopBtn.innerHTML = "↑";

scrollTopBtn.classList.add("scroll-top");

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        scrollTopBtn.classList.add("visible");
    } else {
        scrollTopBtn.classList.remove("visible");
    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});