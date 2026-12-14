const HOLD_DURATION_MS = 5500;

export function initHeroCrossfade(): void {
  const container = document.getElementById('hero-crossfade');
  if (!container) return;

  const slides = Array.from(container.querySelectorAll<HTMLImageElement>('.hero-slide'));
  if (slides.length < 2) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) return;

  let activeIndex = 0;
  let timerId: number | null = null;

  const step = (): void => {
    slides[activeIndex]?.classList.remove('is-active');
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex]?.classList.add('is-active');
  };

  const start = (): void => {
    if (timerId !== null || document.hidden || prefersReduced.matches) return;
    timerId = window.setInterval(step, HOLD_DURATION_MS);
  };

  const stop = (): void => {
    if (timerId === null) return;
    window.clearInterval(timerId);
    timerId = null;
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  prefersReduced.addEventListener('change', (event) => {
    if (event.matches) {
      stop();
    } else {
      start();
    }
  });

  start();
}
