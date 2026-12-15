// Teclado e rolagem de leitura mantêm o comportamento nativo.
import { reducedMotion } from './motion-preference';

type ScrollFn = (y: number) => void;
let scrollFn: ScrollFn = (y) => window.scrollTo({ top: y, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
export const setSectorScroll = (fn: ScrollFn | null) => {
  scrollFn = fn ?? ((y) => window.scrollTo({ top: y, behavior: reducedMotion.matches ? 'auto' : 'smooth' }));
};

// Posição no layout (ignora o deslocamento das animações de entrada).
const topOf = (el: HTMLElement) => {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
};
const go = (y: number) => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollFn(Math.max(0, Math.min(max, y)));
};
export const scrollToElement = (element: HTMLElement) => go(topOf(element) - 20);
