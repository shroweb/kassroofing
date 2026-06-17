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

// Before / after slider
(function(){
  const slider = document.getElementById('baSlider');
  if(!slider) return;
  const before = slider.querySelector('.ba-img--before');
  const handle = document.getElementById('baHandle');
  let dragging = false;

  function setPos(clientX){
    const rect = slider.getBoundingClientRect();
    const pct = Math.min(Math.max((clientX - rect.left) / rect.width * 100, 0), 100);
    before.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
    handle.style.left = pct + '%';
  }

  slider.addEventListener('mousedown', e => { dragging = true; setPos(e.clientX); e.preventDefault(); });
  window.addEventListener('mousemove', e => { if(dragging) setPos(e.clientX); });
  window.addEventListener('mouseup', () => { dragging = false; });

  slider.addEventListener('touchstart', e => { dragging = true; setPos(e.touches[0].clientX); }, {passive:true});
  window.addEventListener('touchmove', e => { if(dragging) setPos(e.touches[0].clientX); }, {passive:true});
  window.addEventListener('touchend', () => { dragging = false; });
})();
