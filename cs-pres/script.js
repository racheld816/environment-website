const starContainer = document.querySelector(".stars");
const leafContainer = document.querySelector(".leaves");

function random(min, max) {
  return Math.random() * (max - min) + min;
}

for (let i = 0; i < 120; i++) {
  const star = document.createElement("span");
  star.classList.add("star");

  const size = random(1, 4);

  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.left = `${random(0, 100)}vw`;
  star.style.top = `${random(0, 100)}vh`;
  star.style.animationDuration = `${random(2, 7)}s`;

  starContainer.appendChild(star);
}

for (let i = 0; i < 25; i++) {
  const leaf = document.createElement("span");
  leaf.classList.add("leaf");

  leaf.style.left = `${random(0, 100)}vw`;
  leaf.style.top = `${random(0, 100)}vh`;
  leaf.style.animationDelay = `${random(0, 8)}s`;

  leafContainer.appendChild(leaf);
}

window.addEventListener("scroll", () => {
  const scroll = window.scrollY;

  document.querySelectorAll(".leaf").forEach((leaf, i) => {
    leaf.style.transform =
      `translateY(${scroll * (0.02 + i * 0.001)}px) rotate(${scroll * 0.02}deg)`;
  });
});