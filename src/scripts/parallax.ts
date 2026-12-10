import { $$, reducedMotion } from './dom';

// Parallax con el mouse en los elementos con data-depth
if (!reducedMotion && matchMedia('(hover:hover)').matches) {
  const layers = $$('[data-depth]');

  addEventListener('mousemove', (event) => {
    const x = event.clientX / innerWidth - 0.5;
    const y = event.clientY / innerHeight - 0.5;

    layers.forEach((layer) => {
      const depth = parseFloat(layer.getAttribute('data-depth')!);
      layer.style.transform = `translate(${x * depth * 2}px,${y * depth * 2}px)`;
    });
  });
}
