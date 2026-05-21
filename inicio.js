function irJuego(){

window.location.href = "juego.html";

}

function scrollInfo(){

document.querySelector("#problema")
.scrollIntoView({
behavior:"smooth"
});

}

function toggleMenu(){

const menu =
document.getElementById("menu");

menu.classList.toggle("active");

}

/* CONTADORES */

const counters =
document.querySelectorAll(".contador");

counters.forEach(counter => {

counter.innerText = "0";

const updateCounter = () => {

const target =
+counter.getAttribute("data-target");

const c =
+counter.innerText;

const increment =
target / 100;

if(c < target){

counter.innerText =
`${Math.ceil(c + increment)}`;

setTimeout(updateCounter, 30);

}else{

counter.innerText = target;

}

};

updateCounter();

});