export const COMPANY = {
  name: 'AQUAWORKS S.R.L.',
  tagline: 'Agua · Minería · Industria',
  description:
    'Soluciones en agua, minería e industria: válvulas, bridas, accesorios HDPE PE100, FFD y servicios de termofusión y electrofusión en Bolivia.',
  catalogName: 'Catálogo Técnico 2026',
  version: 'V01',
} as const;

export const CONTACT = {
  phone: '+59172381963',
  phoneDisplay: '+591 72381963',
  whatsapp: '59172381963',
  email: 'aquaworks.bol@gmail.com',
  location: 'Bolivia · Atención nacional a proyectos',
} as const;

export const SITE = {
  url: 'https://aquaworks.com.bo',
  locale: 'es_BO',
  themeColor: '#0B2545',
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
