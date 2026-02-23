// Juego 2: Piedra, Papel o Tijera
let opciones = ["piedra", "papel", "tijera"];
let eleccionUsuario = prompt("Escribe tu jugada: piedra, papel o tijera").toLowerCase().trim();

// La computadora elige al azar
let eleccionPC = opciones[Math.floor(Math.random() * 3)];

// Verificamos si el usuario escribió una opción válida
if (!opciones.includes(eleccionUsuario)) {
    alert("Opción no válida. Debes escribir piedra, papel o tijera.");
} else {
    alert("La computadora eligió: " + eleccionPC);
    
    // Lógica para decidir el ganador
    if (eleccionUsuario === eleccionPC) {
        alert("¡Es un empate!");
    } else if (
        (eleccionUsuario === "piedra" && eleccionPC === "tijera") ||
        (eleccionUsuario === "papel" && eleccionPC === "piedra") ||
        (eleccionUsuario === "tijera" && eleccionPC === "papel")
    ) {
        alert("¡Felicidades, ganaste!");
    } else {
        alert("¡Perdiste! La computadora gana esta ronda.");
    }
}