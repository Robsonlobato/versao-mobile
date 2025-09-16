
document.addEventListener('DOMContentLoaded', function(){
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Fade-in on scroll
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('inview');
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.card, .testimonial, .gallery img, .about, .contact').forEach(el=>observer.observe(el));

  // Gallery modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.addEventListener('click', ()=>{
      modal.style.display = 'flex';
      modalImg.src = img.src;
    });
  });
  document.getElementById('modal-close').addEventListener('click', ()=> modal.style.display = 'none');
  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.style.display = 'none'; });
});

// --- Auto-injected by Lúmen: WhatsApp pulse ---
(function(){
  var wa = document.querySelector('.whatsapp-float');
  if(!wa) return;
  wa.style.transition = 'transform 0.2s ease';
  setInterval(function(){ wa.style.transform = 'translateY(-6px)'; setTimeout(function(){ wa.style.transform='translateY(0)'; },800); }, 4000);
})();


// --- Mobile menu toggle ---
(function(){
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('offcanvasMenu');
  var closeBtn = document.getElementById('closeMenu');
  var overlay = document.getElementById('menuOverlay');
  if(toggle && menu && closeBtn && overlay){
    toggle.addEventListener('click', function(){
      menu.classList.add('active');
      overlay.classList.add('active');
    });
    closeBtn.addEventListener('click', function(){
      menu.classList.remove('active');
      overlay.classList.remove('active');
    });
    overlay.addEventListener('click', function(){
      menu.classList.remove('active');
      overlay.classList.remove('active');
    });
  }
})();
