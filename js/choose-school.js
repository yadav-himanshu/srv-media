const grid = document.querySelector('.school-choice__grid');
const dotsContainer = document.querySelector('.school-choice__dots');
const cards = document.querySelectorAll('.school-card');

if (grid && window.innerWidth <= 768) {
  cards.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'school-choice__dot';
    if (i === 0) dot.classList.add('is-active');
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.school-choice__dot');

  grid.addEventListener('scroll', () => {
    const index = Math.round(grid.scrollLeft / grid.offsetWidth);
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
  });
}
