{
  // Поява блоків під час прокручування
  const els = document.querySelectorAll('.reveal, .reveal-stagger, .flip-set');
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
}
