function iniciar() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("contenido").classList.remove("oculto");
  document.getElementById("musica").play();
}

const mensajes = [
  {
    emoji: "🌹",
    titulo: "Para ti",
    texto: "Eres la razón por la que sonrío cada mañana. Todo lo que hago, lo hago pensando en ti. Eres mi todo."
  },
  {
    emoji: "💫",
    titulo: "Para siempre",
    texto: "No existe un universo donde no te elija a ti. Siempre serás mi primera y última opción. Para siempre."
  },
  {
    emoji: "🎶",
    titulo: "Nuestra canción",
    texto: "Cada vez que suena esta canción, el tiempo se detiene y solo existes tú. Eres mi melodía favorita."
  },
  {
    emoji: "🌙",
    titulo: "Cada noche",
    texto: "Antes de dormir, pienso en ti. En tu sonrisa, en tu voz. Eres el último pensamiento bonito de mi día."
  }
];

function mostrarMensaje(i) {
  const m = mensajes[i];
  document.getElementById("popup-emoji").textContent = m.emoji;
  document.getElementById("popup-titulo").textContent = m.titulo;
  document.getElementById("popup-mensaje").textContent = m.texto;
  document.getElementById("overlay").style.display = "block";
  const popup = document.getElementById("popup");
  popup.classList.remove("activo");
  void popup.offsetWidth;
  popup.classList.add("activo");
}

function cerrar() {
  document.getElementById("overlay").style.display = "none";
  const popup = document.getElementById("popup");
  popup.classList.remove("activo");
  popup.style.display = "none";
}

// Pétalos
const emojis = ["🌸", "🌺", "💕", "✨", "🌹"];

function crearPetalo() {
  const p = document.createElement("div");
  p.classList.add("petal");
  p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = (14 + Math.random() * 16) + "px";
  p.style.animationDuration = (3 + Math.random() * 4) + "s";
  document.getElementById("petals-container").appendChild(p);
  setTimeout(() => p.remove(), 7000);
}

setInterval(crearPetalo, 400);