(function () {
  'use strict';

  // ---- Mobile menu toggle ----
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Lightbox for galleries ----
  const galleries = document.querySelectorAll('.gallery');
  if (galleries.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = '<button class="lightbox__close" aria-label="Zavřít">×</button><img class="lightbox__img" alt="">';
    document.body.appendChild(overlay);

    const img = overlay.querySelector('.lightbox__img');
    const close = overlay.querySelector('.lightbox__close');

    galleries.forEach(gallery => {
      gallery.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          img.src = link.getAttribute('href');
          overlay.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        });
      });
    });

    const closeBox = () => {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    close.addEventListener('click', closeBox);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeBox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBox(); });
  }
})();
