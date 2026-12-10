import { $$, reducedMotion } from './dom';

// Carrusel móvil: contador, rayas y flechas
const carousels = [
  { selector: '#dentro .xtrack', label: 'Mucho más que fitness' },
  { selector: '#como-funciona .cols', label: 'Cómo funciona' },
];

const two = (value: number) => String(value).padStart(2, '0');

const arrow = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;

function setup({ selector, label }: (typeof carousels)[number]) {
  const track = document.querySelector<HTMLElement>(selector);
  if (!track) return;
  const slides = Array.from(track.children) as HTMLElement[];
  const total = slides.length;
  let current = 0;

  slides.forEach((slide, i) => {
    slide.querySelector('.xb')?.insertAdjacentHTML('afterbegin', `<span class="mnum" aria-hidden="true">${two(i + 1)}</span>`);
  });

  const bar = document.createElement('div');
  bar.className = 'mbar';
  bar.innerHTML =
    '<b aria-live="polite"></b>' +
    `<span class="md" aria-hidden="true">${'<i></i>'.repeat(total)}</span>` +
    `<button type="button" aria-label="Anterior · ${label}">${arrow('M19 12H5M11 6l-6 6 6 6')}</button>` +
    `<button type="button" aria-label="Siguiente · ${label}">${arrow('M5 12h14M13 6l6 6-6 6')}</button>`;
  track.before(bar);

  const counter = bar.querySelector('b')!;
  const dots = $$('i', bar);
  const [prev, next] = $$<HTMLButtonElement>('button', bar);

  const position = (i: number) =>
    Math.min(slides[i].offsetLeft - slides[0].offsetLeft, track.scrollWidth - track.clientWidth);

  function paint(i: number) {
    current = i;
    const text = `${two(i + 1)} / ${two(total)}`;
    if (counter.textContent !== text) counter.textContent = text;
    dots.forEach((dot, k) => dot.classList.toggle('on', k === i));
    prev.disabled = i === 0;
    next.disabled = i === total - 1;
  }

  function go(i: number) {
    const target = Math.max(0, Math.min(total - 1, i));
    paint(target);
    track!.scrollTo({ left: position(target), behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));

  let wait: number;
  track.addEventListener(
    'scroll',
    () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        const distance = (i: number) => Math.abs(position(i) - track.scrollLeft);
        paint(slides.reduce((best, _, i) => (distance(i) < distance(best) ? i : best), 0));
      }, 90);
    },
    { passive: true },
  );
  paint(0);
}

carousels.forEach(setup);
