// ============================================
//  ACTIVE NAV LINK — highlights current page
// ============================================
(function () {
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    }
  });
})();


// ============================================
//  FLIP CARDS — click or keyboard to flip
// ============================================
(function () {
  const cards = document.querySelectorAll('.flip-card');

  cards.forEach(card => {
    // Click to flip
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });

    // Keyboard: Enter or Space to flip
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });
})();


// ============================================
//  PREVENT LINK CLICKS INSIDE FLIPPED CARDS
//  from also toggling the flip back
// ============================================
(function () {
  const projLinks = document.querySelectorAll('.flip-card .proj-links a');

  projLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.stopPropagation();
    });
  });
})();


// ============================================
//  FADE-IN ON LOAD — gentle entrance animation
// ============================================
(function () {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';

  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();