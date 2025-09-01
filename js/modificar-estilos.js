// Manipulacion de estilos de un elemento unico
const caja3 = document.getElementById('estilo-unico');

caja3.style.backgroundColor = "blue";
caja3.style.fontSize = "30px";
caja3.style.textAlign = "center";
caja3.style.color = "white";

// cambiar estilos a elementos multiples teniendo en cuenta el contenedor padre 
const cajasEstilos = document.querySelectorAll('#estilos .caja');

cajasEstilos.forEach((cajas, index) =>{
    cajas.style.border = "10px solid black";
})

// Manipulacion de clases
caja3.classList.add('Activo');