(function () {
  const modal = document.querySelector('.lightbox');
  if (!modal) return;
  const imgEl = modal.querySelector('img');
  const titleEl = modal.querySelector('h3');
  const descEl = modal.querySelector('p');
  const close = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-gallery-open]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const card = btn.closest('.gallery-item');
      const cardImg = card ? card.querySelector('img') : null;
      const cardTitle = card ? card.querySelector('h3') : null;
      const cardDesc = card ? card.querySelector('p') : null;
      if (imgEl && cardImg) {
        imgEl.src = cardImg.getAttribute('src') || '';
        imgEl.alt = cardImg.getAttribute('alt') || '';
      }
      if (titleEl) titleEl.textContent = cardTitle ? cardTitle.textContent : '';
      if (descEl) descEl.textContent = cardDesc ? cardDesc.textContent : '';
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      modal.querySelector('.lightbox-close').focus();
    })
  );
  modal.querySelector('.lightbox-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();
