// Quiz de 5 preguntas
let puntaje = 0;
const preguntas = [
    { pregunta: "¿Cuánto es 5 x 5?", respuesta: "25" },
    { pregunta: "¿Cuál es la capital de Colombia?", respuesta: "bogota" }, // Sin tilde para facilitar la validación
    { pregunta: "¿De qué color es el cielo despejado de día?", respuesta: "azul" },
    { pregunta: "¿Cuántos días tiene una semana?", respuesta: "7" },
    { pregunta: "¿Qué idioma estamos hablando?", respuesta: "español" }
];

alert("¡Comienza el Quiz de 5 preguntas!");

for (let i = 0; i < preguntas.length; i++) {
    let respuestaUsuario = prompt(preguntas[i].pregunta);
    
    // Validamos que el usuario haya escrito algo y lo pasamos a minúsculas
    if (respuestaUsuario && respuestaUsuario.toLowerCase().trim() === preguntas[i].respuesta) {
        puntaje++;
        alert("¡Correcto!");
    } else {
        alert("Incorrecto. La respuesta correcta era: " + preguntas[i].respuesta);
    }
}

// Resultado final
alert("Tu puntaje final es: " + puntaje + " de 5 posibles.");