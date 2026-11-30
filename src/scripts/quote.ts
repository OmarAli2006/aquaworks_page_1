import { mailtoUrl, whatsappUrl } from '../config';
import { clampQty, popDialog, pushDialog, showToast } from './ui';

export interface QuoteItem {
  id: string;
  name: string;
  option: string;
  qty: number;
  kind: 'product' | 'service';
}

interface QuoteElements {
  drawer: HTMLElement;
  panel: HTMLElement;
  backdrop: HTMLElement;
  itemsContainer: HTMLElement;
  empty: HTMLElement;
  footer: HTMLElement;
  summary: HTMLElement;
  badge: HTMLElement;
  drawerCount: HTMLElement;
  whatsapp: HTMLAnchorElement;
  email: HTMLAnchorElement;
  copy: HTMLButtonElement;
  clear: HTMLButtonElement;
  template: HTMLTemplateElement;
}

const STORAGE_KEY = 'aquaworks_quote_v1';
const MAX_ITEMS = 100;

let items: QuoteItem[] = [];
let elements: QuoteElements | null = null;
let isOpen = false;
let lastFocused: HTMLElement | null = null;
let closeTimer: number | undefined;

function isQuoteItem(value: unknown): value is QuoteItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.option === 'string' &&
    (typeof item.qty === 'number' || typeof item.qty === 'string') &&
    (item.kind === undefined || item.kind === 'product' || item.kind === 'service')
  );
}

function loadQuote(): QuoteItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(isQuoteItem)
      .slice(0, MAX_ITEMS)
      .map((item): QuoteItem => ({
        id: item.id.slice(0, 80),
        name: item.name.slice(0, 180),
        option: item.option.slice(0, 260),
        qty: clampQty(item.qty),
        kind: item.kind === 'service' ? 'service' : 'product',
      }))
      .filter((item) => item.id && item.name);
  } catch {
    return [];
  }
}

function saveQuote(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    showToast('No se pudo guardar la cotización en este navegador.', 'error');
  }
}

function buildQuoteMessage(): string {
  if (items.length === 0) {
    return 'Hola AQUAWORKS S.R.L., deseo solicitar información y cotización del Catálogo 2026.';
  }

  const lines = items.map((item, index) => {
    const detail = item.option ? ` — ${item.option}` : '';
    return `${index + 1}. ${item.name}${detail} — Cantidad: ${item.qty}`;
  });

  return [
    'Hola AQUAWORKS S.R.L., deseo solicitar cotización de los siguientes ítems del Catálogo 2026:',
    '',
    ...lines,
    '',
    'Quedo atento a disponibilidad, precio unitario, plazo de entrega y condiciones de pago.',
  ].join('\n');
}

function renderQuote(): void {
  if (!elements) return;

  const units = items.reduce((total, item) => total + item.qty, 0);
  const unitLabel = units === 1 ? 'unidad' : 'unidades';
  const itemLabel = items.length === 1 ? 'ítem' : 'ítems';

  elements.badge.textContent = String(units);
  elements.badge.setAttribute('aria-label', `${units} ${unitLabel} en la lista de cotización`);
  elements.drawerCount.textContent = String(units);

  elements.empty.hidden = items.length > 0;
  elements.footer.hidden = items.length === 0;
  elements.summary.textContent = items.length > 0 ? `${items.length} ${itemLabel} · ${units} ${unitLabel}` : '';

  elements.itemsContainer.replaceChildren();
  items.forEach((item, index) => {
    const fragment = elements?.template.content.cloneNode(true);
    if (!(fragment instanceof DocumentFragment)) return;
    const row = fragment.firstElementChild;
    if (!(row instanceof HTMLElement)) return;

    row.dataset.index = String(index);
    const name = row.querySelector<HTMLElement>('[data-item-name]');
    const option = row.querySelector<HTMLElement>('[data-item-option]');
    const qty = row.querySelector<HTMLInputElement>('[data-item-qty]');
    const remove = row.querySelector<HTMLButtonElement>('[data-item-remove]');

    if (name) name.textContent = item.name;
    if (option) option.textContent = item.option || 'Medida a confirmar';
    if (qty) qty.value = String(item.qty);
    if (remove) remove.setAttribute('aria-label', `Quitar ${item.name}`);

    elements?.itemsContainer.appendChild(row);
  });

  const message = buildQuoteMessage();
  elements.whatsapp.href = whatsappUrl(message);
  elements.email.href = mailtoUrl('Solicitud de cotización - Catálogo AQUAWORKS 2026', message);
}

