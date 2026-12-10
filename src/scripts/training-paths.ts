import { $, $$ } from './dom';
import { trainingPaths } from '../data/trainingPaths';

const stage = $('#tpStage');
const section = stage.closest('.tp')!;
const tabs = $$('.tp-item', stage);
const photos = $$('.tp-im', stage);
const total = trainingPaths.length;
let pending: number;

/** La última palabra del título va en cursiva. */
function paintTitle(title: string) {
  const words = title.split(' ');
  const last = document.createElement('em');
  last.textContent = words.pop()!;
  $('#tp-title').replaceChildren(words.length ? `${words.join(' ')} ` : '', last);
}

function select(index: number) {
  tabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === index)));
  photos.forEach((photo, i) => photo.classList.toggle('on', i === index));
  stage.classList.add('sw');
  section.classList.add('sw');
  clearTimeout(pending);

  pending = window.setTimeout(() => {
    const path = trainingPaths[index];
    paintTitle(path.title);
    $('#tpTag').textContent = path.tag;
    $('#tpDesc').textContent = path.description;
    $('#tpCount').textContent = `0${index + 1} / 0${total}`;
    stage.classList.remove('sw');
    section.classList.remove('sw');
  }, 330);
}

const KEYS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(i));
  tab.addEventListener('keydown', (event) => {
    const step = KEYS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (i + step + total) % total;
    tabs[next].focus();
    select(next);
  });
});
