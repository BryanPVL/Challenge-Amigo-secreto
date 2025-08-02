let listaNombres = [];

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
 }

function limpiarCaja() {
    document.getElementById('amigo').value = ''; 
}

function agregarAmigo() {
     nombre = document.getElementById('amigo').value;
     if (nombre != '' && isNaN(nombre)) {
        listaNombres.push(nombre);
        limpiarCaja();
        asignarTextoElemento('h3',listaNombres.join('<br>'));
        //alert(`${listaNombres}`);
     } else {
        alert(`Introduce un nombre`);
        //alert(`${nombre}`);
     }
}

function sortearAmigo() {
    let numeroGenerado = Math.floor(Math.random()*listaNombres.length);
    let amigoSorteado = listaNombres[numeroGenerado];
    alert(`tu amigo sorteado es: ${amigoSorteado}`);
}
 