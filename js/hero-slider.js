// const slides = document.querySelectorAll('.hero__slide');
// const track = document.querySelector('.hero__track');
// const prevBtn = document.querySelector('.hero__btn--prev');
// const nextBtn = document.querySelector('.hero__btn--next');

// let index = 0;
// let interval;

// /* UPDATE SLIDE */
// function updateSlide(i) {
//   slides.forEach((slide, idx) => {
//     slide.classList.toggle('is-active', idx === i);
//     slide.setAttribute('aria-hidden', idx !== i);
//   });

//   track.style.transform = `translateX(-${i * 100}%)`;
// }

// /* AUTOPLAY */
// function startAutoPlay() {
//   interval = setInterval(() => {
//     index = (index + 1) % slides.length;
//     updateSlide(index);
//   }, 5000);
// }

// function stopAutoPlay() {
//   clearInterval(interval);
// }

// /* EVENTS */
// nextBtn.addEventListener('click', () => {
//   index = (index + 1) % slides.length;
//   updateSlide(index);
// });

// prevBtn.addEventListener('click', () => {
//   index = (index - 1 + slides.length) % slides.length;
//   updateSlide(index);
// });

// track.addEventListener('mouseenter', stopAutoPlay);
// track.addEventListener('mouseleave', startAutoPlay);

// /* INIT */
// updateSlide(index);
// startAutoPlay();
