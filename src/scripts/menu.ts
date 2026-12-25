const root = document.documentElement;
const sheet = document.getElementById('mobile-menu')!;
const buttons = document.querySelectorAll<HTMLElement>('[popovertarget="mobile-menu"]');

/** Keeps Tab inside the sheet and stops the page behind it from scrolling. */
function coverPage(covered: boolean) {
  root.classList.toggle('menu-open', covered);
  document
    .querySelectorAll('.skip, .header__bar, main, footer')
    .forEach((element) => element.toggleAttribute('inert', covered));
}

/** Both set-ups return the function that closes the menu. */
function setUpPopover() {
  // Not `toggle`: the menu button must lose `inert` before the popover returns focus to it.
  sheet.addEventListener('beforetoggle', (event) => coverPage(event.newState === 'open'));
  return () => {
    if (sheet.matches(':popover-open')) sheet.hidePopover();
  };
}

/** For Safari before 17, Chrome before 114 and Firefox before 125. */
function setUpFallback() {
  const [menuButton] = buttons;
  const isOpen = () => sheet.classList.contains('is-open');
  const setOpen = (open: boolean) => {
    sheet.classList.toggle('is-open', open);
    coverPage(open);
    (open ? sheet : menuButton).focus({ preventScroll: true });
  };
  const close = () => {
    if (isOpen()) setOpen(false);
  };

  root.classList.add('no-popover');
  buttons.forEach((button) => button.addEventListener('click', () => setOpen(!isOpen())));
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
  return close;
}

const closeMenu = 'popover' in HTMLElement.prototype ? setUpPopover() : setUpFallback();

// The back button restores the page as it was left, so leave it with the menu closed.
addEventListener('pagehide', closeMenu);

matchMedia('(min-width: 56.01rem)').addEventListener('change', ({ matches }) => {
  if (matches) closeMenu();
});

// iOS shows :active on touch only if something listens for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
