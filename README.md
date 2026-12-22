# Привіт, Діана

Невеликий статичний сайт: `public/` — усі файли сайту.

- `public/index.html` — привітання
- `public/pobazhannia.html` — побажання
- `public/cookie.html` — як сайт використовує cookie
- `public/assets/consent.js` — снекбар згоди; Google Analytics вмикається лише після «Дозволити»
- `public/404.html` — сторінка «не знайдено»

Деплой: `.github/workflows/deploy.yml` публікує папку `public/` у Cloudflare Pages
(проєкт `upgrade-challenge` → https://upgrade-challenge.pages.dev) при push у `main`
або вручну (Actions → Run workflow).

Потрібні секрети репозиторію: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
