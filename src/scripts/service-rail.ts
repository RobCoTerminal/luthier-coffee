/** The rail of service tags on phones (components/Services.astro). */
const rail = document.querySelector<HTMLElement>('[data-rail]');
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-rail-nav] a')];

const SETTLE_MS = 70;

function initRail(rail: HTMLElement) {
  const tags = [...rail.children] as HTMLElement[];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let lastScroll = 0;
  let velocity = 0;
  let settleTimer = 0;

  const offsetOf = (tag: HTMLElement) => tag.offsetLeft - tags[0].offsetLeft;
  const distanceTo = (tag: HTMLElement) => Math.abs(offsetOf(tag) - rail.scrollLeft);
  const scrollToTag = (tag: HTMLElement, behavior: ScrollBehavior) =>
    rail.scrollTo({ left: offsetOf(tag), behavior });

  function currentIndex() {
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    if (atEnd) return tags.length - 1;
    return tags.reduce(
      (nearest, tag, i) => (distanceTo(tag) < distanceTo(tags[nearest]) ? i : nearest),
      0,
    );
  }

  function markCurrent(current: number) {
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  /** The tags in view swing on (scripts/paper-tags.ts) when the rail stops. */
  function swing(current: number) {
    const detail = { direction: velocity > 0 ? -1 : 1, strength: 0.9 };
    for (const tag of tags.slice(current, current + 2)) {
      tag.dispatchEvent(new CustomEvent('swing', { detail }));
    }
    velocity = 0;
  }

  rail.addEventListener(
    'scroll',
    () => {
      velocity = rail.scrollLeft - lastScroll || velocity;
      lastScroll = rail.scrollLeft;
      const current = currentIndex();
      markCurrent(current);
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => swing(current), SETTLE_MS);
    },
    { passive: true },
  );

  links.forEach((link, i) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToTag(tags[i], reducedMotion.matches ? 'auto' : 'smooth');
      // Screen readers carry on from the focused tag.
      tags[i].tabIndex = -1;
      tags[i].focus({ preventScroll: true });
    });
  });

  // Snapping pulls the rail back when Tab reaches a link on the next tag, so bring the whole tag in.
  rail.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement;
    const tag = tags.find((candidate) => candidate.contains(target));
    const scrollable = rail.scrollWidth > rail.clientWidth;
    if (tag && scrollable && target.matches(':focus-visible')) scrollToTag(tag, 'auto');
  });
}

if (rail && links.length) initRail(rail);
