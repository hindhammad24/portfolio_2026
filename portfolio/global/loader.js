/* Loading Animation Setup-------------------------------------*/
const navbar = document.querySelector(".navbar");
const loader = document.getElementById("loader");
const loaderImg = document.getElementById("loader-img");
const homepage = document.getElementById("homepage");
const totalFrames = 510;
const frameFolder = "assets/signiture/";
const frameExtension = ".png";
let currentFrame = 0;
const fps = 200;
const frameDelay = 1000 / fps;
const introPlayed = sessionStorage.getItem("introPlayed");

/* Preload Frames */
function preloadFrames() {
  for (let i = 0; i < totalFrames; i++) {
    const img = new Image();
    img.src = `${frameFolder}${i}${frameExtension}`;
  }
}

/* Show Homepage*/
function showHomepage() {
  loader.classList.add("hide");
  homepage.classList.add("show");
  navbar.classList.add("show");
  document.body.style.overflow = "auto";
}

/* Play Loading Animation*/
function playLoader() {
  const animation = setInterval(() => {
    loaderImg.src = `${frameFolder}${currentFrame}${frameExtension}`;
    currentFrame += 4;

    /* When animation reaches the last frame */
    if (currentFrame >= totalFrames) {
      clearInterval(animation);
      sessionStorage.setItem("introPlayed", "true");

      setTimeout(() => {
        showHomepage();
      }, 400);
    }
  }, frameDelay);
}



/* Start Website*/
preloadFrames();
window.addEventListener("load", () => {
  if (introPlayed) {
    showHomepage();
  } else {
    playLoader();
  }
});