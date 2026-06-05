
const fechaEvento =
new Date("June 20, 2026 19:00:00").getTime();

setInterval(() => {

const ahora = new Date().getTime();

const distancia = fechaEvento - ahora;

document.getElementById("dias").innerHTML =
Math.floor(distancia / (1000*60*60*24));

document.getElementById("horas").innerHTML =
Math.floor((distancia%(1000*60*60*24))/(1000*60*60));

document.getElementById("minutos").innerHTML =
Math.floor((distancia%(1000*60*60))/(1000*60));

document.getElementById("segundos").innerHTML =
Math.floor((distancia%(1000*60))/1000);

},1000);


const contenedorFlores = document.querySelector('.flores');

if (contenedorFlores) {

    function crearFlor(inicial = false) {

        const flor = document.createElement('span');

        const emojis = ['🌸','🌺','🌷'];

        flor.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        flor.classList.add('flor');

        flor.style.left = Math.random() * 100 + '%';
        flor.style.fontSize = (50 + Math.random() * 80) + 'px';
        flor.style.animationDuration = (10 + Math.random() * 15) + 's';

        if (inicial) {
            flor.style.bottom = Math.random() * 100 + '%';
        }

        contenedorFlores.appendChild(flor);

        setTimeout(() => flor.remove(), 25000);
    }

    for (let i = 0; i < 30; i++) {
        crearFlor(true);
    }

    setInterval(crearFlor, 800);
}



const contenedorFooter = document.querySelector('.flores-footer');

if (contenedorFooter) {

    function crearFlorFooter() {

        const flor = document.createElement('span');

        const emojis = ['🌸','🌺','🌷'];

        flor.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        flor.style.position = "absolute";
        flor.style.left = Math.random() * 100 + '%';
        flor.style.bottom = "-100px";
        flor.style.fontSize = (40 + Math.random() * 90) + 'px';
        flor.style.opacity = "0.2";
        flor.style.animation = "flotarFooter linear forwards";
        flor.style.animationDuration = (10 + Math.random() * 15) + 's';

        contenedorFooter.appendChild(flor);

        setTimeout(() => flor.remove(), 25000);
    }

    for (let i = 0; i < 20; i++) {
        crearFlorFooter();
    }

    setInterval(crearFlorFooter, 700);
}





const contenedorParticulas = document.querySelector('.particulas');

if (contenedorParticulas) {

    function crearParticula() {

        const p = document.createElement('div');
        p.classList.add('particula');

        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (6 + Math.random() * 8) + 's';
        p.style.width = (3 + Math.random() * 5) + 'px';
        p.style.height = p.style.width;

        contenedorParticulas.appendChild(p);

        setTimeout(() => p.remove(), 15000);
    }

    setInterval(crearParticula, 200);
}