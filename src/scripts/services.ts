import { SERVICES, SERVICE_FIELDS } from '../data/services';
import { mailtoUrl, whatsappUrl } from '../config';
import { addQuoteItem } from './quote';
import { todayISO } from './ui';

function getFormData(form: HTMLFormElement): FormData {
  return new FormData(form);
}

function buildServiceMessage(form: HTMLFormElement, serviceType: 'termofusion' | 'electrofusion'): string {
  const service = SERVICES[serviceType];
  const data = getFormData(form);
  const lines: string[] = [];

  SERVICE_FIELDS[serviceType].forEach((field) => {
    const value = data.get(field.name);
    if (typeof value === 'string' && value.trim()) {
      lines.push(`• ${field.label}: ${value.trim()}`);
    }
  });

  return [
    'Hola AQUAWORKS S.R.L., solicito cotización para el siguiente servicio:',
    '',
    service.title,
    '',
    ...lines,
    '',
    'Quedo atento a disponibilidad, alcance, plazo y condiciones comerciales.',
  ].join('\n');
}

function buildServiceSummary(form: HTMLFormElement, serviceType: 'termofusion' | 'electrofusion'): string {
  const data = getFormData(form);
  const get = (name: string): string => {
    const value = data.get(name);
    return typeof value === 'string' ? value.trim() : '';
  };

  const parts = [
    SERVICES[serviceType].shortTitle,
    get('diametros'),
    get('cantidad'),
    get('modalidad') || get('tipo'),
    get('ubicacion'),
  ].filter(Boolean);

  return parts.join(' · ').slice(0, 260);
}

export function initServices(): void {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('form[data-service]'));

  forms.forEach((form) => {
    const serviceType = form.dataset.service;
    if (serviceType !== 'termofusion' && serviceType !== 'electrofusion') return;

    const service = SERVICES[serviceType];
    const emailButton = form.querySelector<HTMLButtonElement>('[data-channel="email"]');
    const addButton = form.querySelector<HTMLButtonElement>('[data-add-service]');

    form.querySelectorAll<HTMLInputElement>('input[type="date"]').forEach((input) => {
      input.min = todayISO();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const message = buildServiceMessage(form, serviceType);
      const url = whatsappUrl(message);
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) window.location.href = url;
    });

    emailButton?.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const message = buildServiceMessage(form, serviceType);
      window.location.href = mailtoUrl(`Solicitud de ${service.shortTitle} - Catálogo AQUAWORKS 2026`, message);
    });

    addButton?.addEventListener('click', () => {
      if (!form.reportValidity()) return;

      const summary = buildServiceSummary(form, serviceType);
      addQuoteItem({
        id: `service:${serviceType}`,
        name: service.title,
        option: summary,
        qty: 1,
        kind: 'service',
      });
    });
  });
}
