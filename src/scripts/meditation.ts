import { $ } from './dom';

// Reproductor de la meditación (5 minutos, simulado)
const DURATION = 300;
const button = $('#pp');
const iconBox = $('#ppi');
const progress = $('#pbar');
const clock = $('#tnow');

const PLAY = iconBox.innerHTML;
const PAUSE =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';

let seconds = 0;
let timer: number;

function draw() {
  clock.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  progress.style.width = `${(seconds / DURATION) * 100}%`;
}

button.addEventListener('click', () => {
  const playing = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(playing));
  button.setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
  iconBox.innerHTML = playing ? PAUSE : PLAY;

  clearInterval(timer);
  if (!playing) return;
  timer = window.setInterval(() => {
    seconds = (seconds + 1) % (DURATION + 1);
    draw();
  }, 1000);
});
