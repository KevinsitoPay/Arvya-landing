import { $, $$ } from './dom';

// Columnas plegables solo en celular
const mobile = matchMedia('(max-width:640px)');
const columns = $$<HTMLDetailsElement>('.fcol');

const sync = () => columns.forEach((column) => (column.open = !mobile.matches));
sync();
mobile.addEventListener('change', sync);

columns.forEach((column) => {
  $('summary', column).addEventListener('click', (event) => {
    if (!mobile.matches) event.preventDefault();
  });
});
