function getComputerChoice() {
    let numeroAleatorio = Math.floor(Math.random() * 3) + 1;

    if (numeroAleatorio === 1) {
        return "piedra";

    } else if (numeroAleatorio === 2) {
        return "papel";
    } else {
        return "tijera"
    }
}

let puntosHumano = 0;
let puntosComputadora = 0;




let botones = document.querySelectorAll(".boton-jugada");

botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
        let jugadaHumana = boton.getAttribute("data-jugada");
        console.log("Elegiste: " + jugadaHumana);
    });
});

function playRound(jugadaHumana, jugadaComputadora) {
    if (jugadaHumana === jugadaComputadora) {
        return "¡Es un empate! Ambos eligieron " + jugadaHumana;
    }
}

function playRound(jugadaHumana, jugadaComputadora) {
    if (jugadaHumana === jugadaComputadora) {
        return "¡Es un empate! Ambos eligieron " + jugadaHumana;
    } else if (
        (jugadaHumana === "piedra" && jugadaComputadora === "tijera") ||
        (jugadaHumana === "papel" && jugadaComputadora === "piedra") ||
        (jugadaHumana === "tijera" && jugadaComputadora === "papel")
    ) {
        return "¡Ganaste! " + jugadaHumana + " vence a " + jugadaComputadora;
    } else {
        return "¡Perdiste! " + jugadaComputadora + " vence a " + jugadaHumana;
    }
}

let resultadoTexto = document.getElementById("resultado");

botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
        let marcadorTexto = document.getElementById("marcador");
        let jugadaHumana = boton.getAttribute("data-jugada");
        let jugadaComputadora = getComputerChoice();
        let resultado = playRound(jugadaHumana, jugadaComputadora);

        resultadoTexto.textContent = resultado;

        // Sumamos los puntos según el texto del resultado
        if (resultado.includes("¡Ganaste!")) {
            puntosHumano++;
        } else if (resultado.includes("¡Perdiste!")) {
            puntosComputadora++;
        }

        marcadorTexto.textContent = "Tú: " + puntosHumano + " | Máquina: " + puntosComputadora;


        // Mostramos el marcador en consola
        console.log("Marcador -> Tú: " + puntosHumano + " | Máquina: " + puntosComputadora);

        if (puntosHumano >= 5) {
            resultadoTexto.textContent = "¡GANASTE EL JUEGO! 🏆";
            puntosHumano = 0;
            puntosComputadora = 0;
                marcadorTexto.textContent = "Tú: 0 | Máquina: 0";
        } else if (puntosComputadora >= 5) {
            resultadoTexto.textContent = "La máquina ganó el juego. 💻";
            puntosHumano = 0;
            puntosComputadora = 0;
                marcadorTexto.textContent = "Tú: 0 | Máquina: 0";
        }
    });

});