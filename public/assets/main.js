{
  // Letter-by-letter greeting
  const h = document.querySelector('.hi');
  if (h) {
    const t = h.textContent;
    h.innerHTML = [...t].map((c, i) =>
      `<span aria-hidden="true" style="animation-delay:${i * 60}ms">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  }

  // Wildflowers along the hills
  const fl = document.getElementById('flowers');
  if (fl) {
    const spots = [[40,368,.9],[92,360,.7],[150,372,1],[230,364,.75],[300,374,.95],[520,372,.9],[580,362,.7],[640,374,1],[700,364,.8],[730,372,.65]];
    fl.innerHTML = spots.map(([x, y, s], i) =>
      `<use href="#fl" transform="translate(${x} ${y}) scale(${s}) rotate(${(i % 3 - 1) * 6})"/>`).join('');
  }

  // Today's date in Ukrainian
  const d = document.getElementById('d');
  if (d) d.textContent = new Date().toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });

  // Random wish
  const out = document.getElementById('wish'), btn = document.getElementById('more');
  if (out && btn) {
    const wishes = [
      'Нехай кожен ранок починається з усмішки.',
      'Більше сонця, кави й приємних новин.',
      'Сміливості для нових мрій.',
      'Тепла людей поруч і спокою в серці.',
      'Нехай усе задумане неодмінно збудеться.',
      'Легких доріг і цікавих пригод.',
      'Багато квітів — і без приводу теж.',
      'Щоб натхнення приходило саме тоді, коли треба.'
    ];
    let last = -1;
    btn.addEventListener('click', () => {
      let i;
      do { i = Math.floor(Math.random() * wishes.length); } while (i === last);
      last = i;
      out.textContent = wishes[i];
      out.classList.remove('fade'); void out.offsetWidth; out.classList.add('fade');
    });
  }
}
