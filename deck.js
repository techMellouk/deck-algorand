const stage = document.querySelector("#stage");
const stageWrapper = document.querySelector("#stageWrapper");
const slides = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const fullscreenButton = document.querySelector("#fullscreenButton");
const demoVideo = document.querySelector("#demoVideo");

let current = 0;

// Scale the 1440×810 stage proportionally to the viewport.
function scaleStage() {
  const margin = 0.92;
  const scale = Math.min(
    (window.innerWidth * margin) / 1440,
    (window.innerHeight * margin) / 810,
  );
  stage.style.transform = `scale(${scale})`;
  stageWrapper.style.width = `${1440 * scale}px`;
  stageWrapper.style.height = `${810 * scale}px`;
}
scaleStage();
window.addEventListener("resize", scaleStage);

function handleVideo() {
  if (!demoVideo) return;
  if (slides[current].classList.contains("slide-video")) {
    demoVideo.currentTime = 0;
    const play = demoVideo.play();
    if (play && typeof play.catch === "function") play.catch(() => {});
  } else {
    demoVideo.pause();
  }
}

function show(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
  handleVideo();
}

function move(step) {
  show(current + step);
}

prevButton.addEventListener("click", () => move(-1));
nextButton.addEventListener("click", () => move(1));

document.addEventListener("keydown", (event) => {
  if (["ArrowRight", " ", "PageDown"].includes(event.key)) {
    event.preventDefault();
    move(1);
  } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    move(-1);
  } else if (event.key === "Home") {
    show(0);
  } else if (event.key === "End") {
    show(slides.length - 1);
  } else if (event.key >= "1" && event.key <= "9") {
    show(Number(event.key) - 1);
  }
});

// Fullscreen toggle.
function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}
function updateFullscreenButton() {
  fullscreenButton.textContent = isFullscreen() ? "Exit" : "Fullscreen";
}
fullscreenButton.addEventListener("click", async () => {
  try {
    if (isFullscreen()) {
      await (document.exitFullscreen?.() ?? document.webkitExitFullscreen?.());
    } else {
      const el = document.documentElement;
      await (el.requestFullscreen?.() ?? el.webkitRequestFullscreen?.());
    }
  } catch (error) {
    console.error("Fullscreen request failed", error);
  } finally {
    updateFullscreenButton();
  }
});
document.addEventListener("fullscreenchange", updateFullscreenButton);
document.addEventListener("webkitfullscreenchange", updateFullscreenButton);

updateFullscreenButton();
show(0);
