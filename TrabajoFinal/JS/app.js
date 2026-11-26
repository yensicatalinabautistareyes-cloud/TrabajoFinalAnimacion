const enlaces = document.querySelectorAll(".menu-lateral a");
const titulo = document.getElementById("tituloSesion");
function activar(enlace) { enlaces.forEach(a => { a.classList.toggle("activo", a === enlace); 
    if (a === enlace) a.setAttribute("aria-current", "page"); 
    else a.removeAttribute("aria-current"); }); 
    titulo.textContent = enlace.textContent.replace(/Sesión(\d+)/, "Sesión $1"); 
}
enlaces.forEach(enlace => enlace.addEventListener("click", () => activar(enlace))); 
if (enlaces.length) activar(enlaces[0]);
