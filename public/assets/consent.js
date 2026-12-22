// Згода на cookie. Google Analytics завантажується лише після натискання «Дозволити».
// Вибір зберігається в localStorage (uc-consent) на 12 місяців; змінити його можна кнопкою з data-cookie-settings.
{
  const GA_ID = 'G-CSBTYRRCEP';
  const KEY = 'uc-consent';
  const MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  let choice = null; // 'granted' | 'denied' | null — ще не обрано

  const read = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && (s.analytics === 'granted' || s.analytics === 'denied') && Date.now() - s.at < MAX_AGE) return s.analytics;
    } catch {}
    return null;
  };

  const startAnalytics = () => {
    window['ga-disable-' + GA_ID] = false;
    if (window.gtag) { window.gtag('consent', 'update', { analytics_storage: 'granted' }); return; }
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    // Згоду просимо тільки на аналітику, тому рекламне завжди вимкнене
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.append(s);
  };

  const stopAnalytics = () => {
    window['ga-disable-' + GA_ID] = true;
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    // Прибираємо cookie Google Analytics, які вже встигли з'явитися
    const host = location.hostname.split('.');
    const domains = ['', ...host.map((_, i) => '; domain=.' + host.slice(i).join('.'))];
    for (const c of document.cookie.split(';')) {
      const name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  };

  let bar = null, opener = null;
  const fit = () => document.documentElement.style.setProperty('--cc-space', bar ? bar.offsetHeight + 32 + 'px' : '0px');

  const close = () => {
    if (!bar) return;
    bar.remove(); bar = null; fit();
    if (opener) { opener.focus(); opener = null; }
  };

  const showStatus = () => document.querySelectorAll('[data-cookie-status]').forEach((el) => {
    el.textContent = choice === 'granted' ? 'аналітику дозволено' : choice === 'denied' ? 'аналітику вимкнено' : 'ще не обрано, аналітику вимкнено';
  });

  const decide = (value) => {
    choice = value;
    try { localStorage.setItem(KEY, JSON.stringify({ analytics: value, at: Date.now() })); } catch {}
    if (value === 'granted') startAnalytics(); else stopAnalytics();
    showStatus(); close();
  };

  const open = () => {
    if (bar) return;
    bar = document.createElement('section');
    bar.className = 'cc'; bar.tabIndex = -1;
    bar.setAttribute('aria-label', 'Згода на cookie');
    bar.innerHTML = `
      <p><b>Використання файлів cookie</b> За вашою згодою ми використовуємо аналітичні файли cookie, щоб оцінювати відвідуваність і вдосконалювати роботу сайту. Ви можете змінити свій вибір у будь-який час. <a href="/cookie">Докладніше про cookie</a></p>
      <div class="cc-btns"><button type="button" data-v="denied">Відхилити</button><button type="button" data-v="granted">Дозволити</button></div>`;
    bar.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => decide(b.dataset.v)));
    document.body.prepend(bar); fit();
  };

  choice = read();
  if (choice === 'granted') startAnalytics();

  const init = () => {
    showStatus();
    if (!choice) open();
    addEventListener('resize', fit);
    document.querySelectorAll('[data-cookie-settings]').forEach((b) => {
      b.hidden = false;
      b.addEventListener('click', () => { open(); opener = b; bar.focus(); });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}
