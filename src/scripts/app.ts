import { initHeader } from './header';
import { initQuote } from './quote';
import { initCatalog } from './catalog';
import { initServices } from './services';
import { handleGlobalKeydown } from './ui';

function init(): void {
  initHeader();
  initQuote();
  initCatalog();
  initServices();
  document.addEventListener('keydown', handleGlobalKeydown);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
