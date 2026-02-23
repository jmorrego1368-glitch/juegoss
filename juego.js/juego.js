// Juego 1: Adivina el Número
let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intento = prompt("¡Bienvenido! Adivina el número secreto (entre el 1 y el 10):");

// Convertimos el texto ingresado a un número entero
intento = parseInt(intento);

// Aquí usamos el IF para evaluar la condición
if (intento === numeroSecreto) {
    alert("¡Felicidades! Adivinaste el número secreto.");
} else {
    alert("Lo siento, fallaste. El número secreto era " + numeroSecreto + ".");
}