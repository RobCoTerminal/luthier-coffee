/** Paper tags (components/PaperTag.astro) swing when brushed, tapped, or sent a `swing` event. */
type Swing = { direction: number; strength: number };

const DAMPED_SWING = [0, 1, -0.62, 0.38, -0.22, 0.11, 0];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let scrolledAt = -Infinity;
addEventListener(
  'scroll',
  () => {
    scrolledAt = performance.now();
  },
  { passive: true },
);

function setUp(tag: HTMLElement) {
  let swungAt = -Infinity;

  function swing({ direction, strength }: Swing) {
    const now = performance.now();
    if (reducedMotion.matches || now - swungAt < 700) return;
    swungAt = now;
    // Large tags turn less, so the foot of any tag moves 5 px at most.
    const degrees =
      direction * strength * Math.min(1.5, 420 / tag.offsetWidth, 330 / tag.offsetHeight);
    tag.animate(
      DAMPED_SWING.map((share) => ({ rotate: `${(share * degrees).toFixed(3)}deg` })),
      { duration: 1700, easing: 'ease-in-out' },
    );
  }

  tag.addEventListener('swing', (event) => swing((event as CustomEvent<Swing>).detail));

  tag.addEventListener('pointerenter', (event) => {
    // A tag that scrolls under a still pointer isn't being touched.
    const scrolling = performance.now() - scrolledAt < 250;
    if (event.pointerType !== 'mouse' || scrolling) return;
    const { left, right, bottom, width } = tag.getBoundingClientRect();
    // Hold still for a pointer on its way to the button at the foot.
    if (event.clientY > bottom - 110) return;
    const fromSide = event.clientX < left + 24 || event.clientX > right - 24;
    swing({
      direction: event.clientX < left + width / 2 ? -1 : 1,
      strength: fromSide ? 0.9 : 0.45,
    });
  });

  tag.addEventListener('click', (event) => {
    const onControl = (event.target as Element).closest('a, button');
    const selectingText = getSelection()?.isCollapsed === false;
    if (onControl || selectingText) return;
    const { left, width } = tag.getBoundingClientRect();
    swing({ direction: event.clientX < left + width / 2 ? 1 : -1, strength: 0.8 });
  });
}

document.querySelectorAll<HTMLElement>('.paper-tag:not(.paper-tag--laid)').forEach(setUp);
