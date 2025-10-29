// Basic interactivity: nav toggle, scroll spy, typing effect, copy email, contact form mock
document.addEventListener('DOMContentLoaded', function(){
  // Interactive orb movement
  const orbs = document.querySelectorAll('.orb');
  const orbsContainer = document.querySelector('.background-effects');
  
  let mouseX = 0;
  let mouseY = 0;
  let windowWidth = window.innerWidth;
  let windowHeight = window.innerHeight;
  
  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    orbs.forEach((orb, index) => {
      const rect = orb.getBoundingClientRect();
      const orbCenterX = rect.left + rect.width / 2;
      const orbCenterY = rect.top + rect.height / 2;
      
      // Calculate distance from mouse to orb center
      const deltaX = mouseX - orbCenterX;
      const deltaY = mouseY - orbCenterY;
      
      // Different movement factors for each orb
      const factor = (3 - index) * 0.01;
      
      // Move orb slightly towards mouse
      const moveX = deltaX * factor;
      const moveY = deltaY * factor;
      
      // Apply transform with existing animation
      orb.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + Math.abs(factor)})`;
    });
  });
  
  // Update on window resize
  window.addEventListener('resize', () => {
    windowWidth = window.innerWidth;
    windowHeight = window.innerHeight;
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        // Update URL without jumping
        window.history.pushState(null, '', targetId);
      }
    });
  });

  // Gallery modal (works section)
  const galleryModal = document.getElementById('galleryModal');
  const gallerySlides = galleryModal.querySelector('.gallery-slides');
  const galleryCaption = galleryModal.querySelector('.gallery-caption');
  const prevBtn = galleryModal.querySelector('.gallery-prev');
  const nextBtn = galleryModal.querySelector('.gallery-next');
  const closeBtn = galleryModal.querySelector('.gallery-close');

  // Predefined galleries (could be dynamic)
  const galleries = {
    'microdave': [
      'images/Microdave/1.png',
      'images/Microdave/2.png',
      'images/Microdave/3.png',
      'images/Microdave/4.png'
    ],
    'portfolio-cms': [
      'images/project2.png'
    ]
    ,
    'tshirt': [
      'images/Tshirt/1.png',
    ]
  };

  let currentIndex = 0;

  function openGallery(name, startIndex = 0){
    const imgs = galleries[name] || [];
    gallerySlides.innerHTML = '';
    imgs.forEach((src, i) =>{
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${name} image ${i+1}`;
      li.appendChild(img);
      gallerySlides.appendChild(li);
    });
    currentIndex = Math.max(0, Math.min(startIndex, imgs.length-1));
    updateGallery();
    galleryModal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeGallery(){
    galleryModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  function updateGallery(){
    const slidesCount = gallerySlides.children.length;
    gallerySlides.style.transform = `translateX(-${currentIndex * 100}%)`;
    galleryCaption.textContent = `${currentIndex+1} / ${slidesCount}`;
  }

  prevBtn.addEventListener('click', ()=>{
    currentIndex = (currentIndex - 1 + gallerySlides.children.length) % gallerySlides.children.length;
    updateGallery();
  });
  nextBtn.addEventListener('click', ()=>{
    currentIndex = (currentIndex + 1) % gallerySlides.children.length;
    updateGallery();
  });
  closeBtn.addEventListener('click', closeGallery);
  galleryModal.addEventListener('click', (e)=>{ if(e.target === galleryModal) closeGallery(); });

  // Keyboard support
  document.addEventListener('keydown', (e)=>{
    if(galleryModal.getAttribute('aria-hidden') === 'false'){
      if(e.key === 'ArrowLeft') prevBtn.click();
      if(e.key === 'ArrowRight') nextBtn.click();
      if(e.key === 'Escape') closeBtn.click();
    }
  });

  // Wire up cards
  document.querySelectorAll('.card.project').forEach(card =>{
    card.addEventListener('click', ()=>{
      const name = card.getAttribute('data-gallery');
      openGallery(name, 0);
    });
    card.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); } });
  });

  // Nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  toggle.addEventListener('click', ()=>{
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.style.display = expanded ? '' : 'flex';
  });

  // Scroll spy
  const sections = document.querySelectorAll('main section');
  const navItems = document.querySelectorAll('.nav-link');
  function onScroll(){
    let idx = sections.length - 1;
    for(let i=0;i<sections.length;i++){
      const rect = sections[i].getBoundingClientRect();
      if(rect.top > 60) { idx = i-1; break }
    }
    navItems.forEach(n=>n.classList.remove('active'));
    const active = navItems[Math.max(0, idx)] || navItems[0];
    if(active) active.classList.add('active');
  }
  window.addEventListener('scroll', onScroll); onScroll();

  // Typing effect for tagline
  const tagline = document.querySelector('.tagline');
  const text = '"Building ideas into interactive realities."';
  if(tagline){
    tagline.textContent = '';
    let i=0; setInterval(()=>{
      if(i<=text.length) tagline.textContent = text.slice(0,i++);
    },40);
  }

  // Copy email (guarded) - the copy button may not exist in the markup
  const copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', async ()=>{
      try{
        await navigator.clipboard.writeText('canutob500@gmail.com');
        const status = document.getElementById('formStatus');
        if(status) status.textContent = 'Email copied to clipboard!';
        setTimeout(()=> { if(status) status.textContent = ''; }, 3000);
      }catch(e){
        alert('Copy failed.');
      }
    });
  }

  // Contact form (mock)
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Message sent (demo). Thank you!';
  form.reset();
  setTimeout(()=> status.textContent = '', 4000);
  });

  // Theme toggle (simple invert effect)
  const toggleTheme = document.getElementById('toggleTheme');
  if(toggleTheme){
    // Apply saved theme on load
    try{
      const saved = localStorage.getItem('theme');
      if(saved === 'alt') document.documentElement.classList.add('alt-theme');
    }catch(e){/* ignore */}

    toggleTheme.addEventListener('click', ()=>{
      const enabled = document.documentElement.classList.toggle('alt-theme');
      try{ localStorage.setItem('theme', enabled ? 'alt' : 'default'); }catch(e){}
    });
  }
});
