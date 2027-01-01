const header = document.querySelector(".site-header");
const heroArt = document.querySelector(".hero-art");
const cards = document.querySelectorAll(".game-card");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.style.position = "fixed";
    header.style.height = "82px";
    header.style.background = "rgba(9, 6, 17, 0.92)";
    header.style.backdropFilter = "blur(12px)";
  } else {
    header.style.position = "absolute";
    header.style.height = "";
    header.style.background = "";
    header.style.backdropFilter = "";
  }
}, { passive: true });

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    heroArt.style.transform = `translate(${x}px, ${y}px)`;
  });
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.animate(
      [
        { transform: "translateY(-8px) scale(1)" },
        { transform: "translateY(-8px) scale(0.98)" },
        { transform: "translateY(-8px) scale(1)" }
      ],
      { duration: 220, easing: "ease-out" }
    );
  });
});
