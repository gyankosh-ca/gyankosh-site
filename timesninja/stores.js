// Store links live in /timesninja.config.json. An empty URL hides its badge.
fetch('/timesninja.config.json', { credentials: 'omit' })
  .then((r) => r.json())
  .then((cfg) => {
    document.querySelectorAll('a[data-store]').forEach((a) => {
      const url = String(cfg[a.dataset.store] || '').trim();
      if (/^https:\/\//.test(url)) { a.href = url; a.hidden = false; }
    });
    document.querySelectorAll('.badges').forEach((g) => { g.hidden = !g.querySelector('a:not([hidden])'); });
  })
  .catch(() => {});
