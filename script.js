const flipBtn = document.getElementById("flipBtn");
const closeBtn = document.getElementById("closeBtn");
const sendBtn = document.getElementById("sendBtn");
const card = document.getElementById("card");
const overlay = document.getElementById("overlay");
const closePopup = document.getElementById("closePopup");
const bgMusic = document.getElementById("bgMusic");

// Girar tarjeta y reproducir música
flipBtn.addEventListener("click", () => {
  card.style.transform = "rotateY(180deg)";
  flipBtn.setAttribute("aria-expanded", "true");

  // 🔊 Inicia la música (solo si el usuario ya interactuó)
  bgMusic.play().then(() => {
    console.log("🎶 Música reproducida correctamente");
  }).catch(err => {
    console.log("⚠️ El navegador bloqueó la música hasta más interacción", err);
  });
});

// Cerrar tarjeta y detener música
closeBtn.addEventListener("click", () => {
  card.style.transform = "rotateY(0deg)";
  flipBtn.setAttribute("aria-expanded", "false");
  bgMusic.pause();
  bgMusic.currentTime = 0;
});

// Mostrar popup
sendBtn.addEventListener("click", () => {
  overlay.classList.add("active");
  lanzarCorazones(30);
});

// Cerrar popup
closePopup.addEventListener("click", () => {
  overlay.classList.remove("active");
});

// Función corazones
function lanzarCorazones(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.fontSize = Math.random() * 10 + 15 + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
}

// Corazones suaves continuos
setInterval(() => lanzarCorazones(1), 700);
