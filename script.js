const slides = Array.from(document.querySelectorAll(".slide"));
const buttons = Array.from(document.querySelectorAll(".deck-nav button"));

function setActive(index) {
  buttons.forEach((button, buttonIndex) => {
    button.classList.toggle("active", buttonIndex === index);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.slide);
    slides[index].scrollIntoView({ behavior: "smooth", block: "center" });
    setActive(index);
  });
});

document.addEventListener("keydown", (event) => {
  const current = buttons.findIndex((button) => button.classList.contains("active"));
  const safeCurrent = current === -1 ? 0 : current;
  if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "PageDown") {
    const next = Math.min(slides.length - 1, safeCurrent + 1);
    slides[next].scrollIntoView({ behavior: "smooth", block: "center" });
    setActive(next);
  }
  if (event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "PageUp") {
    const previous = Math.max(0, safeCurrent - 1);
    slides[previous].scrollIntoView({ behavior: "smooth", block: "center" });
    setActive(previous);
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    setActive(slides.indexOf(visible.target));
  },
  { threshold: [0.55] }
);

slides.forEach((slide) => observer.observe(slide));
setActive(0);
