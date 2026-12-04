// Shows the quick bar when the visitor scrolls back up past the header, hides it on the way down.
(function () {
  const bar = document.querySelector('.quickbar');
  const header = document.querySelector('.site-header');
  if (!bar || !header) return;
  const links = bar.querySelectorAll('a');
  let lastY = scrollY, shown = false, ticking = false;

  function set(on) {
    if (on === shown) return;
    shown = on;
    bar.classList.toggle('show', on);
    bar.setAttribute('aria-hidden', on ? 'false' : 'true');
    links.forEach((a) => (on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
  }

  function update() {
    ticking = false;
    const y = scrollY, past = y > header.offsetTop + header.offsetHeight + 120;
    if (!past) set(false);
    else if (y < lastY - 4) set(true);
    else if (y > lastY + 4) set(false);
    lastY = y;
  }

  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  bar.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
})();
