import { $, $$, reducedMotion } from './dom';

// "Qué encontrarás dentro": tarjeta activa
const track = $('#xtrack');
const cards = $$('.xcard', track);
const dots = $$('#xDots i');
let current = 0;

function show(index: number, scroll = false) {
  current = (index + cards.length) % cards.length;
  cards.forEach((card, i) => card.classList.toggle('on', i === current));
  dots.forEach((dot, i) => dot.classList.toggle('on', i === current));

  if (scroll && track.scrollWidth > track.clientWidth + 4) {
    track.scrollTo({ left: cards[current].offsetLeft - track.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}

$('#xPrev').addEventListener('click', () => show(current - 1, true));
$('#xNext').addEventListener('click', () => show(current + 1, true));
cards.forEach((card, i) => card.addEventListener('mouseenter', () => show(i)));
show(0);
