/**
 * Paper tags (components/Etiket.astro) swing from their string: brush past one
 * with the pointer, tap it, or stop the rail it hangs on. Nothing happens
 * under prefers-reduced-motion.
 */
const durgun = matchMedia('(prefers-reduced-motion: reduce)');
// A damped pendulum: each swing about 60 % of the last.
const SALINIM = [0, 1, -0.62, 0.38, -0.22, 0.11, 0];
// Scrolling moves tags under a pointer that isn't moving. That isn't a touch.
let kaydi = -1e4;
addEventListener(
  'scroll',
  () => {
    kaydi = performance.now();
  },
  { passive: true },
);
document.querySelectorAll<HTMLElement>('.etiket').forEach((el) => {
  let son = -1e4;
  const it = (yon: number, guc: number) => {
    if (durgun.matches || performance.now() - son < 700) return;
    son = performance.now();
    // The same push turns a wide or tall tag less than a small one: its foot moves 4–5 px at most.
    const aci = yon * guc * Math.min(1.5, 420 / el.offsetWidth, 330 / el.offsetHeight);
    el.animate(
      SALINIM.map((k) => ({ rotate: `${(k * aci).toFixed(3)}deg` })),
      { duration: 1700, easing: 'ease-in-out' },
    );
  };
  // A rail the tags hang from can swing them too (pages/atolye.astro).
  el.addEventListener('salla', (e) => {
    const { yon, guc } = (e as CustomEvent).detail;
    it(yon, guc);
  });
  if (el.classList.contains('etiket--yerde')) return;
  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || performance.now() - kaydi < 250) return;
    const r = el.getBoundingClientRect();
    if (e.clientY > r.bottom - 110) return; // reaching for the key at the foot: hold still
    const yandan = e.clientX < r.left + 24 || e.clientX > r.right - 24;
    it(e.clientX < r.left + r.width / 2 ? -1 : 1, yandan ? 0.9 : 0.45);
  });
  el.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a, button') || !(getSelection()?.isCollapsed ?? true))
      return; // not a key, not a drag over text
    const r = el.getBoundingClientRect();
    it(e.clientX < r.left + r.width / 2 ? 1 : -1, 0.8);
  });
});

export {};
