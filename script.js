// 1. SORPRESAS DE CADA DÍA
const sorpresas = {
  1: "¡Día 1! Empezamos la cuenta atrás ✨",
  2: "Playlist Navideña 💛",
  3: "Vale por una merienda riquita riquiiita 🎄",
  4: "Vale por un masaje",
  5: "Calcetines",
  6: "Plan Navideño 💛",
  7: "Toma dulce 🎄",
  8: "Collage fotos ✨",
  9: "Taza 🍵",
  10: "Collage fotos ✨",
  11: "Fondo de pantalla personalizado 🎄",
  12: "Tarjeta regalo",
  13: "Carta de 24 cosas que me encantan de ti 🎄",
  14: "Tarjeta regalo ✨",
  15: "Mini set de LEGO",
  16: "Mascarilla facial 💛",
  17: "Juego o reto online",
  18: "Pin",
  19: "Receta + ingredientes",
  20: "Entrada de cine",
  21: "Vale por un masaje",
  22: "Libro",
  23: "Adorno para el árbol de Navidad",
  24: "¡Feliz Navidad y Carta 🎄",
};

const sellosDias = {
  1: "sello-1.png",
  2: "sello-2.png",
  3: "sello-3.png",
  4: "sello-4.png",
  5: "sello-5.png",
  6: "sello-6.png",
};

// 2. CONTROL DE FECHA (Modo pruebas activado simulando el día 4)
const simularPruebas = true; // Ponlo en 'false' cuando quieras usar la fecha real de diciembre
const diaSimulado = 4;

const fechaReal = new Date();
// En JavaScript, diciembre es el mes 11 (enero = 0)
const esDiciembre = fechaReal.getMonth() === 11;
const diaActual = simularPruebas ? diaSimulado : (esDiciembre ? fechaReal.getDate() : 0);

// 3. CREAR LAS 24 CASILLAS EN PANTALLA
const contenedorCalendario = document.getElementById("calendario");

for (let i = 1; i <= 24; i++) {
  const casilla = document.createElement("div");
  casilla.classList.add("dia");
  if (i === 6) {
    casilla.classList.add("dia-doble");
  }

  if (sellosDias[i]) {
    casilla.classList.add("dia-sello");
    casilla.innerHTML = `<img src="${sellosDias[i]}" alt="Día ${i}" class="imagen-sello">`;
  } else {
    // Casilla temporal solo para días que aún no tienen sello diseñado
    casilla.textContent = i;
  }

  casilla.addEventListener("click", () => abrirCasilla(i));
  contenedorCalendario.appendChild(casilla);
}

// 4. MOSTRAR SORPRESA O AVISO DE DÍA FUTURO
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalMensaje = document.getElementById("modal-mensaje");
const btnCerrar = document.getElementById("cerrar-modal");

function abrirCasilla(diaPulsado) {
  if (diaPulsado <= diaActual) {
    modalTitulo.textContent = `Día ${diaPulsado}`;
    modalMensaje.textContent = sorpresas[diaPulsado] || "¡Feliz Adviento! Aquí va tu sorpresa de hoy.";
  } else {
    modalTitulo.textContent = "Alto ahí Chicharrón!!";
    modalMensaje.textContent = `Aún no se puede abrir el día ${diaPulsado} cotilla`;
  }
  modal.classList.remove("oculto");
}

btnCerrar.addEventListener("click", () => modal.classList.add("oculto"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("oculto");
});

// 5. MÚSICA NAVIDEÑA (Botón activar/pausar)
const audio = document.getElementById("audio-navidad");
const btnMusica = document.getElementById("btn-musica");
let sonando = false;

btnMusica.addEventListener("click", () => {
  if (sonando) {
    audio.pause();
    btnMusica.textContent = " Activar música";
  } else {
    audio.play();
    btnMusica.textContent = "⏸ Pausar música";
  }
  sonando = !sonando;
});