import { $, $$ } from './dom';

const nav = $('#nav');
const burger = $('#burger');
const menu = $('#menu');

// Fondo del menú al hacer scroll
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

// Menú móvil
function setMenu(open: boolean) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (event) => event.key === 'Escape' && setMenu(false));

menu.addEventListener('click', (event) => {
  const link = (event.target as Element).closest('a');
  if (!link) return;
  setMenu(false);
  $$('a', menu).forEach((other) => other.classList.toggle('active', other === link));
});
