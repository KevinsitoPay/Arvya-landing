import { $, $$, selectOne } from './dom';
import { plans, periods } from '../data/howItWorks';

// Paso 1: objetivo
selectOne($$('.opt'), 'aria-checked');

// Paso 2: plan
selectOne($$('[data-plan]'), 'aria-selected', (i) => {
  const plan = plans[i];
  $('#vt').textContent = plan.title;
  $('#vs').textContent = plan.meta;
  $$('#rows li>span:not(.ch)').forEach((row, k) => (row.textContent = plan.rows[k]));
});

// Paso 3: progreso
selectOne($$('[data-per]'), 'aria-selected', (i) => {
  const period = periods[i];
  $$('#chart .bar').forEach((bar, k) => bar.style.setProperty('--h', `${period.bars[k]}%`));
  period.stats.forEach((value, k) => ($(`#s${k + 1}`).textContent = value));
});
