/* ===========================================================
   THE AMORA — main site behaviour
   =========================================================== */
(function(){
  /* enable the JS-powered reveal animation only once we know JS is running;
     CSS defaults every .fade-up to visible so nothing is ever stuck hidden */
  document.documentElement.classList.add('js-reveal');

  /* ---- sticky nav shrink ---- */
  const nav = document.querySelector('.nav');
  const onScroll = ()=>{
    if(!nav) return;
    if(window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---- mobile menu ---- */
  const burger = document.querySelector('.nav-burger');
  const links = document.querySelector('.nav-links');
  const scrim = document.querySelector('.nav-scrim');
  function closeMenu(){
    links && links.classList.remove('is-open');
    scrim && scrim.classList.remove('is-open');
    burger && burger.setAttribute('aria-expanded','false');
  }
  function toggleMenu(){
    const open = links && links.classList.toggle('is-open');
    scrim && scrim.classList.toggle('is-open', !!open);
    burger && burger.setAttribute('aria-expanded', open ? 'true':'false');
  }
  burger && burger.addEventListener('click', toggleMenu);
  scrim && scrim.addEventListener('click', closeMenu);
  links && links.querySelectorAll('a').forEach(a=> a.addEventListener('click', closeMenu));

  /* ---- active nav link ---- */
  const here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a[href]').forEach(a=>{
    const target = a.getAttribute('href').split('/').pop();
    if(target === here || (here === '' && target === 'index.html')) a.classList.add('active');
  });

  /* ---- footer year ---- */
  document.querySelectorAll('[data-year]').forEach(el=> el.textContent = new Date().getFullYear());

  /* ---- scroll reveal ---- */
  const revealEls = document.querySelectorAll('.fade-up');
  if('IntersectionObserver' in window && revealEls.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:.15, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(el=> io.observe(el));
    // safety net: never let content stay invisible if something goes wrong
    setTimeout(()=> revealEls.forEach(el=> el.classList.add('is-visible')), 4000);
  } else {
    revealEls.forEach(el=> el.classList.add('is-visible'));
  }

  /* ---- lightbox (galleries) ---- */
  if(window.GLightbox){
    window.GLightbox({selector:'.glightbox', touchNavigation:true, loop:true});
  }

  /* ---- swiper room/feature carousels ---- */
  if(window.Swiper){
    document.querySelectorAll('.room-swiper').forEach(el=>{
      new Swiper(el, {
        loop:true,
        autoplay:{delay:4200, disableOnInteraction:false},
        pagination:{el: el.querySelector('.swiper-pagination'), clickable:true},
        navigation:{nextEl: el.querySelector('.swiper-button-next'), prevEl: el.querySelector('.swiper-button-prev')},
        speed:650
      });
    });
    document.querySelectorAll('.testi-swiper').forEach(el=>{
      new Swiper(el, {
        loop:true,
        slidesPerView:1,
        spaceBetween:24,
        autoplay:{delay:5200, disableOnInteraction:false},
        pagination:{el: el.querySelector('.swiper-pagination'), clickable:true},
        breakpoints:{ 760:{slidesPerView:2}, 1080:{slidesPerView:3} }
      });
    });
    document.querySelectorAll('.hero-swiper').forEach(el=>{
      new Swiper(el, {
        loop:true, effect:'fade', fadeEffect:{crossFade:true},
        autoplay:{delay:5000, disableOnInteraction:false}, speed:1200,
        pagination:{el: el.querySelector('.swiper-pagination'), clickable:true}
      });
    });
  }

  /* ---- smooth-scroll same-page anchors with nav offset already via scroll-margin-top ---- */
})();
