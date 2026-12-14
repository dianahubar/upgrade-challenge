{
  // Поява блоків під час прокручування
  const els = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add('in'));

  // Карусель
  const track = document.querySelector('.car-track');
  if (track) {
    const step = () => (track.querySelector('.slide')?.offsetWidth || 300) + 18;
    document.querySelector('[data-car="prev"]').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    document.querySelector('[data-car="next"]').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    const count = document.querySelector('.car-count'), total = track.children.length;
    track.addEventListener('scroll', () => {
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      const i = end ? total : Math.min(total, Math.round(track.scrollLeft / step()) + 1);
      if (count) count.textContent = `${i} / ${total}`;
    }, { passive: true });
  }

  // FAQ: відкрите лише одне питання
  const faq = document.querySelectorAll('.faq details');
  faq.forEach((d) => d.addEventListener('toggle', () => { if (d.open) faq.forEach((o) => o !== d && (o.open = false)); }));

  // «Для кого»: сердечка, які можна позначити (запам'ятовуються в браузері)
  const who = document.querySelector('.who');
  if (who) {
    const cards = [...who.querySelectorAll('.who-card')];
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem('uc-who') || '[]'); } catch {}
    const save = () => { try { localStorage.setItem('uc-who', JSON.stringify(cards.map((c, i) => c.getAttribute('aria-pressed') === 'true' ? i : -1).filter((i) => i >= 0))); } catch {} };
    cards.forEach((c, i) => {
      if (saved.includes(i)) { c.setAttribute('aria-pressed', 'true'); who.classList.add('touched'); }
      c.addEventListener('click', () => {
        c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        who.classList.add('touched'); save();
      });
    });
  }

  // Висувне меню: відкривається бургером, після вибору пункту закривається й плавно веде до блоку
  const burger = document.querySelector('.burger'), menu = document.getElementById('menu'), shade = document.querySelector('.menu-backdrop');
  if (burger && menu) {
    menu.hidden = false; if (shade) shade.hidden = false;
    const hh = () => document.documentElement.style.setProperty('--hh', document.querySelector('.top').offsetHeight + 'px');
    hh(); addEventListener('resize', hh);
    const setOpen = (o) => {
      burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Закрити меню' : 'Меню');
      menu.classList.toggle('open', o); shade?.classList.toggle('open', o);
      document.documentElement.style.overflow = o ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    shade?.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    menu.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const t = document.querySelector(a.getAttribute('href')); if (!t) return;
      e.preventDefault(); setOpen(false);
      const top = t.getBoundingClientRect().top + scrollY - document.querySelector('.top').offsetHeight + 1;
      scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', a.getAttribute('href'));
    });
  }

  // Картки 1-2-3: стартують, коли блок справді на екрані
  const flips = document.querySelector('.flip-set');
  if (flips) {
    if ('IntersectionObserver' in window) {
      const fo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { flips.classList.add('in'); fo.disconnect(); } }, { threshold: 0.55 });
      fo.observe(flips);
    } else flips.classList.add('in');
  }

  // Програма: кожен тиждень розкривається окремо
  document.querySelectorAll('.week-head').forEach((b) => b.addEventListener('click', () => {
    b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  }));

  // Верхня панель з'являється лише після першого екрана (нижче фрази «авторська система…»)
  const top = document.querySelector('.top'), sub = document.querySelector('.hero .sub');
  if (top && sub) {
    const upd = () => {
      const past = sub.getBoundingClientRect().bottom < 0;
      top.classList.toggle('show', past || (menu && menu.classList.contains('open')));
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  // Аналітика: кожна кнопка й пункт меню надсилає окрему подію ui_click у Google Analytics (G-CSBTYRRCEP)
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]'); if (!el) return;
    const sec = el.closest('section[id], header, nav');
    const state = el.tagName === 'SUMMARY' ? String(el.parentElement.open) : (el.getAttribute('aria-expanded') ?? el.getAttribute('aria-pressed'));
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'ui_click', {
      click_id: el.dataset.track,
      click_text: (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 100),
      click_url: el.getAttribute('href') || '',
      click_section: sec ? (sec.id || sec.tagName.toLowerCase()) : '',
      // для перемикачів: стан ПІСЛЯ натискання (true — відкрито/обрано)
      click_state: state === null ? '' : String(state !== 'true')
    });
  }, true);
}