function openQuoteDrawer(): void {
  if (!elements || isOpen) return;

  isOpen = true;
  lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  if (closeTimer) {
    window.clearTimeout(closeTimer);
    closeTimer = undefined;
  }

  renderQuote();
  elements.drawer.classList.remove('hidden');
  elements.drawer.setAttribute('aria-hidden', 'false');
  elements.drawer.removeAttribute('inert');

  window.requestAnimationFrame(() => {
    if (!isOpen || !elements) return;
    elements.panel.classList.remove('translate-x-full');
    elements.panel.classList.add('translate-x-0');
  });

  pushDialog({ id: 'quote-drawer', container: elements.panel, close: closeQuoteDrawer });

  window.setTimeout(() => {
    if (!isOpen || !elements) return;
    const closeButton = elements.drawer.querySelector<HTMLButtonElement>('[data-drawer-close]');
    closeButton?.focus();
  }, 60);
}

function closeQuoteDrawer(): void {
  if (!elements || !isOpen) return;

  isOpen = false;
  elements.panel.classList.add('translate-x-full');
  elements.panel.classList.remove('translate-x-0');
  elements.drawer.setAttribute('aria-hidden', 'true');
  popDialog('quote-drawer');

  if (lastFocused?.isConnected) lastFocused.focus();
  lastFocused = null;

  closeTimer = window.setTimeout(() => {
    if (isOpen || !elements) return;
    elements.drawer.classList.add('hidden');
    elements.drawer.setAttribute('inert', '');
  }, 320);
}

export function addQuoteItem(item: Omit<QuoteItem, 'qty'> & { qty?: number }): boolean {
  const name = item.name.trim().slice(0, 180);
  const id = item.id.trim().slice(0, 80);
  const option = item.option.trim().slice(0, 260);
  if (!id || !name) return false;

  const qty = clampQty(item.qty ?? 1);
  const kind: QuoteItem['kind'] = item.kind === 'service' ? 'service' : 'product';
  const existing = items.find((entry) => entry.id === id && entry.option === option && entry.kind === kind);

  if (existing) {
    existing.qty = clampQty(existing.qty + qty);
  } else {
    if (items.length >= MAX_ITEMS) {
      showToast('La lista alcanzó el máximo de 100 ítems.', 'error');
      return false;
    }
    items.push({ id, name, option, qty, kind });
  }

  saveQuote();
  renderQuote();
  showToast(`${name} agregado a la cotización (${qty} ${qty === 1 ? 'unidad' : 'unidades'}).`);
  return true;
}

function updateQty(index: number, value: unknown): void {
  if (!items[index]) return;
  const next = clampQty(value);
  if (next === items[index].qty) {
    renderQuote();
    return;
  }
  items[index].qty = next;
  saveQuote();
  renderQuote();
}

function removeItem(index: number): void {
  const removed = items[index];
  if (!removed) return;
  items.splice(index, 1);
  saveQuote();
  renderQuote();
  showToast(`${removed.name} eliminado de la cotización.`, 'info');
}

async function copyQuote(): Promise<void> {
  if (items.length === 0) {
    showToast('Agregue al menos un producto o servicio para copiar.', 'info');
    return;
  }

  const message = buildQuoteMessage();

  try {
    await navigator.clipboard.writeText(message);
    showToast('Cotización copiada al portapapeles.', 'success');
    return;
  } catch {
    // Fallback para navegadores sin Clipboard API o sin permisos.
  }

  const textarea = document.createElement('textarea');
  textarea.value = message;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  textarea.remove();

  showToast(
    copied ? 'Cotización copiada al portapapeles.' : 'No se pudo copiar. Seleccione el texto manualmente.',
    copied ? 'success' : 'error',
  );
}

