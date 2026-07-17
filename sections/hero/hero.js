/* Homepage Sequence ---------------------------------------- */

const sequenceImage = document.getElementById("sequenceImage");
const sequenceSection = document.querySelector(".sequence-section");
const heroText = document.querySelector(".hero-text");
const heroPlaque = document.querySelector(".hero-plaque");

const scrollButton = document.querySelector(".scroll-button");
const bioScrollButton = document.querySelector(".bio-swatch-btn");
const heroScrollActions = document.querySelector(".hero-scroll-actions");

const sequenceFolder = "assets/sequence/";
const sequenceExtension = "png";
const sequenceFrames = 22;

/* Preload sequence frames */
for (let i = 0; i <= sequenceFrames; i++) {
  const img = new Image();
  img.src = `${sequenceFolder}${i}.${sequenceExtension}`;
}

window.addEventListener("scroll", () => {
  const rect = sequenceSection.getBoundingClientRect();

  const scrollable =
    sequenceSection.offsetHeight - window.innerHeight;

  const scrolled = Math.min(
    Math.max(-rect.top, 0),
    scrollable
  );

  const progress =
    scrollable > 0 ? scrolled / scrollable : 0;

  /* Changes sequence frame */
  const frame = Math.min(
    sequenceFrames,
    Math.floor(progress * sequenceFrames)
  );

  sequenceImage.src =
    `${sequenceFolder}${frame}.${sequenceExtension}`;

  /* Hide intro controls after scrolling begins */
  if (progress > 0.18) {
    heroText.classList.add("hide");
    heroScrollActions.classList.add("hide");
  } else {
    heroText.classList.remove("hide");
    heroScrollActions.classList.remove("hide");
  }

  /* Show plaque near the end */
  if (progress > 0.9) {
    heroPlaque.classList.add("show");
  } else {
    heroPlaque.classList.remove("show");
  }
});

/* Smoothly scroll through the whole painting sequence */
function scrollThroughSequence() {
  const sequenceEnd =
    sequenceSection.offsetTop +
    sequenceSection.offsetHeight -
    window.innerHeight;

  window.scrollTo({
    top: sequenceEnd,
    behavior: "smooth"
  });
}

scrollButton.addEventListener("click", scrollThroughSequence);
bioScrollButton.addEventListener("click", scrollThroughSequence);