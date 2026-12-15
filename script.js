function getComputerChoice() {
    let numeroAleatorio = Math.floor(Math.random() *3) + 1;

    if (numeroAleatorio === 1) {
        return "piedra";
    
    } else if (numeroAleatorio === 2) {
        return "papel";
    } else {
        return "tijera"
    }
}

let botones = document.querySelectorAll(".boton-jugada");

botones.forEach(function(boton) {
    boton.addEventListener("click", function() {
        let jugadaHumana = boton.getAttribute("data-jugada");
        console.log("Elegiste: " + jugadaHumana);
    });
});