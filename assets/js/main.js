{
  // Modo claro / oscuro
  const root = document.documentElement;
  const btn = document.getElementById('theme');
  const paint = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    btn.querySelector('span').textContent = btn.dataset[next];
  };
  if (!root.dataset.theme) root.dataset.theme = 'light';
  btn.hidden = false;
  paint();
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    paint();
  });

  // Rompecabezas: las piezas se unen al cargar la página y con el control
  const mix = document.getElementById('mix');
  const pieces = [...document.querySelectorAll('.pc')].map(el => [el, el.dataset.o.split(' ').map(Number)]);
  const draw = t => {
    for (const [el, [x, y, a]] of pieces) {
      el.setAttribute('transform', `translate(${x * (1 - t)} ${y * (1 - t)}) rotate(${a * (1 - t)} 82 56)`);
    }
  };
  let manual = matchMedia('(prefers-reduced-motion: reduce)').matches;
  mix.closest('.ctl').hidden = false;
  mix.value = 100;
  mix.addEventListener('input', () => { manual = true; draw(mix.value / 100); });
  if (!manual) {
    let start;
    const step = now => {
      if (manual) return;
      start ??= now;
      const k = Math.min(1, Math.max(0, (now - start - 450) / 1300));
      const t = 1 - (1 - k) ** 3;
      mix.value = t * 100;
      draw(t);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
