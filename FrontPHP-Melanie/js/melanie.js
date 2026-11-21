const slides = [...document.querySelectorAll('.slides img')];
let current = 0;
document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
  slides[current].hidden = true;
  current = (current + (button.dataset.slide === 'next' ? 1 : -1) + slides.length) % slides.length;
  slides[current].hidden = false;
  document.getElementById('slide-count').textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}));