function clearQuote(): void {
  if (items.length === 0) return;
  if (!window.confirm('¿Vaciar todos los ítems de la cotización?')) return;

  items = [];
  saveQuote();
  renderQuote();
  showToast('Lista de cotización vaciada.', 'info');
}

export function initQuote(): void {
  const drawer = document.querySelector<HTMLElement>('[data-quote-drawer]');
  const panel = drawer?.querySelector<HTMLElement>('[data-drawer-panel]');
  const backdrop = drawer?.querySelector<HTMLElement>('[data-drawer-backdrop]');
  const itemsContainer = drawer?.querySelector<HTMLElement>('[data-quote-items]');
  const empty = drawer?.querySelector<HTMLElement>('[data-quote-empty]');
  const footer = drawer?.querySelector<HTMLElement>('[data-quote-footer]');
  const summary = drawer?.querySelector<HTMLElement>('[data-quote-summary]');
  const drawerCount = drawer?.querySelector<HTMLElement>('[data-drawer-count]');
  const whatsapp = drawer?.querySelector<HTMLAnchorElement>('[data-quote-whatsapp]');
  const email = drawer?.querySelector<HTMLAnchorElement>('[data-quote-email]');
  const copy = drawer?.querySelector<HTMLButtonElement>('[data-quote-copy]');
  const clear = drawer?.querySelector<HTMLButtonElement>('[data-quote-clear]');
  const template = document.querySelector<HTMLTemplateElement>('#quote-item-template');
  const badge = document.querySelector<HTMLElement>('#quote-badge');

  if (
    !drawer ||
    !panel ||
    !backdrop ||
    !itemsContainer ||
    !empty ||
    !footer ||
    !summary ||
    !drawerCount ||
    !whatsapp ||
    !email ||
    !copy ||
    !clear ||
    !template ||
    !badge
  ) {
    return;
  }

  elements = {
    drawer,
    panel,
    backdrop,
    itemsContainer,
    empty,
    footer,
    summary,
    badge,
    drawerCount,
    whatsapp,
    email,
    copy,
    clear,
    template,
  };

  drawer.setAttribute('inert', '');
  items = loadQuote();
  renderQuote();

  document.querySelectorAll<HTMLElement>('[data-quote-open]').forEach((button) => {
    button.addEventListener('click', openQuoteDrawer);
  });

  drawer.querySelectorAll<HTMLElement>('[data-drawer-close]').forEach((button) => {
    button.addEventListener('click', closeQuoteDrawer);
  });

  drawer.querySelectorAll<HTMLElement>('[data-drawer-explore]').forEach((button) => {
    button.addEventListener('click', () => {
      closeQuoteDrawer();
      window.setTimeout(() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' }), 120);
    });
  });

  backdrop.addEventListener('click', closeQuoteDrawer);

  itemsContainer.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.closest<HTMLElement>('[data-item-remove], [data-item-increase], [data-item-decrease]');
    if (!action) return;

    const row = action.closest<HTMLElement>('[data-quote-item]');
    const index = Number(row?.dataset.index);
    if (!Number.isInteger(index) || !items[index]) return;

    if (action.hasAttribute('data-item-remove')) {
      removeItem(index);
    } else if (action.hasAttribute('data-item-increase')) {
      updateQty(index, items[index].qty + 1);
    } else {
      updateQty(index, items[index].qty - 1);
    }
  });

  itemsContainer.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.matches('[data-item-qty]')) return;
    const row = target.closest<HTMLElement>('[data-quote-item]');
    const index = Number(row?.dataset.index);
    if (!Number.isInteger(index) || !items[index]) return;
    updateQty(index, target.value);
  });

  copy.addEventListener('click', () => {
    void copyQuote();
  });

  clear.addEventListener('click', clearQuote);

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    items = loadQuote();
    renderQuote();
  });
}
