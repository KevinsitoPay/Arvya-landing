import { $, $$ } from './dom';

// Acordeón: solo una pregunta abierta
const items = $$('.qi');

items.forEach((item) => {
  $('button', item).addEventListener('click', () => {
    const open = !item.classList.contains('open');
    items.forEach((other) => {
      other.classList.remove('open');
      $('button', other).setAttribute('aria-expanded', 'false');
    });
    if (!open) return;
    item.classList.add('open');
    $('button', item).setAttribute('aria-expanded', 'true');
  });
});

// Newsletter (todavía no envía a ningún servidor)
$<HTMLFormElement>('#newsForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = $<HTMLInputElement>('#newsMail');
  const message = $('#newsMsg');

  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value.trim())) {
    message.textContent = '¡Gracias! Te avisaremos de las novedades.';
    input.value = '';
  } else {
    message.textContent = 'Escribe un correo válido.';
    input.focus();
  }
});
