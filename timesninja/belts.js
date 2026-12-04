// The ninja pin on the belt path.
// Row scrolls (phones, tablets): the pin follows the scroll from White to Dan 2.
// Row fits (desktop): the pin hops belt to belt in a slow loop while the section is in view,
// and hovering or focusing a belt sends it there.
(function () {
  const scroller = document.querySelector('.belt-scroll');
  const pin = document.querySelector('.belt-pin');
  const items = [...document.querySelectorAll('.belt-path li')];
  if (!scroller || !pin || items.length < 2) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LAST = items.length - 1;
  const centre = (li) => li.offsetLeft + li.offsetWidth / 2;
  const at = (i) => centre(items[i]) - centre(items[0]);
  const overflows = () => scroller.scrollWidth - scroller.clientWidth > 1;

  let x = 0, index = 0, tween = 0, timer = 0, visible = false, hovering = false;
  const place = (nx, y = 0) => { x = nx; pin.style.setProperty('--x', nx.toFixed(1) + 'px'); pin.style.setProperty('--y', y.toFixed(1) + 'px'); };
  const stop = () => { cancelAnimationFrame(tween); clearTimeout(timer); };

  function move(to, ms, arc, done) {
    cancelAnimationFrame(tween);
    if (reduce || ms <= 0) { place(to); if (done) done(); return; }
    const from = x, t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    (function frame(now) {
      const t = Math.min(1, (now - t0) / ms);
      place(from + (to - from) * ease(t), -Math.sin(Math.PI * t) * arc);
      if (t < 1) tween = requestAnimationFrame(frame); else if (done) done();
    })(t0);
  }

  // Desktop loop: hop to the next belt, pause, repeat; from Dan 2 slide back to White.
  function step() {
    if (!visible || hovering || overflows() || reduce) return;
    if (index < LAST) { index += 1; move(at(index), 450, 10, () => { timer = setTimeout(step, index === LAST ? 1600 : 750); }); }
    else { index = 0; move(0, 1400, 0, () => { timer = setTimeout(step, 1200); }); }
  }
  const resume = (delay) => { stop(); if (visible && !hovering && !overflows()) timer = setTimeout(step, delay); };

  items.forEach((li, i) => {
    const go = () => { if (overflows()) return; hovering = true; stop(); index = i; move(at(i), 380, 8); };
    li.addEventListener('mouseenter', go);
    li.addEventListener('focusin', go);
  });
  const leave = () => { hovering = false; resume(1500); };
  scroller.addEventListener('mouseleave', leave);
  scroller.addEventListener('focusout', (e) => { if (!scroller.contains(e.relatedTarget)) leave(); });

  // Phones and tablets: follow the row's scroll.
  function follow() {
    if (!overflows()) return;
    const room = scroller.scrollWidth - scroller.clientWidth;
    place(at(LAST) * Math.min(1, Math.max(0, scroller.scrollLeft / room)));
  }
  scroller.addEventListener('scroll', () => requestAnimationFrame(follow), { passive: true });
  addEventListener('resize', () => { if (overflows()) { stop(); follow(); } else { place(at(index)); resume(800); } });

  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible) resume(600); else stop();
  }, { threshold: 0.5 }).observe(scroller);
})();
