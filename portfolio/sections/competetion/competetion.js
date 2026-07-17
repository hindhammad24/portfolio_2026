/* Competition Podium Hover + Click -------------------------- */

const podiumCards = document.querySelectorAll(".podium-card");

podiumCards.forEach((card) => {
  const image = card.querySelector("img");

  card.addEventListener("mouseenter", () => {
    image.src = image.dataset.active;
  });

  card.addEventListener("mouseleave", () => {
    image.src = image.dataset.idle;
  });

  card.addEventListener("click", () => {
    const brochureId = card.dataset.brochure;

    if (typeof openBrochure === "function") {
      openBrochure(brochureId);
    }
  });
});