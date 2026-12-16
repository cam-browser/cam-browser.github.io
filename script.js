// Small enhancements only: the page is complete without this file.

// Reveal sections once as they come into view.
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

// "The glass takes the page's colour": swap the real capture and the glow behind it.
const stage = document.querySelector('.tint__stage');
const layers = document.querySelectorAll('.tint__layer');
const chips = document.querySelectorAll('.tint .picker .chip');
chips.forEach((chip) => chip.addEventListener('click', () => {
  const page = chip.dataset.page;
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
  layers.forEach((layer, i) => layer.classList.toggle('is-on', String(i) === page));
  stage.dataset.page = page;
}));

// "Coming from Arc": swap the real capture and the line under it.
const views = document.querySelectorAll('.see .picker .chip');
views.forEach((chip) => chip.addEventListener('click', () => {
  views.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
  for (const set of ['.see__layer', '.see__say span']) {
    document.querySelectorAll(set).forEach((el, i) => el.classList.toggle('is-on', String(i) === chip.dataset.view));
  }
}));

// "As clear as you want it": the slider fades between two real captures (85% and 0%).
const slider = document.getElementById('opacity');
const readout = document.getElementById('opacity-out');
const clearStage = document.querySelector('.clear__stage');
if (slider) {
  const apply = () => {
    const v = Number(slider.value);
    readout.textContent = v + '%';
    clearStage.style.setProperty('--clear', String(1 - v / 85));
  };
  slider.value = 55;
  slider.addEventListener('input', apply);
  apply();
}

// Copy a command.
document.querySelectorAll('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
  const text = document.getElementById(btn.dataset.copy).textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = 'Copied';
    setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
  } catch (e) {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById(btn.dataset.copy));
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
  }
}));

// The agent recording plays only while it is on screen, and can be paused.
document.querySelectorAll('[data-loop]').forEach((el) => {
  const btn = el.querySelector('[data-loop-toggle]');
  const video = el.querySelector('video');
  const s = { seen: false, held: matchMedia('(prefers-reduced-motion: reduce)').matches };
  const sync = () => {
    const run = s.seen && !s.held;
    el.classList.toggle('is-running', run);
    if (run) video.play().catch(() => {}); else video.pause();
    btn.textContent = s.held ? 'Play' : 'Pause';
  };
  btn.addEventListener('click', () => { s.held = !s.held; sync(); });
  new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(el);
});
