import { $, $$, selectOne } from './dom';

// Lista de ejercicios
const rows = $$('.wrow');
const nextRow = () => rows.find((row) => row.getAttribute('aria-pressed') === 'false');

rows.forEach((row) => {
  row.addEventListener('click', () => row.setAttribute('aria-pressed', String(row.getAttribute('aria-pressed') !== 'true')));
});

$('#startw').addEventListener('click', () => {
  nextRow()?.setAttribute('aria-pressed', 'true');
  $('#startl').textContent = nextRow() ? 'Siguiente ejercicio' : '¡Workout completo!';
});

// Mood check-in y barra de la app
selectOne($$('.ms'), 'aria-checked');
selectOne($$('.wtab'), 'aria-current');
