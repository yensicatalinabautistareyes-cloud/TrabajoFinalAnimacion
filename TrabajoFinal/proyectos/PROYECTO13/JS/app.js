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

const fotos1 = ["./Media/Imagenes/banner4.png",
                "./Media/Imagenes/banner5.png",
                 "./Media/Imagenes/banner6.png"];

        let i1 = 0;

        setInterval(() => {
            i1 = (i1 + 1) % fotos1.length;
            document.getElementById("visor").src = fotos1[i1];
        }, 2000);