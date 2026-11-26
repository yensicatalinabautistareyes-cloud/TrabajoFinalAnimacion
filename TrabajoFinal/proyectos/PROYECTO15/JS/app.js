// SESIÓN 15: Ocultar el preloader al terminar la carga
(() => {
    const loader = document.getElementById('loader');
    const inicio = performance.now();
    function finalizarCarga() {
        const espera = Math.max(0, 2000 - (performance.now() - inicio));
        setTimeout(() => {
            loader.classList.add('oculto');
            setTimeout(() => { loader.hidden = true; }, 500);
        }, espera);
    }
    if (document.readyState === 'complete') finalizarCarga();
    else window.addEventListener('load', finalizarCarga, { once: true });
})();

const fotos = [
            "./media/Imagenes/banner.png",
            "./media/Imagenes/banner2.png",
            "./media/Imagenes/banner3.png"
        ];

        let i = 0;
        let tiempo;

        function mover(paso) {
            i = (i + paso + fotos.length) % fotos.length;
            document.getElementById("banner").src = fotos[i];
        }

        function iniciar() {
            detener();
            tiempo = setInterval(() => mover(1), 1000);
        }

        function detener() {
            clearInterval(tiempo);
        }

        iniciar();

const fotos1 = ["./media/Imagenes/banner4.png",
                "./media/Imagenes/banner5.png",
                 "./media/Imagenes/banner6.png"];

        let i1 = 0;

        setInterval(() => {
            i1 = (i1 + 1) % fotos1.length;
            document.getElementById("visor").src = fotos1[i1];
        }, 2000);

// SESIÓN 14: abrir con el mouse, teclado o pantalla táctil.
const menuLateral = document.querySelector('.menu-lateral');
const botonLateral = menuLateral.querySelector('.boton-vertical');
const panelLateral = menuLateral.querySelector('.panel-lateral');
function abrirPanel(abierto) {
    menuLateral.classList.toggle('abierto', abierto);
    botonLateral.setAttribute('aria-expanded', String(abierto));
    panelLateral.inert = !abierto;
}
abrirPanel(false);
menuLateral.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') abrirPanel(true);
});
menuLateral.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse' && !panelLateral.contains(document.activeElement)) abrirPanel(false);
});
botonLateral.addEventListener('click', () => abrirPanel(!menuLateral.classList.contains('abierto')));
menuLateral.addEventListener('focusout', e => {
    if (!menuLateral.contains(e.relatedTarget) && !menuLateral.matches(':hover')) abrirPanel(false);
});
menuLateral.addEventListener('keydown', e => {
    if (e.key === 'Escape') { botonLateral.focus(); abrirPanel(false); }
});
panelLateral.querySelectorAll('a').forEach(enlace => {
    enlace.addEventListener('click', () => {
        const tarjeta = document.querySelector(enlace.getAttribute('href'));
        tarjeta.tabIndex = -1;
        tarjeta.focus({preventScroll: true});
        abrirPanel(false);
    });
});
