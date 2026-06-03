/* =======================================
DATOS DEL MENU
======================================= */



const menuData = {
    cafes: [
        {
            nombre: "Espresso Aroma",
            descripcion: "Café intenso con notas de cacao, avellana y caramelo.",
            precio: "2,20 €"
        },
        {
            nombre: "Cappuccino Clásico",
            descripcion: "Espresso equilibrado con leche vaporizada y espuma cremosa.",
            precio: "3,50 €"
        },
        {
            nombre: "Vanilla Latte",
            descripcion: "Leche cremosa y un delicado aroma natural a vainilla.",
            precio: "4,20 €"
        },
        {
            nombre: "Flat White",
            descripcion: "Doble espresso con microespuma sedosa.",
            precio: "3,90 €"
        },
        {
            nombre: "Mocha Especial",
            descripcion: "Chocolate negro fundido con espresso artesanal.",
            precio: "4,50 €"
        },
        {
            nombre: "Cold Brew",
            descripcion: "Extracción lenta durante 18 horas para un sabor suave.",
            precio: "4,80 €"
        }
    ],

    te: [
        {
            nombre: "Té Verde Sencha",
            descripcion: "Refrescante, ligero y rico en antioxidantes.",
            precio: "2,90 €"
        },
        {
            nombre: "Té Negro Earl Grey",
            descripcion: "Aromatizado con bergamota natural.",
            precio: "3,20 €"
        },
        {
            nombre: "Chai Latte",
            descripcion: "Mezcla especiada con canela, cardamomo y clavo.",
            precio: "3,80 €"
        },
        {
            nombre: "Infusión Relax",
            descripcion: "Manzanilla, tila y melisa ecológicas.",
            precio: "2,70 €"
        },
        {
            nombre: "Rooibos Vainilla",
            descripcion: "Suave y naturalmente libre de cafeína.",
            precio: "3,10 €"
        },
        {
            nombre: "Té Frutos Rojos",
            descripcion: "Dulce, afrutado y muy aromático.",
            precio: "3,30 €"
        }
    ],

    bolleria: [
        {
            nombre: "Croissant Artesanal",
            descripcion: "Horneado cada mañana con mantequilla francesa.",
            precio: "2,50 €"
        },
        {
            nombre: "Roll de Canela",
            descripcion: "Masa suave con glaseado ligero.",
            precio: "3,80 €"
        },
        {
            nombre: "Cookie de Chocolate",
            descripcion: "Chocolate belga y masa artesanal.",
            precio: "2,90 €"
        },
        {
            nombre: "Pain au Chocolat",
            descripcion: "Hojaldre crujiente relleno de chocolate.",
            precio: "3,20 €"
        },
        {
            nombre: "Muffin de Arándanos",
            descripcion: "Esponjoso y elaborado diariamente.",
            precio: "3,10 €"
        },
        {
            nombre: "Tarta de Queso",
            descripcion: "Receta cremosa horneada lentamente.",
            precio: "4,50 €"
        }
    ],

    desayunos: [
        {
            nombre: "Desayuno Clásico",
            descripcion: "Café, zumo natural y croissant artesanal.",
            precio: "7,90 €"
        },
        {
            nombre: "Desayuno Saludable",
            descripcion: "Yogur, fruta fresca y granola casera.",
            precio: "8,50 €"
        },
        {
            nombre: "Tostadas Gourmet",
            descripcion: "Aguacate, tomate y aceite virgen extra.",
            precio: "6,90 €"
        },
        {
            nombre: "Brunch Aroma",
            descripcion: "Huevos, tostadas, café y zumo natural.",
            precio: "12,90 €"
        },
        {
            nombre: "Bagel de Salmón",
            descripcion: "Salmón ahumado y queso crema.",
            precio: "8,90 €"
        },
        {
            nombre: "Tortitas Caseras",
            descripcion: "Con frutas frescas y sirope de arce.",
            precio: "7,50 €"
        }
    ]
};

/* =======================================
DESCRIPCIONES CATEGORIAS
======================================= */

const categoryDescriptions = {
    cafes:
        "Granos de especialidad tostados en casa, extraídos con mimo en cada taza.",

    te:
        "Una selección de hebras y plantas para cada momento del día.",

    bolleria:
        "Horneada cada mañana con mantequilla francesa y masa artesanal.",

    desayunos:
        "Empieza el día con energía con nuestras propuestas dulces y saladas."
};

/* =======================================
ELEMENTOS DOM
======================================= */

const menuContainer =
    document.getElementById("menu-container");

const tabButtons =
    document.querySelectorAll(".tab-btn");

/* =======================================
RENDER MENU
======================================= */

function renderMenu(categoria) {
    if (!menuData[categoria]) {
        return;
    }

    menuContainer.style.opacity = "0";
    menuContainer.innerHTML = "";

    const descripcion =
        document.getElementById("menu-description");

    if (descripcion) {
        descripcion.textContent =
            categoryDescriptions[categoria];
    }

    menuData[categoria].forEach(producto => {
        const card =
            document.createElement("article");

        card.classList.add("menu-item");

        card.innerHTML = `
        <div class="menu-header-item">
            <h3>${producto.nombre}</h3>
            <span class="menu-price">
                ${producto.precio}
            </span>
        </div>

        <p>
            ${producto.descripcion}
        </p>
    `;

        menuContainer.appendChild(card);
    });

    setTimeout(() => {
        menuContainer.style.opacity = "1";
    }, 150);
}

/* =======================================
EVENTOS BOTONES
======================================= */

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        tabButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const categoria =
            button.dataset.category;

        renderMenu(categoria);
    });
});

/* =======================================
CARGA INICIAL
======================================= */

renderMenu("cafes");