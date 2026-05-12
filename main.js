/* ============ Site interactions ============ */
(() => {
  // Loader
  window.addEventListener('load', () => {
    setTimeout(() => document.querySelector('.loader')?.classList.add('hidden'), 1200);
  });

  // Scroll progress
  const progress = document.querySelector('.scroll-progress');
  const onScroll = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (progress) progress.style.width = pct + '%';
    document.querySelector('.nav')?.classList.toggle('scrolled', h.scrollTop > 40);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Cursor glow
  const glow = document.querySelector('.cursor-glow');
  if (glow && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.classList.add('active');
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
  }

  // Theme toggle (per-page navigation)
  const themeBtn = document.querySelector('[data-theme-toggle]');
  themeBtn?.addEventListener('click', () => {
    const target = document.body.dataset.page === 'dark' ? '/home.html' : '/dark.html';
    window.location.href = target;
  });

  // Burger
  const burger = document.querySelector('.nav__burger');
  const links = document.querySelector('.nav__links');
  burger?.addEventListener('click', () => links?.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal, .split-char').forEach((el) => io.observe(el));

  // Split char headings
  document.querySelectorAll('[data-split]').forEach((el) => {
    const text = el.textContent || '';
    el.innerHTML = '';
    text.split(' ').forEach((word, i) => {
      const wrap = document.createElement('span');
      wrap.className = 'split-char';
      wrap.style.marginRight = '0.25em';
      const inner = document.createElement('span');
      inner.textContent = word;
      inner.style.transitionDelay = `${i * 0.06}s`;
      wrap.appendChild(inner);
      el.appendChild(wrap);
      io.observe(wrap);
    });
  });

  // FAQ
  document.querySelectorAll('.faq__item').forEach((item) => {
    item.querySelector('.faq__q')?.addEventListener('click', () => item.classList.toggle('open'));
  });

  // Testimonials
  const tests = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.dot');
  let ti = 0;
  const setActive = (i) => {
    tests.forEach((t, k) => t.classList.toggle('active', k === i));
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
    ti = i;
  };
  dots.forEach((d, i) => d.addEventListener('click', () => setActive(i)));
  if (tests.length) setInterval(() => setActive((ti + 1) % tests.length), 5500);

  // Filters + masonry
  const tiles = document.querySelectorAll('.tile');
  document.querySelectorAll('.filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      tiles.forEach((t) => {
        const show = cat === 'all' || t.dataset.cat === cat;
        t.style.display = show ? '' : 'none';
      });
    });
  });

  // Modal
  const modal = document.querySelector('.modal');
  const modalImg = modal?.querySelector('img');
  tiles.forEach((t) => {
    t.addEventListener('click', () => {
      const img = t.querySelector('img');
      if (img && modalImg) { modalImg.src = img.src; modal.classList.add('open'); }
    });
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal__close')) modal.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal?.classList.remove('open'); });

  // Contact form
  document.querySelector('.form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    if (btn) { btn.textContent = 'Sent — We will be in touch'; btn.disabled = true; }
    e.target.reset();
  });
})();
