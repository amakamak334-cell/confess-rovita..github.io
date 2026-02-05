const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const hearts = document.querySelector(".hearts");
const toggle = document.querySelector(".mode-toggle");

let scale = 1;

// tombol gamau mengecil & hilang
noBtn.addEventListener("click", () => {
  scale -= 0.15;
  noBtn.style.transform = `scale(${scale})`;
  if (scale <= 0.25) noBtn.remove();
});

// tombol iya
yesBtn.addEventListener("click", () => {
  window.open("yes.html", "_blank");
});

// hati beterbangan
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerText = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 400);

// dark mode
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});