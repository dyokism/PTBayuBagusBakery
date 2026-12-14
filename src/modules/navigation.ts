export function initNavigation(): void {
  const openBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('menu-close');
  const drawer = document.getElementById('mobile-drawer');

  if (!openBtn || !closeBtn || !drawer) return;

  const setOpen = (isOpen: boolean): void => {
    openBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.classList.toggle('hidden', !isOpen);
    drawer.classList.toggle('flex', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen) {
      closeBtn.focus();
    } else {
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll<HTMLAnchorElement>('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      openBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.add('hidden');
      drawer.classList.remove('flex');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.classList.contains('hidden')) {
      setOpen(false);
    }
  });
}
