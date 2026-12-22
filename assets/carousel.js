(() => {
  const track = document.getElementById('track'), place = document.getElementById('place');
  const prev = document.getElementById('prev'), next = document.getElementById('next');
  const slides = [...track.children];
  let at = 0;
  const show = i => {
    at = i;
    const text = (i + 1) + ' of ' + slides.length;
    if (place.textContent !== text) place.textContent = text;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };
  const go = d => {
    const i = Math.max(0, Math.min(slides.length - 1, at + d));
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: still ? 'auto' : 'smooth' });
  };
  track.addEventListener('scroll', () => {
    const x = track.scrollLeft + slides[0].offsetLeft;
    let best = 0;
    slides.forEach((s, i) => { if (Math.abs(s.offsetLeft - x) < Math.abs(slides[best].offsetLeft - x)) best = i; });
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = slides.length - 1;
    show(best);
  }, { passive: true });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  show(0);
})();
