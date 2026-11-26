// EJERCICIO 1: CAMBIAR TEXTO Y COLOR
function cambiarTexto() {

    const titulo = document.getElementById("tituloBanner");
    const parrafo = document.getElementById("textoBanner");
    const banner = document.getElementById("banner");

    titulo.textContent = "¡Ven, visítanos ahora!";
    titulo.style.color = "white";
    titulo.style.fontFamily = "Georgia";
    titulo.style.fontSize = "35px";

    parrafo.textContent = "¡Te esperamos en CATALINA SHOES!";
    parrafo.style.color = "white";

    banner.style.backgroundColor = "#8b4b35";
}


// CARGAR LOS EJERCICIOS
window.onload = function () {

    // EJERCICIO 1: EVENTO DEL BOTÓN
    let boton = document.getElementById("btnVisitar");
    boton.addEventListener("click", cambiarTexto);


    // EJERCICIO 2: MOVIMIENTO LINEAL
    let pos = 0;
    let box = document.getElementById("box");
    let t = setInterval(move, 10);

    function move() {
        if (pos >= 150) {
            clearInterval(t);
        } else {
            pos += 1;
            box.style.left = pos + "px";
        }
    }


    // EJERCICIO 3: MOVIMIENTO INFINITO
    let contenedor = document.getElementById("contenedor");
    let img = document.getElementById("imagenMovimiento");

    let posInfinita = 0;
    let speed = 3;

    function animate() {

        posInfinita += speed;

        if (posInfinita >= contenedor.clientWidth - img.offsetWidth || posInfinita <= 0) {
            speed *= -1;
        }

        img.style.left = posInfinita + "px";

        requestAnimationFrame(animate);
    }

    animate();

};