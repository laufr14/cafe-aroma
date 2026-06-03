/* =======================================
FORMULARIO RESERVAS
======================================= */

const formReserva =
    document.getElementById("formReserva");

if (formReserva) {
    formReserva.addEventListener(
        "submit",
        validarReserva
    );
}

/* =======================================
VALIDAR RESERVA
======================================= */

function validarReserva(event) {
    event.preventDefault();

    const nombre =
        document.getElementById("nombre").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const telefono =
        document.getElementById("telefono").value.trim();

    const fecha =
        document.getElementById("fecha").value;

    const hora =
        document.getElementById("hora").value;

    const personas =
        document.getElementById("personas").value;

    if (nombre === "") {
        mostrarMensaje(
            "Por favor introduce tu nombre.",
            "error"
        );

        return;
    }

    if (!validarEmail(email)) {
        mostrarMensaje(
            "Introduce un correo válido.",
            "error"
        );

        return;
    }

    if (telefono.length < 9) {
        mostrarMensaje(
            "Introduce un teléfono válido.",
            "error"
        );

        return;
    }

    if (fecha === "") {
        mostrarMensaje(
            "Selecciona una fecha.",
            "error"
        );

        return;
    }

    if (hora === "") {
        mostrarMensaje(
            "Selecciona una hora.",
            "error"
        );

        return;
    }

    mostrarMensaje(
        `Reserva realizada correctamente para ${personas} persona(s).`,
        "success"
    );

    formReserva.reset();
}

/* =======================================
VALIDAR EMAIL
======================================= */

function validarEmail(email) {
    const expresion =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expresion.test(email);
}

/* =======================================
MENSAJES
======================================= */

function mostrarMensaje(texto, tipo) {
    let mensajeExistente =
        document.querySelector(".mensaje-form");

    if (mensajeExistente) {
        mensajeExistente.remove();
    }

    const mensaje =
        document.createElement("div");

    mensaje.classList.add(
        "mensaje-form"
    );

    mensaje.textContent = texto;

    if (tipo === "success") {
        mensaje.classList.add(
            "mensaje-exito"
        );
    } else {
        mensaje.classList.add(
            "mensaje-error"
        );
    }

    formReserva.prepend(mensaje);

    setTimeout(() => {
        mensaje.remove();
    }, 4000);
}