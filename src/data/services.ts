export type ServiceType = 'termofusion' | 'electrofusion';

export interface ServiceDefinition {
  type: ServiceType;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  norms: string;
  scope: string[];
  bannerClass: string;
}

export const SERVICES: Record<ServiceType, ServiceDefinition> = {
  termofusion: {
    type: 'termofusion',
    code: 'SERVICIO S-01',
    title: 'Servicio de Soldadura por Termofusión a Tope (HDPE / PPR)',
    shortTitle: 'Termofusión a Tope',
    description:
      'Unión monolítica de alta resistencia para líneas de conducción de agua, relaves mineros, impulsión y redes matrices.',
    norms: 'ISO 21307 · DVS 2207-1 (PE) · DVS 2207-11 (PPR)',
    scope: [
      'Tuberías y accesorios PE100 desde DN 40 mm hasta DN 800 mm en clases SDR 7.4 (PN25), SDR 11 (PN16) y SDR 17 (PN10). Para diámetros mayores se coordina equipo especializado.',
      'Registro estricto de presión de arrastre, temperatura de placa calefactora, tiempo de calentamiento, cambio y enfriamiento bajo norma DVS 2207-1 (PE) o DVS 2207-11 (PPR).',
      'Máquinas hidráulicas de 4 mordazas (series M160 a M500 y superiores), refrentadores eléctricos y acompañamiento en pruebas hidrostáticas.',
    ],
    bannerClass: 'from-navy-900 to-navy-800',
  },
  electrofusion: {
    type: 'electrofusion',
    code: 'SERVICIO S-02',
    title: 'Servicio de Soldadura por Electrofusión (HDPE)',
    shortTitle: 'Electrofusión',
    description:
      'Uniones electrosoldables de máxima precisión para derivaciones, reparaciones críticas, espacios confinados y redes presurizadas.',
    norms: 'ISO 4427-3 · PIN 4.7 mm · IWELD',
    scope: [
      'Instalación de acoples, codos, tees, portabridas y silletas de electrofusión desde DN 20 mm hasta DN 1000 mm (10–16 Bar).',
      'Procesadores inteligentes IWELD con escáner óptico de código de barras, compensación térmica automática y conectores estándar de 4.7 mm.',
      'Raspado mecánico uniforme de la capa oxidada, limpieza con alcohol isopropílico, alineación con prensa y verificación de testigos visuales de fusión.',
    ],
    bannerClass: 'from-hydro-600 to-navy-800',
  },
};

export const SERVICE_FIELDS: Record<ServiceType, Array<{ name: string; label: string }>> = {
  termofusion: [
    { name: 'empresa', label: 'Empresa / Contacto' },
    { name: 'telefono', label: 'Teléfono / WhatsApp' },
    { name: 'ubicacion', label: 'Ubicación / Depto.' },
    { name: 'modalidad', label: 'Modalidad' },
    { name: 'diametros', label: 'Diámetros (DN)' },
    { name: 'sdr', label: 'SDR / Presión' },
    { name: 'cantidad', label: 'Juntas / Metros estimados' },
    { name: 'fecha', label: 'Fecha estimada' },
    { name: 'obs', label: 'Observaciones' },
  ],
  electrofusion: [
    { name: 'empresa', label: 'Empresa / Contacto' },
    { name: 'telefono', label: 'Teléfono / WhatsApp' },
    { name: 'ubicacion', label: 'Ubicación / Obra' },
    { name: 'tipo', label: 'Tipo de trabajo' },
    { name: 'diametros', label: 'Diámetros (DN)' },
    { name: 'cantidad', label: 'Cantidad de accesorios' },
    { name: 'energia', label: 'Energía en sitio' },
    { name: 'fecha', label: 'Fecha estimada' },
    { name: 'obs', label: 'Notas adicionales' },
  ],
};
