// Thai / English switch of the public pages: ?lang=en in the address, else the last choice, else the browser's language
(() => {
  const root = document.documentElement, q = new URLSearchParams(location.search).get('lang'); let s = null;
  try { s = localStorage.getItem('lang'); } catch {}
  const set = (l) => { root.dataset.lang = l; root.lang = l; for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', String(b.dataset.l === l));
    const t = root.dataset[l === 'en' ? 'titleEn' : 'titleTh']; if (t) document.title = t; dispatchEvent(new Event('lang')); };
  addEventListener('DOMContentLoaded', () => { set(root.dataset.lang);
    for (const b of document.querySelectorAll('.lang button')) b.onclick = () => { try { localStorage.setItem('lang', b.dataset.l); } catch {} set(b.dataset.l); }; });
  root.dataset.lang = ['th', 'en'].includes(q) ? q : ['th', 'en'].includes(s) ? s : /^th/i.test(navigator.language || 'th') ? 'th' : 'en';
})();
