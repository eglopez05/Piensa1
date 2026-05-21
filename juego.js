const preguntas = [

{
pregunta:"¿Cuál es una causa principal del trabajo infantil?",
opciones:[
"Pobreza",
"Turismo",
"Videojuegos"
],
correcta:0
},

{
pregunta:"¿Qué derecho afecta el trabajo infantil?",
opciones:[
"Derecho a conducir",
"Derecho a la educación",
"Derecho a votar"
],
correcta:1
},

{
pregunta:"¿En qué sector ocurre frecuentemente?",
opciones:[
"Agricultura",
"Aeronáutica",
"Programación"
],
correcta:0
},

{
pregunta:"¿Qué puede ayudar a reducir el trabajo infantil?",
opciones:[
"Educación",
"Abandono escolar",
"Más trabajo"
],
correcta:0
},

{
pregunta:"¿Qué ciudad trata este proyecto?",
opciones:[
"Quito",
"Cuenca",
"Guayaquil"
],
correcta:1
},

{
pregunta:"¿Qué afecta emocionalmente el trabajo infantil?",
opciones:[
"Autoestima",
"Altura",
"Color de ojos"
],
correcta:0
},

{
pregunta:"¿Qué deben hacer las empresas responsables?",
opciones:[
"Explotar menores",
"Proteger derechos infantiles",
"Evitar educación"
],
correcta:1
},

{
pregunta:"¿Cuál es una consecuencia del trabajo infantil?",
opciones:[
"Mayor educación",
"Abandono escolar",
"Más tiempo libre"
],
correcta:1
},

{
pregunta:"¿Qué necesitan los niños para desarrollarse?",
opciones:[
"Trabajo pesado",
"Educación y recreación",
"Explotación"
],
correcta:1
},

{
pregunta:"¿Qué representa el trabajo infantil?",
opciones:[
"Vulneración de derechos",
"Juego recreativo",
"Actividad deportiva"
],
correcta:0
}

];

let indice = 0;
let correctas = 0;
let incorrectas = 0;
let respondida = false;

function cargarPregunta(){

respondida = false;

const pregunta =
document.getElementById("pregunta");

const opciones =
document.getElementById("opciones");

pregunta.innerText =
preguntas[indice].pregunta;

opciones.innerHTML = "";

preguntas[indice].opciones.forEach(
(opcion,i)=>{

const btn =
document.createElement("button");

btn.innerText = opcion;

btn.onclick = ()=> verificar(i, btn);

opciones.appendChild(btn);

});

actualizarBarra();

}

function verificar(i, botonSeleccionado){

if(respondida) return;

respondida = true;

const botones =
document.querySelectorAll("#opciones button");

const correcta =
preguntas[indice].correcta;

botones.forEach((btn,index)=>{

btn.disabled = true;

if(index === correcta){

btn.style.background = "green";

}

});

if(i === correcta){

correctas++;

document.getElementById("correctas")
.innerText = correctas;

}else{

botonSeleccionado.style.background = "red";

incorrectas++;

document.getElementById("incorrectas")
.innerText = incorrectas;

}

}

function siguientePregunta(){

if(!respondida){

alert("Debes seleccionar una respuesta");

return;

}

indice++;

if(indice < preguntas.length){

cargarPregunta();

}else{

mostrarResultadoFinal();

}

}

function actualizarBarra(){

const progreso =
((indice + 1) / preguntas.length) * 100;

document.getElementById("barra")
.style.width = progreso + "%";

}

function mostrarResultadoFinal(){

const quiz =
document.querySelector(".quiz-container");

quiz.innerHTML = `

<h2>Quiz Finalizado 🎉</h2>

<h3>Correctas: ${correctas}</h3>

<h3>Incorrectas: ${incorrectas}</h3>

<p>
Gracias por aprender sobre el trabajo infantil en Cuenca, Ecuador.
</p>

<button onclick="volverInicio()">
Volver al Inicio
</button>

`;

}

function volverInicio(){

window.location.href =
"../inicio/inicio.html";

}

cargarPregunta();