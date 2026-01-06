// SLIDES
let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide() {
  slides[current].classList.remove("active");
  current++;
  slides[current].classList.add("active");
}

// MUSIC
function startMusic() {
  document.getElementById("bgMusic").play();
}

// BALLOONS (RANDOM)
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.innerText = "🎈";
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.animationDuration = (5 + Math.random() * 5) + "s";
  document.body.appendChild(balloon);

  setTimeout(() => balloon.remove(), 10000);
}
setInterval(createBalloon, 400);

// CONFETTI (MORE POPPERS)
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = Array.from({ length: 300 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 6 + 2,
  d: Math.random() * 6 + 3
}));

setInterval(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ff6f91";
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
    c.y += c.d;
    if (c.y > canvas.height) c.y = 0;
  });
}, 25);