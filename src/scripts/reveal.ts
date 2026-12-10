import { $$ } from './dom';
import { programSections } from '../data/navigation';

const blocks = $$('[data-reveal]');

if ('IntersectionObserver' in window) {
  // Animación de entrada al hacer scroll
  const revealer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealer.unobserve(entry.target);
      }),
    { threshold: 0.18 },
  );
  blocks.forEach((block) => revealer.observe(block));

  // Enlace activo del menú según la sección visible
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const { id } = entry.target;
        const current = programSections.includes(id) ? 'programas' : id;
        $$('#menu a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  $$('main section[id]').forEach((section) => spy.observe(section));
} else {
  blocks.forEach((block) => block.classList.add('in'));
}
