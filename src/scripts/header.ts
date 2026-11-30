export function initHeader(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const header = toggle.closest('header');
  let open = false;

  const setOpen = (next: boolean, restoreFocus = false): void => {
    if (open === next) return;
    open = next;
    menu.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');

    if (open) {
      window.setTimeout(() => {
        if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
      }, 40);
    } else if (restoreFocus) {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => setOpen(!open));

  menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (!open || !(event.target instanceof Node) || !header) return;
    if (!header.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false, true);
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 1280px)');
  const handleDesktopChange = (event: MediaQueryListEvent): void => {
    if (event.matches) setOpen(false);
  };

  desktopQuery.addEventListener('change', handleDesktopChange);
}
