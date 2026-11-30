import { CATALOG_PRODUCTS, type Product } from '../data/catalog';
import { whatsappUrl } from '../config';
import { addQuoteItem } from './quote';
import { clampQty, normalizeText, popDialog, pushDialog } from './ui';

const productsById = new Map(CATALOG_PRODUCTS.map((product) => [product.id, product]));

export function initCatalog(): void {
  const search = document.querySelector<HTMLInputElement>('[data-search-input]');
  const dnFilter = document.querySelector<HTMLSelectElement>('[data-dn-filter]');
  const grid = document.querySelector<HTMLElement>('[data-products-grid]');
  const counter = document.querySelector<HTMLElement>('#results-counter');
  const noResults = document.querySelector<HTMLElement>('[data-no-results]');
  const clearSearch = document.querySelector<HTMLButtonElement>('[data-clear-search]');
  const clearFilters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-clear-filters]'));
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('button[data-category]'));

  if (!search || !dnFilter || !grid || !counter || !noResults) return;

  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-product-card]'));
  const total = cards.length;
  let activeCategory = 'all';

  const setTabState = (tab: HTMLButtonElement, active: boolean): void => {
    tab.setAttribute('aria-pressed', String(active));
    tab.classList.toggle('bg-navy-900', active);
    tab.classList.toggle('text-white', active);
    tab.classList.toggle('shadow-sm', active);
    tab.classList.toggle('bg-steel-100', !active);
    tab.classList.toggle('text-steel-700', !active);
    tab.classList.toggle('hover:bg-steel-200', !active);

    const count = tab.querySelector<HTMLElement>('span');
    if (count) {
      count.classList.toggle('text-blue-200', active);
      count.classList.toggle('text-steel-500', !active);
    }
  };

  const setActiveCategory = (category: string): void => {
    activeCategory = category;
    tabs.forEach((tab) => setTabState(tab, tab.dataset.category === category));
  };

  const applyFilters = (): void => {
    const query = normalizeText(search.value);
    const dn = dnFilter.value;
    let visible = 0;

    cards.forEach((card) => {
      const categoryMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
      const dnMatch = !dn || (card.dataset.dn ?? '').split(/\s+/).includes(dn);
      const searchMatch = !query || (card.dataset.search ?? '').includes(query);
      const matches = categoryMatch && dnMatch && searchMatch;

      card.hidden = !matches;
      if (matches) visible += 1;
    });

    if (visible === total) {
      counter.textContent = `Mostrando ${total} productos técnicos`;
    } else {
      counter.textContent = `Mostrando ${visible} de ${total} productos`;
    }

    noResults.hidden = visible !== 0;
    clearSearch?.classList.toggle('hidden', search.value.length === 0);
  };

  setActiveCategory('all');
  applyFilters();

  search.addEventListener('input', applyFilters);
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && search.value) {
      search.value = '';
      applyFilters();
    }
  });

  dnFilter.addEventListener('change', applyFilters);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setActiveCategory(tab.dataset.category ?? 'all');
      applyFilters();
    });
  });

  clearSearch?.addEventListener('click', () => {
    search.value = '';
    search.focus();
    applyFilters();
  });

  clearFilters.forEach((button) => {
    button.addEventListener('click', () => {
      search.value = '';
      dnFilter.value = '';
      setActiveCategory('all');
      applyFilters();
      search.focus();
    });
  });

  grid.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const addButton = target.closest<HTMLElement>('[data-add-card]');
    if (addButton) {
      const card = addButton.closest<HTMLElement>('[data-product-card]');
      const product = card?.dataset.productId ? productsById.get(card.dataset.productId) : undefined;
      if (!card || !product) return;

      const option = card.querySelector<HTMLSelectElement>('[data-option-select]')?.value ?? product.options[0] ?? '';
      const qty = clampQty(card.querySelector<HTMLInputElement>('[data-qty-input]')?.value ?? 1);
      addQuoteItem({ id: product.id, name: product.name, option, qty, kind: 'product' });
      return;
    }

    const openButton = target.closest<HTMLElement>('[data-open-spec]');
    if (openButton?.dataset.openSpec) {
      openSpecModal(openButton.dataset.openSpec);
    }
  });

  const modal = document.querySelector<HTMLElement>('[data-spec-modal]');
  const modalPanel = modal?.querySelector<HTMLElement>('[data-modal-panel]');
  const modalBackdrop = modal?.querySelector<HTMLElement>('[data-modal-backdrop]');
  const modalClose = modal?.querySelector<HTMLButtonElement>('[data-modal-close]');
  const modalTitle = modal?.querySelector<HTMLElement>('#modal-title');
  const modalCode = modal?.querySelector<HTMLElement>('#modal-code');
  const modalCategory = modal?.querySelector<HTMLElement>('#modal-category');
  const modalSvg = modal?.querySelector<HTMLElement>('[data-modal-svg]');
  const modalDescription = modal?.querySelector<HTMLElement>('[data-modal-description]');
  const modalMaterial = modal?.querySelector<HTMLElement>('[data-modal-material]');
  const modalPressure = modal?.querySelector<HTMLElement>('[data-modal-pressure]');
  const modalRange = modal?.querySelector<HTMLElement>('[data-modal-range]');
  const modalNorms = modal?.querySelector<HTMLElement>('[data-modal-norms]');
  const modalTableHead = modal?.querySelector<HTMLElement>('[data-modal-table-head]');
  const modalTableBody = modal?.querySelector<HTMLElement>('[data-modal-table-body]');
  const modalSelect = modal?.querySelector<HTMLSelectElement>('[data-modal-select]');
  const modalQty = modal?.querySelector<HTMLInputElement>('[data-modal-qty]');
  const modalAdd = modal?.querySelector<HTMLButtonElement>('[data-modal-add]');
  const modalWhatsapp = modal?.querySelector<HTMLAnchorElement>('[data-modal-whatsapp]');

  if (
    !modal ||
    !modalPanel ||
    !modalBackdrop ||
    !modalClose ||
    !modalTitle ||
    !modalCode ||
    !modalCategory ||
    !modalSvg ||
    !modalDescription ||
    !modalMaterial ||
    !modalPressure ||
    !modalRange ||
    !modalNorms ||
    !modalTableHead ||
    !modalTableBody ||
    !modalSelect ||
    !modalQty ||
    !modalAdd ||
    !modalWhatsapp
  ) {
    return;
  }

  const refs = {
    modal,
    panel: modalPanel,
    backdrop: modalBackdrop,
    close: modalClose,
    title: modalTitle,
    code: modalCode,
    category: modalCategory,
    svg: modalSvg,
    description: modalDescription,
    material: modalMaterial,
    pressure: modalPressure,
    range: modalRange,
    norms: modalNorms,
    tableHead: modalTableHead,
    tableBody: modalTableBody,
    select: modalSelect,
    qty: modalQty,
    add: modalAdd,
    whatsapp: modalWhatsapp,
  };

  refs.modal.setAttribute('inert', '');
  let currentProduct: Product | undefined;
  let modalOpen = false;
  let lastFocused: HTMLElement | null = null;

  const closeSpecModal = (): void => {
    if (!modalOpen) return;
    modalOpen = false;
    refs.modal.classList.add('hidden');
    refs.modal.setAttribute('aria-hidden', 'true');
    refs.modal.setAttribute('inert', '');
    popDialog('spec-modal');
    if (lastFocused?.isConnected) lastFocused.focus();
    lastFocused = null;
    currentProduct = undefined;
  };

  const addFromModal = (): void => {
    if (!currentProduct) return;
    const option = refs.select.value || currentProduct.options[0] || '';
    const qty = clampQty(refs.qty.value);
    addQuoteItem({ id: currentProduct.id, name: currentProduct.name, option, qty, kind: 'product' });
  };

  function openSpecModal(productId: string): void {
    if (modalOpen) return;
    const product = productsById.get(productId);
    if (!product) return;

    currentProduct = product;
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalOpen = true;

    refs.title.textContent = product.name;
    refs.code.textContent = `CÓD. ${product.id}`;
    refs.category.textContent = product.categoryName;
    refs.description.textContent = product.fullDesc;
    refs.material.textContent = product.material;
    refs.pressure.textContent = product.pressure;
    refs.range.textContent = product.dnRangeText;

    refs.norms.replaceChildren();
    product.norms.forEach((norm) => {
      const item = document.createElement('li');
      item.textContent = `• ${norm}`;
      refs.norms.appendChild(item);
    });

    refs.tableHead.replaceChildren();
    product.tableHeaders.forEach((header) => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.className = 'px-3 py-2 font-mono text-[10px] font-semibold whitespace-nowrap';
      th.textContent = header;
      refs.tableHead.appendChild(th);
    });

    refs.tableBody.replaceChildren();
    product.tableRows.forEach((row) => {
      const tr = document.createElement('tr');
      row.forEach((cell, index) => {
        const td = document.createElement('td');
        td.className = index === 0 ? 'px-3 py-2 font-semibold whitespace-nowrap text-navy-900' : 'px-3 py-2 whitespace-nowrap text-steel-600';
        td.textContent = cell;
        tr.appendChild(td);
      });
      refs.tableBody.appendChild(tr);
    });

    refs.select.replaceChildren();
    product.options.forEach((option) => {
      const optionElement = document.createElement('option');
      optionElement.value = option;
      optionElement.textContent = option;
      refs.select.appendChild(optionElement);
    });
    refs.qty.value = '1';

    const card = cards.find((item) => item.dataset.productId === product.id);
    const sourceSvg = card?.querySelector<HTMLElement>('[data-product-svg]');
    if (sourceSvg) {
      refs.svg.innerHTML = sourceSvg.innerHTML;
    } else {
      refs.svg.replaceChildren();
    }

    refs.whatsapp.href = whatsappUrl(
      `Hola AQUAWORKS S.R.L., deseo consultar disponibilidad y precio de: ${product.name} (CÓD. ${product.id}).`,
    );

    refs.modal.classList.remove('hidden');
    refs.modal.setAttribute('aria-hidden', 'false');
    refs.modal.removeAttribute('inert');
    refs.panel.scrollTop = 0;
    pushDialog({ id: 'spec-modal', container: refs.panel, close: closeSpecModal });

    window.setTimeout(() => {
      if (modalOpen) refs.close.focus();
    }, 60);
  }

  refs.close.addEventListener('click', closeSpecModal);
  refs.backdrop.addEventListener('click', closeSpecModal);
  refs.add.addEventListener('click', addFromModal);
  refs.qty.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addFromModal();
    }
  });
}
