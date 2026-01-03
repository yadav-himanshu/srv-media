function initMustVisitSlider() {
  const track = document.querySelector(".must-visit__track");
  const cards = document.querySelectorAll(".must-visit__card");
  const prevBtn = document.querySelector(".must-visit__btn--prev");
  const nextBtn = document.querySelector(".must-visit__btn--next");

  if (!track || !cards.length) return;

  let index = 0;
  const gap = 10;

  function cardWidth() {
    return cards[0].getBoundingClientRect().width + gap;
  }

  function update() {
    track.style.transform = `translateX(-${index * cardWidth()}px)`;
  }

  nextBtn.addEventListener("click", () => {
    if (index < cards.length - 1) {
      index += 1;           // ✅ ALWAYS 1 CARD
      update();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (index > 0) {
      index -= 1;           // ✅ ALWAYS 1 CARD
      update();
    }
  });

  /* DRAG */
  let startX = 0;
  track.addEventListener("pointerdown", e => startX = e.clientX);

  track.addEventListener("pointerup", e => {
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 50) {
      diff < 0 ? nextBtn.click() : prevBtn.click();
    }
  });

  window.addEventListener("resize", update);

  update();
}
