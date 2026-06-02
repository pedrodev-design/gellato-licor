document.addEventListener('DOMContentLoaded', () => {

  /* ── INITIAL STATES (Prevent flashes behind preloader) ── */
  gsap.set(['.hero-pistache-l', '.hero-pistache-r'], { scale: 0.85, opacity: 0 });
  gsap.set('#heroBottle', { y: 150, opacity: 0 });
  gsap.set('.hero-corner, .hero-vertical-tag', { opacity: 0 });
  gsap.set('#heroBtm', { opacity: 0 });

  const pre = document.getElementById('preloader');

  /* ── PRELOADER ANIMATION ── */
  const preContent = document.querySelector('.pre-content');
  const preBar = document.getElementById('preBar');
  const preCount = document.getElementById('preCount');

  // Revela o conteúdo do preloader suavemente
  gsap.to(preContent, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' });

  // Cria um objeto de progresso
  let progress = { val: 0 };
  
  // Simula o carregamento rápido até 85% para dar resposta imediata
  const tlLoader = gsap.timeline();
  tlLoader.to(progress, {
    val: 85,
    duration: 1.5,
    ease: 'power1.inOut',
    onUpdate: () => {
      if(preCount) preCount.textContent = Math.round(progress.val) + '%';
      if(preBar) preBar.style.width = progress.val + '%';
    }
  });

  window.addEventListener('load', () => {
    // Quando a janela e os assets (imagens/fontes) de fato carregarem, completa para 100%
    gsap.to(progress, {
      val: 100,
      duration: 0.8,
      ease: 'power2.out',
      onUpdate: () => {
        if(preCount) preCount.textContent = Math.round(progress.val) + '%';
        if(preBar) preBar.style.width = progress.val + '%';
      },
      onComplete: () => {
        // Esconde o preloader de forma luxuosa
        gsap.to(pre, { 
          opacity: 0, 
          duration: 0.8, 
          delay: 0.3,
          ease: 'power2.inOut',
          onComplete: () => { 
            if(pre) pre.style.display = 'none'; 
            boot(); 
          } 
        });
      }
    });
  });

  /* ── NAV ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });

  /* ── MOBILE MENU ── */
  const burger = document.getElementById('burger');
  const mobMenu = document.getElementById('mob-menu');
  const mobClose = document.getElementById('mobClose');
  const openMenu = () => {
    mobMenu.classList.add('open');
    const sp = burger.querySelectorAll('span');
    gsap.to(sp[0], { rotation: 45, y: 6, duration: .3 });
    gsap.to(sp[1], { rotation: -45, y: -6, duration: .3 });
  };
  const closeMenu = () => {
    mobMenu.classList.remove('open');
    gsap.to(burger.querySelectorAll('span'), { rotation: 0, y: 0, duration: .3 });
  };
  burger?.addEventListener('click', () => mobMenu.classList.contains('open') ? closeMenu() : openMenu());
  mobClose?.addEventListener('click', closeMenu);
  mobMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  function boot() {
    gsap.registerPlugin(ScrollTrigger);

    /* ── LENIS ── */
    const lenis = new Lenis({ duration: 1.3, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    /* Smooth anchor scroll */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const tgt = document.querySelector(a.getAttribute('href'));
        if (tgt) { e.preventDefault(); lenis.scrollTo(tgt, { offset: -80, duration: 1.4 }); }
      });
    });

    /* ── HERO ENTRANCE ── */
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // 1. Pistaches aparecem primeiro
    tl.to(['.hero-pistache-l', '.hero-pistache-r'], { scale: 1, opacity: 1, duration: 1.4, stagger: .15, ease: 'power3.out' }, 0.2)
    // 2. Texto de fundo (GELLATO PISTACHE) aparece
      .to(['#hw1', '#hw2'], { y: '0%', duration: 1.2, stagger: .15, ease: 'power4.out' }, 0.6)
    // 3. Garrafa sobe e aparece
      .to('#heroBottle', { y: 0, opacity: 1, duration: 1.6, ease: 'power3.out' }, 1.1)
    // 4. UI Components finalizam
      .to(['.hero-vertical-tag', '.hero-corner'], { opacity: 0.55, duration: 1, stagger: .08 }, 1.5)
      .to('#heroBtm', { opacity: 1, duration: 1, ease: 'power3.out' }, 1.7);

    /* ── HERO BOTTLE PARALLAX (Animar o Stage para não conflitar com a garrafa) ── */
    gsap.to('.hero-bottle-stage', {
      y: -100, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
    });

    /* ── HERO WATERMARK PARALLAX ── */
    gsap.to('.hero-headline', {
      yPercent: 15, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });

    /* ── REVEAL UP (exclui .sb-item que têm animação própria) ── */
    document.querySelectorAll('.reveal-up:not(.sb-item)').forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    /* ── REVEAL MASK ── */
    document.querySelectorAll('.reveal-mask').forEach(el => {
      gsap.to(el, {
        clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    /* ── SPLIT TYPE headings ── */
    document.querySelectorAll('.h-xl').forEach(el => {
      if (el.dataset.split) return; el.dataset.split = '1';
      const st = new SplitType(el, { types: 'lines' });
      gsap.from(st.lines, {
        yPercent: 100, opacity: 0, stagger: .1, duration: .85, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    /* ── COUNTERS ── */
    document.querySelectorAll('[data-count]').forEach(el => {
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to({ v: 0 }, {
          v: +el.dataset.count, duration: 1.8, ease: 'power2.out',
          onUpdate() { el.textContent = Math.round(this.targets()[0].v); }
        })
      });
    });

    /* ── STATS BAR — animação própria sem conflito ── */
    gsap.fromTo('.sb-item',
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, stagger: .12, duration: .75, ease: 'power3.out',
        scrollTrigger: { trigger: '.stats-bar', start: 'top 88%', toggleActions: 'play none none none' }
      }
    );

    /* ── EXPERIÊNCIA cards — stagger correto ── */
    gsap.fromTo('.se-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, stagger: .12, duration: .85, ease: 'power3.out',
        scrollTrigger: { trigger: '.se-grid', start: 'top 85%', toggleActions: 'play none none none' }
      }
    );

    /* ── HORIZONTAL GALLERY (drag scroll) ── */
    const galOuter = document.querySelector('.gal-track-outer');
    if (galOuter) {
      let isDown = false, startX, scrollLeft;
      galOuter.addEventListener('mousedown', e => { isDown = true; galOuter.classList.add('is-dragging'); startX = e.pageX - galOuter.offsetLeft; scrollLeft = galOuter.scrollLeft; });
      galOuter.addEventListener('mouseleave', () => { isDown = false; galOuter.classList.remove('is-dragging'); });
      galOuter.addEventListener('mouseup', () => { isDown = false; galOuter.classList.remove('is-dragging'); });
      galOuter.addEventListener('mousemove', e => { if (!isDown) return; e.preventDefault(); const x = e.pageX - galOuter.offsetLeft; galOuter.scrollLeft = scrollLeft - (x - startX) * 1.4; });
    }

    /* ── FAIXA PARALLAX (seletor correto) ── */
    gsap.to('.faixa img', {
      yPercent: 10, ease: 'none',
      scrollTrigger: { trigger: '.faixa', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
    });

    /* ── PRODUÇÃO parallax (seletor correto) ── */
    gsap.to('.sprod-img img', {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: '.s-prod', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });

    /* ── CONTATO items ── */
    gsap.from('.sc-item', {
      opacity: 0, x: -20, stagger: .1, duration: .7,
      scrollTrigger: { trigger: '.sc-links', start: 'top 88%' }
    });

    /* ── SWIPER ── */
    new Swiper('.dep-swiper', {
      slidesPerView: 1, spaceBetween: 24, loop: true,
      autoplay: { delay: 5500, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: { 680: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
    });

    /* ── CTA halves ── */
    gsap.from('.cta-half', {
      opacity: 0, stagger: .15, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: '.cta-duo', start: 'top 85%' }
    });
  }

});
