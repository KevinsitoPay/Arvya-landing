/** Atajos para buscar elementos. */
export const $ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector)!;

export const $$ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Al hacer clic en uno, solo ese queda con el atributo en "true". */
export function selectOne(items: HTMLElement[], attribute: string, onSelect?: (index: number) => void) {
  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      items.forEach((other) => other.setAttribute(attribute, String(other === item)));
      onSelect?.(index);
    });
  });
}
