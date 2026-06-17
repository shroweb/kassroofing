function toggleMenu(){
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.nav-toggle');
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : '';
}

// Close mobile menu on resize to desktop
window.addEventListener('resize', () => {
  if(window.innerWidth > 768){
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.nav-toggle');
    if(menu && menu.classList.contains('open')){
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    }
  }
});

// Scroll fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, {threshold: 0.06});

document.querySelectorAll('section:not(#hero), #trust, #cta, .page-hero').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});
