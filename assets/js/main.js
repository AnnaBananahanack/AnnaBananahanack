for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => loadLang(button.dataset.lang));
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem('lang');
} catch {
  // The language switch still works when storage is disabled.
}
loadLang(savedLanguage);


// Keep the photographs on one stage while the show descriptions scroll past.
const film = document.querySelector('.show-film');
if (film) {
  const scenes = [...film.querySelectorAll('.scene')];
  const frames = [...film.querySelectorAll('.film-screen img')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = false;
  function paint() {
    pending = false;
    film.classList.toggle('playing', !reducedMotion.matches);
    if (reducedMotion.matches) return;
    const height = window.innerHeight;
    for (let i = 1; i < frames.length; i++) {
      const top = scenes[i].getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (height * .9 - top) / (height * .65)));
      frames[i].style.opacity = progress * progress * (3 - 2 * progress);
    }
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(paint);
    }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reducedMotion.addEventListener('change', schedule);
  paint();
}

const photoStrip = document.querySelector('#fotografias');
if (photoStrip) {
  const controls = document.querySelector('.gallery-controls');
  const previous = controls.querySelector('.gallery-prev');
  const next = controls.querySelector('.gallery-next');

  function updateGalleryControls() {
    previous.disabled = photoStrip.scrollLeft <= 1;
    next.disabled = photoStrip.scrollLeft + photoStrip.clientWidth >= photoStrip.scrollWidth - 1;
  }

  function browsePhotos(direction) {
    const gap = parseFloat(getComputedStyle(photoStrip).columnGap);
    const step = photoStrip.firstElementChild.getBoundingClientRect().width + gap;
    const visiblePhotos = Math.max(1, Math.floor(photoStrip.clientWidth / step));
    const currentPhoto = Math.round(photoStrip.scrollLeft / step);
    const maxScroll = photoStrip.scrollWidth - photoStrip.clientWidth;
    const target = direction < 0 && next.disabled
      ? maxScroll - visiblePhotos * step
      : (currentPhoto + direction * visiblePhotos) * step;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    photoStrip.scrollTo({ left: Math.max(0, Math.min(maxScroll, target)), behavior });
  }

  previous.addEventListener('click', () => browsePhotos(-1));
  next.addEventListener('click', () => browsePhotos(1));
  photoStrip.addEventListener('scroll', updateGalleryControls, { passive: true });
  new ResizeObserver(updateGalleryControls).observe(photoStrip);
  updateGalleryControls();
  controls.hidden = false;
}

// Let the top bar float over the hero and gain a frosted backdrop once the page scrolls.
const topbar = document.querySelector('.onepage .topbar');
if (topbar) {
  const updateTopbar = () => topbar.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateTopbar, { passive: true });
  updateTopbar();
}

// Compact mobile menu: the burger opens the nav as a panel under the top bar.
const menuToggle = document.querySelector('.menu-toggle');
if (topbar && menuToggle) {
  const setMenu = open => {
    topbar.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  };
  menuToggle.addEventListener('click', () => setMenu(!topbar.classList.contains('menu-open')));
  topbar.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
  document.addEventListener('click', event => { if (!topbar.contains(event.target)) setMenu(false); });
}
