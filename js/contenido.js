const caja_unica = document.getElementById('caja-unica');
const tituloDos = document.querySelector('#titulo2');

// Cambiar contenidos a elementos Unicos
caja_unica.innerText ="Este es un nuevo texto";
caja_unica.innerHTML = "Cambio el texto numero 2";
caja_unica.textContent = "Cambio el texto #3";

// cambia el titulo
tituloDos.textContent = "Manipulacion de Estlos css y clases";

// Cambiar contenido a elementos Multiples
const cajas = document.querySelectorAll('.caja-contenidos');

cajas.forEach((caja, index) => {
    caja.textContent = 'Caja multiple numero' + index;
    caja.style.color = "gray";
    caja.style.fontSize = "20px";
    caja.style.textAlign = "right";
});
