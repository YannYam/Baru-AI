// ============ PRESENTATION ENGINE ============
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const progressEl = document.getElementById('progress');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentSlide = 0;

totalEl.textContent = totalSlides;

function showSlide(index) {
  if (index < 0 || index >= totalSlides) return;

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    // Reset scroll position when switching slides
    if (i === index) slide.scrollTop = 0;
  });

  currentSlide = index;
  currentEl.textContent = index + 1;
  progressEl.style.width = ((index + 1) / totalSlides) * 100 + '%';

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === totalSlides - 1;
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

// Button controls
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Keyboard controls
document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowRight':
    case ' ':
    case 'PageDown':
      e.preventDefault();
      nextSlide();
      break;
    case 'ArrowLeft':
    case 'PageUp':
      e.preventDefault();
      prevSlide();
      break;
    case 'Home':
      e.preventDefault();
      showSlide(0);
      break;
    case 'End':
      e.preventDefault();
      showSlide(totalSlides - 1);
      break;
    case 'f':
    case 'F':
      // Toggle fullscreen
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
      break;
  }
});

// Touch / swipe support for mobile
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 60) {
    if (diff > 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

// Initial render
showSlide(0);
