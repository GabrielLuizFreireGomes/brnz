import { reducedMotion } from './motion-preference';
import { createMark } from './plates';

const menu = document.querySelector<HTMLButtonElement>('.toggle')!;
const nav = document.getElementById('studio-nav')!;
function toggle(open: boolean) {
  nav.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggle(!nav.classList.contains('expanded'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) toggle(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('expanded')) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener('focusin', (e) => {
  if (!nav.contains(e.target as Node) && e.target !== menu) toggle(false);
});

const stage = document.querySelector<HTMLElement>('.sculpture')!;
const canvas = stage.querySelector('canvas')!;
const surface = canvas.parentElement!;
let renderer = createMark(canvas);
let start = 0,
  last = 0,
  request = 0,
  visible = false;
let x = 0,
  y = 0,
  mx = 0,
  my = 0,
  scroll = 0,
  amount = 0;
let top = 0,
  height = 1,
  width = 1;
const clamp = (v: number) => Math.min(1, Math.max(-1, v));
function schedule() {
  if (visible && !request && renderer && !document.hidden) request = requestAnimationFrame(draw);
}
function draw(now: number) {
  request = 0;
  if (!renderer || document.hidden || !visible) return;
  if (!start) start = now;
  const dt = Math.min(0.08, (now - last) * 0.001);
  last = now;
  const t = reducedMotion.matches ? 5 : Math.min(4.55, (now - start) / 1000);
  const ease = 1 - Math.exp(-dt * 6.5);
  x += (mx - x) * ease;
  y += (my - y) * ease;
  amount += (scroll - amount) * ease;
  renderer(t, x, y, amount);
  surface.classList.add('ready');
  if (t < 4.55 || Math.abs(x - mx) + Math.abs(y - my) + Math.abs(amount - scroll) > 0.001) schedule();
}
function reset() {
  mx = my = 0;
  if (reducedMotion.matches) {
    start = -5000;
    x = y = amount = scroll = 0;
  }
  schedule();
}
function move() {
  if (reducedMotion.matches || !visible) return;
  scroll = Math.min(1, scrollY / (height + top));
  schedule();
}
stage.addEventListener('pointermove', (e) => {
  if (reducedMotion.matches) return;
  mx = clamp((2 * e.clientX) / width - 1);
  my = clamp((2 * (e.pageY - top)) / height - 1);
  schedule();
});
stage.addEventListener('pointerleave', reset);
stage.addEventListener('pointercancel', reset);
document.addEventListener('visibilitychange', schedule);
window.addEventListener('scroll', move, { passive: true });
reducedMotion.addEventListener('change', reset);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  move();
  schedule();
}).observe(stage);
new ResizeObserver(([entry]) => {
  const box = entry.contentRect;
  width = innerWidth;
  top = stage.offsetTop;
  height = stage.offsetHeight;
  const scale = Math.min(devicePixelRatio, 2, 1920 / Math.max(1, box.width));
  canvas.width = Math.round(box.width * scale);
  canvas.height = Math.round(box.height * scale);
  schedule();
}).observe(surface);
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  renderer = undefined;
  surface.classList.remove('ready');
});
canvas.addEventListener('webglcontextrestored', () => {
  renderer = createMark(canvas);
  schedule();
});
