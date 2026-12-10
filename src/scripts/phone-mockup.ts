import { $, $$, selectOne } from './dom';
import { moods } from '../data/moods';

const thanks = $('#thanks');

selectOne($$('.star'), 'aria-checked', (i) => (thanks.textContent = moods[i].reply));
selectOne($$('.tab'), 'aria-current');
