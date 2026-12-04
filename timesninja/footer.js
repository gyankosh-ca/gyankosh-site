// On touch screens, a tap on the footer makes the ninja jump (mouse users get it on hover).
(function () {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  let timer = 0;
  footer.addEventListener('touchstart', () => {
    footer.classList.remove('pop');
    void footer.offsetWidth;
    footer.classList.add('pop');
    clearTimeout(timer);
    timer = setTimeout(() => footer.classList.remove('pop'), 900);
  }, { passive: true });
})();
