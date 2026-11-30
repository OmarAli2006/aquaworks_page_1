export type ToastTone = 'success' | 'error' | 'info';

interface DialogController {
  id: string;
  container: HTMLElement;
  close: () => void;
}

const dialogStack: DialogController[] = [];
let bodyLockCount = 0;
let previousBodyOverflow = '';
let previousBodyPaddingRight = '';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function clampQty(value: unknown): number {
  const parsed = Math.floor(Number(value));
  if (!Number.isFinite(parsed)) return 1;
  return Math.min(9999, Math.max(1, parsed));
}

export function todayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function showToast(message: string, tone: ToastTone = 'success'): void {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const styles: Record<ToastTone, { wrapper: string; icon: string; svg: string }> = {
    success: {
      wrapper: 'border-emerald-200 bg-white',
      icon: 'bg-emerald-100 text-emerald-700',
      svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>',
    },
    error: {
      wrapper: 'border-red-200 bg-white',
      icon: 'bg-red-100 text-red-700',
      svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86l-8.47 14.14A2 2 0 003.53 21h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path>',
    },
    info: {
      wrapper: 'border-hydro-600/20 bg-white',
      icon: 'bg-hydro-100 text-hydro-600',
      svg: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>',
    },
  };

  const style = styles[tone];
  const toast = document.createElement('div');
  toast.className = `pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-xl animate-slide-up ${style.wrapper}`;
  toast.setAttribute('role', 'status');

  const icon = document.createElement('span');
  icon.className = `mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${style.icon}`;
  icon.innerHTML = `<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">${style.svg}</svg>`;

  const text = document.createElement('p');
  text.className = 'flex-1 text-xs leading-relaxed font-medium text-navy-900';
  text.textContent = message;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'shrink-0 rounded-lg p-1 text-steel-400 transition-colors hover:bg-steel-100 hover:text-navy-900';
  close.setAttribute('aria-label', 'Cerrar notificación');
  close.innerHTML = '<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>';
  close.addEventListener('click', () => toast.remove());

  toast.append(icon, text, close);
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    window.setTimeout(() => toast.remove(), 220);
  }, 4200);
}

function lockBodyScroll(): void {
  if (bodyLockCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
    previousBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
  bodyLockCount += 1;
}

function unlockBodyScroll(): void {
  bodyLockCount = Math.max(0, bodyLockCount - 1);
  if (bodyLockCount === 0) {
    document.body.style.overflow = previousBodyOverflow;
    document.body.style.paddingRight = previousBodyPaddingRight;
  }
}

export function pushDialog(controller: DialogController): void {
  if (dialogStack.some((dialog) => dialog.id === controller.id)) return;
  dialogStack.push(controller);
  lockBodyScroll();
}

export function popDialog(id: string): void {
  const index = dialogStack.findIndex((dialog) => dialog.id === id);
  if (index === -1) return;
  dialogStack.splice(index, 1);
  unlockBodyScroll();
}

export function getTopDialog(): DialogController | undefined {
  return dialogStack[dialogStack.length - 1];
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'textarea:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (element) => element.offsetParent !== null || element === document.activeElement,
  );
}

export function handleGlobalKeydown(event: KeyboardEvent): void {
  const top = getTopDialog();
  if (!top) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    top.close();
    return;
  }

  if (event.key !== 'Tab') return;

  const focusable = getFocusable(top.container);
  if (focusable.length === 0) {
    event.preventDefault();
    top.container.focus();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (!active || !top.container.contains(active)) {
    event.preventDefault();
    first.focus();
    return;
  }

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}
