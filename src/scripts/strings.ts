/** Plucks the strings of components/Strings.astro: each bends where it is caught and rings down. */
type GuitarString = {
  index: number;
  y: number;
  paths: SVGPathElement[];
  pluckedAt: { x: number; time: number };
  amplitude: number;
};
type Point = { x: number; y: number; time: number };

const WIDTH = 1000; // of the viewBox; its height is in CSS pixels
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const straightLine = (y: number) => `M0 ${y}H${WIDTH}`;

/** Two curves that meet flat at the point of the pluck. */
function bentLine(y: number, x: number, offset: number) {
  const peak = (y + offset).toFixed(2);
  const right = WIDTH - (WIDTH - x) * 0.45;
  return `M0 ${y}C${x * 0.45} ${y} ${x * 0.6} ${peak} ${x} ${peak}S${right} ${y} ${WIDTH} ${y}`;
}

/** Thin strings, the lower indexes, move faster and stop sooner. */
function vibration({ index, amplitude, pluckedAt }: GuitarString, now: number) {
  const seconds = (now - pluckedAt.time) / 1000;
  const envelope = amplitude * Math.exp(-seconds * (3.4 - index * 0.28));
  return { envelope, offset: envelope * Math.cos(seconds * (92 - index * 9)) };
}

function setUp(svg: SVGSVGElement) {
  const strings: GuitarString[] = [...svg.querySelectorAll('g')].map((group, index) => ({
    index,
    y: Number(group.dataset.y),
    paths: [...group.querySelectorAll('path')],
    pluckedAt: { x: 0, time: 0 },
    amplitude: 0,
  }));
  let frame = 0;
  let previous: Point | null = null;

  function draw(now: number) {
    for (const string of strings) {
      if (!string.amplitude) continue;
      const { envelope, offset } = vibration(string, now);
      const ringing = Math.abs(envelope) >= 0.15;
      if (!ringing) string.amplitude = 0;
      const line = ringing
        ? bentLine(string.y, string.pluckedAt.x, offset)
        : straightLine(string.y);
      string.paths.forEach((path) => path.setAttribute('d', line));
    }
    frame = strings.some((string) => string.amplitude) ? requestAnimationFrame(draw) : 0;
  }

  function pluck(string: GuitarString, x: number, amplitude: number) {
    if (reducedMotion.matches) return;
    string.pluckedAt = { x: Math.max(60, Math.min(940, x)), time: performance.now() };
    string.amplitude = amplitude;
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function toPoint(event: PointerEvent): Point {
    const box = svg.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * WIDTH,
      y: event.clientY - box.top,
      time: event.timeStamp,
    };
  }

  svg.addEventListener('pointermove', (event) => {
    const point = toPoint(event);
    if (previous) {
      const { y: fromY, time } = previous;
      const travel = point.y - fromY;
      const speed = Math.abs(travel) / Math.max(1, point.time - time);
      const amplitude = Math.sign(travel) * Math.min(5.5, 2 + speed * 3);
      strings
        .filter(({ y }) => (fromY - y) * (point.y - y) < 0)
        .forEach((string) => pluck(string, point.x, amplitude));
    }
    previous = point;
  });
  svg.addEventListener('pointerleave', () => {
    previous = null;
  });
  svg.addEventListener('pointerdown', (event) => {
    const point = toPoint(event);
    const distance = ({ y }: GuitarString) => Math.abs(y - point.y);
    const nearest = strings.reduce((a, b) => (distance(b) < distance(a) ? b : a));
    pluck(nearest, point.x, 5);
    previous = point;
  });

  // One light strum on first sight shows that they can be played.
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      strings.forEach((string) => {
        const delay = 200 + (strings.length - 1 - string.index) * 55;
        setTimeout(() => pluck(string, 300 + string.index * 22, 2.4), delay);
      });
    },
    { threshold: 1 },
  );
  observer.observe(svg);
}

document.querySelectorAll<SVGSVGElement>('.strings svg').forEach(setUp);
