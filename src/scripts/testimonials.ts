import { $, $$ } from './dom';
import { testimonials } from '../data/testimonials';

// Marcos fijos: solo cambia el contenido
const bodies = $$('#tcards .tc-body');
const dots = $$('#tDots i');
const total = testimonials.length;
let start = 0;
let busy = false;

function paint() {
  dots.forEach((dot, i) => dot.classList.toggle('on', i === start % dots.length));
  bodies.forEach((body, i) => {
    const item = testimonials[(start + i) % total];
    $('.tc-q', body).textContent = item.quote;
    $('.tc-who b', body).textContent = item.name;
    $('.tc-who span', body).textContent = item.time;
    $<HTMLImageElement>('.tc-av', body).src = item.avatar;
  });
}

function go(step: number) {
  if (busy) return;
  busy = true;
  bodies.forEach((body, i) => {
    body.style.transitionDelay = `${i * 60}ms`;
    body.classList.add('out');
  });
  setTimeout(() => {
    start = (start + step + total) % total;
    paint();
    bodies.forEach((body) => body.classList.remove('out'));
    setTimeout(() => (busy = false), 400);
  }, 380);
}

paint();
$('#tstPrev').addEventListener('click', () => go(-1));
$('#tstNext').addEventListener('click', () => go(1));
