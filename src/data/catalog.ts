/**
 * Base de datos única del catálogo AQUAWORKS S.R.L. 2026.
 * Fuente: catálogo original de 21 productos, unificado desde la copia funcional.
 *
 * NOTA: las tablas dimensionales se conservan tal como fueron suministradas.
 * Validar medidas H1/H2 de reducciones y perforaciones de bridas contra el
 * fabricante antes de publicar una revisión comercial.
 */

export type CategoryId = 'cat1' | 'cat2' | 'cat3' | 'cat4';

export interface Product {
  id: string;
  category: CategoryId;
  categoryName: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  material: string;
  pressure: string;
  dnRangeText: string;
  dnTags: string[];
  options: string[];
  norms: string[];
  tableHeaders: string[];
  tableRows: string[][];
  svgKey: string;
}

export interface Category {
  id: 'all' | CategoryId;
  label: string;
  shortLabel: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'Todas las Categorías', shortLabel: 'Todas' },
  { id: 'cat1', label: 'Accesorios FFD y Mecánicos', shortLabel: 'FFD y Mecánicos' },
  { id: 'cat2', label: 'HDPE Termofusión PE100', shortLabel: 'HDPE Termofusión' },
  { id: 'cat3', label: 'Bridas, Empaquetaduras y Electrofusión', shortLabel: 'Bridas y Electrofusión' },
  { id: 'cat4', label: 'Equipos de Soldadura HDPE', shortLabel: 'Equipos de Soldadura' },
];

export const CATALOG_PRODUCTS: Product[] = [
      // CATEGORÍA 1: ACCESORIOS DE FFD Y MECÁNICOS
      {
        id: '1.1',
        category: 'cat1',
        categoryName: 'Accesorios FFD y Mecánicos',
        name: 'Válvula Tipo Compuerta',
        shortDesc: 'Cuerpo en hierro dúctil GJS 500-7, cuña revestida en EPDM, epoxi 250 micras.',
        fullDesc: 'Válvula de compuerta resiliente de paso total con cuerpo y tapa en hierro dúctil GJS 500-7, vástago en acero inoxidable 2Cr13 (SS420) y revestimiento epoxi electrostático de 250 micras apto para agua potable.',
        material: 'Cuerpo GJS 500-7 / Cuña EPDM / Vástago SS420',
        pressure: 'PN10 / PN16 (16 Bar - 160 mca)',
        dnRangeText: 'DN 40 mm a 600 mm (1½" a 24")',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['DN 40 mm (1½")', 'DN 50 mm (2")', 'DN 60/65 mm (2½")', 'DN 80 mm (3")', 'DN 100 mm (4")', 'DN 150 mm (6")', 'DN 200 mm (8")', 'DN 250 mm (10")', 'DN 300 mm (12")', 'DN 350 mm (14")', 'DN 400 mm (16")', 'DN 500 mm (20")', 'DN 600 mm (24")'],
        norms: [
          'Bridas conforme a EN 1092-2, doble perforación PN10/PN16',
          'Longitud entre caras conforme a DIN 3202',
          'Pruebas hidrostáticas conforme a EN 1171 y EN 1074',
          'Revestimiento EPDM y polvo epoxi 250 micras apto para agua potable'
        ],
        tableHeaders: ['DN (mm)', 'Pulg.', 'L (mm)', 'H (mm)', 'D (mm)', 'D1 (mm)', 'N° Pernos'],
        tableRows: [
          ['40', '1½"', '140', '220', '150', '110', '4 x Ø19'],
          ['50', '2"', '178', '230', '165', '125', '4 x Ø19'],
          ['60/65', '2½"', '190', '265', '185', '135/145', '4 x Ø19'],
          ['80', '3"', '203', '290', '200', '160', '4 x Ø19'],
          ['100', '4"', '229', '335', '220', '180', '8 x Ø19'],
          ['150', '6"', '267', '415', '285', '240', '8 x Ø23'],
          ['200', '8"', '292', '510', '340', '295', '12 x Ø25'],
          ['250', '10"', '330', '600', '400', '355', '12 x Ø28'],
          ['300', '12"', '356', '690', '455', '410', '12 x Ø28'],
          ['400', '16"', '406', '855', '580', '525', '16 x Ø31'],
          ['500', '20"', '457', '1020', '715', '650', '20 x Ø34'],
          ['600', '24"', '608', '1180', '840', '770', '20 x Ø37']
        ],
        svgKey: 'gateValve'
      },
      {
        id: '1.2',
        category: 'cat1',
        categoryName: 'Accesorios FFD y Mecánicos',
        name: 'Adaptador FFD Bridado Junta Autoblocante para HDPE',
        shortDesc: 'Hierro dúctil EN GJS 400-15 con anillo retenedor dentado en aleación de cobre.',
        fullDesc: 'Adaptador bridado de hierro fundido dúctil diseñado específicamente para transición mecánica anti-tracción hacia tubería HDPE. Incorpora anillo retenedor en aleación de cobre EN 1982 y empaquetadura EPDM EN 681-1.',
        material: 'Hierro dúctil EN GJS 400-15 / Anillo Cobre EN 1982 / EPDM',
        pressure: 'PN10 / PN16 (Máx. 70°C)',
        dnRangeText: 'DN 50 mm a 300 mm (DE 63 a 315 mm)',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315'],
        options: ['DN 50 / DE 63 mm', 'DN 65 / DE 75 mm', 'DN 80 / DE 90 mm', 'DN 100 / DE 110 mm', 'DN 150 / DE 160 mm', 'DN 200 / DE 225 mm', 'DN 250 / DE 250 mm', 'DN 300 / DE 315 mm'],
        norms: [
          'Cuerpo y contrabrida en Hierro Dúctil EN GJS 400-15 (EN 1563)',
          'Anillo retenedor en aleación de cobre EN 1982',
          'Tornillería Dacromet zincado / Acero inoxidable ISO 898-1',
          'Cumple pruebas de presión EN 12266-1 · Temp. máx. 70°C'
        ],
        tableHeaders: ['DN (mm)', 'DE HDPE (mm)', 'D (mm)', 'K (mm)', 'L (mm)', 'Tornillos'],
        tableRows: [
          ['50', '63', '165', '125', '74', 'M16 x 4'],
          ['65', '75', '185', '145', '74', 'M16 x 4'],
          ['80', '90', '200', '160', '76', 'M16 x 8'],
          ['100', '110', '220', '180', '76', 'M16 x 8'],
          ['150', '160', '285', '240', '90', 'M16 x 8'],
          ['200', '225', '340', '295', '110', 'M16 x 8'],
          ['250', '250', '400', '350', '130', 'M20 x 12'],
          ['300', '315', '455', '410', '150', 'M20 x 12']
        ],
        svgKey: 'flangeAdaptorRestrained'
      },
      {
        id: '1.3',
        category: 'cat1',
        categoryName: 'Accesorios FFD y Mecánicos',
        name: 'Unión Universal de FFD con Junta Autoblocante para HDPE',
        shortDesc: 'Acople doble anti-tracción en hierro dúctil EN GJS 400-15 para tuberías HDPE.',
        fullDesc: 'Unión mecánica de doble extremo autoblocante para empalme seguro de tuberías HDPE sin necesidad de soldadura en campo. Resistente a esfuerzos axiales gracias a sus anillos de agarre en aleación de cobre.',
        material: 'Hierro dúctil EN GJS 400-15 / EPDM EN681-1 / Aleación Cobre',
        pressure: 'PN10 / PN16 (Máx. 70°C)',
        dnRangeText: 'DE 63 mm a 315 mm',
        dnTags: ['63', '90', '110', '160', '200', '250', '315'],
        options: ['DE 63 mm', 'DE 75 mm', 'DE 90 mm', 'DE 110 mm', 'DE 160 mm', 'DE 200 mm', 'DE 250 mm', 'DE 315 mm'],
        norms: [
          'Hierro dúctil EN GJS 400-15 (EN 1563)',
          'Empaquetadura EPDM certificada EN 681-1',
          'Cumple normas de presión EN 12266-1 · Temp. máx. 70°C'
        ],
        tableHeaders: ['DE Nominal (mm)', 'L (mm)', 'L1 (mm)', 'D (mm)'],
        tableRows: [
          ['63', '125', '20', '130'],
          ['75', '126', '21', '142'],
          ['90', '128', '21', '160'],
          ['110', '130', '22', '180'],
          ['160', '170', '23.5', '235'],
          ['200', '210', '25', '274'],
          ['250', '240', '25', '328'],
          ['315', '300', '25', '392']
        ],
        svgKey: 'universalCouplingRestrained'
      },
      {
        id: '1.4',
        category: 'cat1',
        categoryName: 'Accesorios FFD y Mecánicos',
        name: 'Adaptador FFD Bridado Universal',
        shortDesc: 'Amplio rango de tolerancia para tuberías PVC, HDPE, Hierro y Acero Galvanizado.',
        fullDesc: 'Adaptador bridado de amplio rango diseñado para conectar tuberías de distintos materiales (PVC, HDPE, FFD, Acero Galvanizado) a válvulas o accesorios bridados con total estanqueidad.',
        material: 'Hierro dúctil EN GJS 400-15 / EPDM EN681-1 / Dacromet',
        pressure: 'PN10 / PN16 (Máx. 70°C)',
        dnRangeText: 'DN 50 mm a 600 mm (Rango 59-79 hasta 600-630 mm)',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['DN 50 (Rango 59-79 mm)', 'DN 65 (Rango 72-85 mm)', 'DN 80 (Rango 88-103 mm)', 'DN 100 (Rango 96-116 mm)', 'DN 150 (Rango 159-182 mm)', 'DN 200 (Rango 218-235 mm)', 'DN 250 (Rango 272-289 mm)', 'DN 300 (Rango 315-332 mm)', 'DN 350 (Rango 340-360 mm)', 'DN 400 (Rango 398-430 mm)', 'DN 450 (Rango 476-500 mm)', 'DN 500 (Rango 500-508 mm)', 'DN 600 (Rango 600-630 mm)'],
        norms: [
          'Cuerpo Hierro Dúctil EN GJS 400-15 (EN 1563)',
          'Empaquetadura cónica EPDM EN 681-1',
          'Cumple normas de presión EN 12266-1 · Temp. máx. 70°C'
        ],
        tableHeaders: ['DN (mm)', 'Rango Tubo (mm)', 'A (mm)', 'D (mm)', 'H (mm)', 'Peso (kg)'],
        tableRows: [
          ['50', '59 - 79', '156', '165', '80', '3.0'],
          ['65', '72 - 85', '174', '190', '80', '3.9'],
          ['80', '88 - 103', '185', '200', '80', '4.8'],
          ['100', '96 - 116', '205', '220', '80', '5.0'],
          ['150', '159 - 182', '280', '285', '80', '7.6'],
          ['200', '218 - 235', '328', '340', '80', '10.6'],
          ['250', '272 - 289', '382', '400', '85', '14.9'],
          ['300', '315 - 332', '430', '455', '85', '17.9'],
          ['400', '398 - 430', '560', '580', '108', '34.0'],
          ['500', '500 - 508', '620', '715', '114', '49.5'],
          ['600', '600 - 630', '725', '840', '114', '60.0']
        ],
        svgKey: 'universalFlangeAdaptor'
      },
      {
        id: '1.5',
        category: 'cat1',
        categoryName: 'Accesorios FFD y Mecánicos',
        name: 'Brida de Acero Zincado',
        shortDesc: 'Brida metálica con recubrimiento anticorrosivo zincado para perforación PN10/PN16.',
        fullDesc: 'Brida plana de acero al carbono con acabado superficial zincado de alta protección contra la corrosión, ideal para acoplamiento con portabridas (Stub End) o tuberías industriales.',
        material: 'Acero al Carbono Zincado',
        pressure: 'PN10 / PN16 (Máx. 70°C)',
        dnRangeText: 'DN 50 mm a 600 mm (2" a 24")',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['DN 50 mm (2")', 'DN 65 mm (2½")', 'DN 80 mm (3")', 'DN 100 mm (4")', 'DN 125 mm (5")', 'DN 150 mm (6")', 'DN 200 mm (8")', 'DN 250 mm (10")', 'DN 300 mm (12")', 'DN 350 mm (14")', 'DN 400 mm (16")', 'DN 450 mm (18")', 'DN 500 mm (20")', 'DN 600 mm (24")'],
        norms: [
          'Perforación estándar PN10 / PN16',
          'Aplicación en conducción de agua, saneamiento e industria',
          'Temperatura máxima de operación 70°C'
        ],
        tableHeaders: ['DN (mm)', 'Pulg.', 'D Exterior (mm)', 'D1 Entre Centros (mm)', 'Presión'],
        tableRows: [
          ['50', '2"', '165', '125', 'PN10 / PN16'],
          ['65', '2½"', '185', '145', 'PN10 / PN16'],
          ['80', '3"', '200', '160', 'PN10 / PN16'],
          ['100', '4"', '220', '180', 'PN10 / PN16'],
          ['125', '5"', '250', '210', 'PN10 / PN16'],
          ['150', '6"', '285', '240', 'PN10 / PN16'],
          ['200', '8"', '340', '295', 'PN10 / PN16'],
          ['250', '10"', '400', '355', 'PN10 / PN16'],
          ['300', '12"', '455', '410', 'PN10 / PN16'],
          ['400', '16"', '580', '525', 'PN10 / PN16'],
          ['500', '20"', '715', '650', 'PN10 / PN16'],
          ['600', '24"', '840', '770', 'PN10 / PN16']
        ],
        svgKey: 'steelFlange'
      },

      // CATEGORÍA 2: ACCESORIOS DE HDPE TERMOFUSIÓN
      {
        id: '2.1',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Stub End - Portabrida HDPE',
        shortDesc: 'Cuello largo en resina PE100 para termofusión a tope y conexión bridada.',
        fullDesc: 'Portabrida (Stub End) fabricado en polietileno de alta densidad PE100 virgen bajo norma ISO 4427-3. Permite realizar uniones desmontables bridadas entre líneas de HDPE y válvulas o equipos metálicos.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11) · PN25 (SDR7.4)',
        dnRangeText: 'DN 32 mm a 800 mm',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 32 mm', 'DN 40 mm', 'DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm', 'DN 710 mm', 'DN 800 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima certificada PE100',
          'Disponible en SDR17 (PN10), SDR11 (PN16) y SDR7.4 (PN25)'
        ],
        tableHeaders: ['DN (mm)', 'L (mm)', 'H (mm)', 'D1 (mm)', 'D (mm)', 'SDR Disponibles'],
        tableRows: [
          ['32', '75', '67', '40', '68', 'SDR17 / SDR11 / SDR7.4'],
          ['50', '88', '76', '56', '80', 'SDR17 / SDR11 / SDR7.4'],
          ['63', '90', '77', '75', '102', 'SDR17 / SDR11 / SDR7.4'],
          ['90', '110', '93', '104', '135', 'SDR17 / SDR11 / SDR7.4'],
          ['110', '120', '102', '124', '155', 'SDR17 / SDR11 / SDR7.4'],
          ['160', '135', '109', '174', '212', 'SDR17 / SDR11 / SDR7.4'],
          ['200', '155', '122', '235', '268', 'SDR17 / SDR11 / SDR7.4'],
          ['250', '160', '128', '285', '320', 'SDR17 / SDR11 / SDR7.4'],
          ['315', '175', '140', '335', '370', 'SDR17 / SDR11 / SDR7.4'],
          ['400', '180', '145', '427', '482', 'SDR17 / SDR11'],
          ['500', '215', '168', '530', '585', 'SDR17 / SDR11 / SDR7.4'],
          ['630', '230', '178', '642', '685', 'SDR17 / SDR11'],
          ['800', '240', '183', '840', '905', 'SDR17 / SDR11 / SDR7.4']
        ],
        svgKey: 'stubEnd'
      },
      {
        id: '2.2',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Codo 90° HDPE',
        shortDesc: 'Codo inyectado/conformado en PE100 para cambios de dirección a 90° por termofusión.',
        fullDesc: 'Codo de 90° de espiga larga en polietileno PE100 para unión mediante termofusión a tope o electrofusión. Excelente resistencia hidráulica y mecánica para redes de agua potable, minería y riego.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11) · PN25 (SDR7.4)',
        dnRangeText: 'DN 32 mm a 800 mm',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 32 mm', 'DN 40 mm', 'DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm', 'DN 710 mm', 'DN 800 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima PE100',
          'Aplicación: Agua potable, minería, riego y saneamiento'
        ],
        tableHeaders: ['DN (mm)', 'L (mm)', 'H Espiga (mm)', 'Presentaciones'],
        tableRows: [
          ['32', '61', '45', 'PN16 / PN25'],
          ['50', '115', '55', 'PN10 / PN16 / PN25'],
          ['63', '132', '63', 'PN10 / PN16 / PN25'],
          ['90', '180', '79', 'PN10 / PN16 / PN25'],
          ['110', '220', '100', 'PN10 / PN16 / PN25'],
          ['160', '270', '100', 'PN10 / PN16 / PN25'],
          ['200', '325', '112', 'PN10 / PN16 / PN25'],
          ['250', '394', '129', 'PN10 / PN16 / PN25'],
          ['315', '480', '150', 'PN10 / PN16 / PN25'],
          ['400', '600', '179', 'PN10 / PN16'],
          ['500', '660', '150', 'PN10 / PN16'],
          ['630', '790', '155', 'PN10 / PN16'],
          ['800', '1005', '180', 'PN10 / PN16']
        ],
        svgKey: 'elbow90'
      },
      {
        id: '2.3',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Tee 90° HDPE',
        shortDesc: 'Derivación en T de bocas iguales en PE100 para termofusión a tope.',
        fullDesc: 'Tee igual a 90° fabricada en polietileno PE100 de alta densidad con espigas largas aptas tanto para termofusión a tope como para acoples de electrofusión.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11) · PN25 (SDR7.4)',
        dnRangeText: 'DN 32 mm a 800 mm',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 32 mm', 'DN 40 mm', 'DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm', 'DN 710 mm', 'DN 800 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima PE100',
          'Aplicación: Agua potable, minería, riego y saneamiento'
        ],
        tableHeaders: ['DN (mm)', 'L (mm)', 'L1 (mm)', 'L2 (mm)', 'H (mm)'],
        tableRows: [
          ['32', '140', '45', '45', '70'],
          ['50', '170', '55', '55', '88'],
          ['63', '203', '63', '63', '104'],
          ['90', '263', '79', '79', '134'],
          ['110', '295', '82', '82', '145'],
          ['160', '365', '98', '98', '188'],
          ['200', '436', '112', '112', '225'],
          ['250', '535', '129', '129', '270'],
          ['315', '640', '150', '150', '323'],
          ['400', '675', '125', '125', '350'],
          ['500', '800', '135', '170', '440'],
          ['630', '970', '150', '160', '485'],
          ['800', '1205', '185', '185', '610']
        ],
        svgKey: 'tee90'
      },
      {
        id: '2.4',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Reducción Concéntrica HDPE',
        shortDesc: 'Transición de diámetro en línea fabricada en PE100 ISO 4427-3.',
        fullDesc: 'Reducción concéntrica en polietileno PE100 con transiciones suaves que minimizan la pérdida de carga hidráulica en cambios de sección de tubería.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11)',
        dnRangeText: 'Desde 50x32 mm hasta 500x450 mm',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500'],
        options: ['50 x 32 mm', '63 x 32 mm', '63 x 50 mm', '75 x 50 mm', '75 x 63 mm', '90 x 63 mm', '90 x 75 mm', '110 x 63 mm', '110 x 75 mm', '110 x 90 mm', '125 x 90 mm', '125 x 110 mm', '160 x 110 mm', '160 x 125 mm', '200 x 110 mm', '200 x 160 mm', '250 x 160 mm', '250 x 200 mm', '315 x 200 mm', '315 x 250 mm', '400 x 250 mm', '400 x 315 mm', '500 x 315 mm', '500 x 400 mm', '500 x 450 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima PE100',
          'Aplicación: Agua potable, riego, saneamiento e industria'
        ],
        tableHeaders: ['DN x dn1 (mm)', 'L (mm)', 'H1 (mm)', 'H2 (mm)'],
        tableRows: [
          ['50 x 32', '115', '55', '45'],
          ['63 x 50', '158', '63', '55'],
          ['90 x 63', '175', '79', '65'],
          ['110 x 90', '185', '89', '79'],
          ['160 x 110', '215', '98', '82'],
          ['200 x 160', '230', '112', '98'],
          ['250 x 200', '230', '90', '97'],
          ['315 x 250', '240', '90', '100'],
          ['400 x 315', '230', '100', '110'],
          ['500 x 400', '275', '100', '110'],
          ['500 x 450', '275', '100', '110']
        ],
        svgKey: 'concentricReducer'
      },
      {
        id: '2.5',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Tee Reducción HDPE',
        shortDesc: 'Derivación lateral reducida en PE100 desde 63x32 mm hasta 630x400 mm.',
        fullDesc: 'Tee reducida en polietileno PE100 para derivaciones secundarias de menor diámetro directamente desde líneas principales de conducción.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11)',
        dnRangeText: 'Desde 63x32 mm hasta 630x400 mm',
        dnTags: ['63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['63 x 32 mm', '63 x 50 mm', '75 x 50 mm', '90 x 63 mm', '110 x 63 mm', '110 x 90 mm', '125 x 90 mm', '160 x 90 mm', '160 x 110 mm', '200 x 110 mm', '200 x 160 mm', '250 x 110 mm', '250 x 160 mm', '250 x 200 mm', '315 x 160 mm', '315 x 200 mm', '315 x 250 mm', '400 x 200 mm', '400 x 315 mm', '500 x 250 mm', '500 x 315 mm', '630 x 315 mm', '630 x 400 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima PE100',
          'Aplicación: Agua potable, minería, riego y saneamiento'
        ],
        tableHeaders: ['DN x dn1 (mm)', 'L (mm)', 'L1 (mm)', 'L2 (mm)', 'H (mm)'],
        tableRows: [
          ['63 x 32', '174', '63', '45', '90'],
          ['63 x 50', '190', '63', '56', '100'],
          ['90 x 63', '240', '79', '63', '115'],
          ['110 x 90', '270', '82', '79', '150'],
          ['160 x 110', '323', '98', '82', '180'],
          ['200 x 110', '350', '112', '82', '198'],
          ['250 x 160', '445', '129', '98', '240'],
          ['315 x 200', '530', '150', '112', '285'],
          ['400 x 250', '640', '179', '129', '350'],
          ['500 x 315', '640', '145', '110', '400'],
          ['630 x 400', '725', '145', '160', '505']
        ],
        svgKey: 'reducingTee'
      },
      {
        id: '2.6',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Codo 45° HDPE',
        shortDesc: 'Curva de deflexión suave a 45° en PE100 para termofusión a tope.',
        fullDesc: 'Codo de 45° en polietileno PE100 para trazados hidráulicos con deflexiones suaves y mínima pérdida por fricción.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11) · PN25 (SDR7.4)',
        dnRangeText: 'DN 50 mm a 800 mm',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm', 'DN 710 mm', 'DN 800 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima PE100',
          'Aplicación: Agua potable, minería, riego y saneamiento'
        ],
        tableHeaders: ['DN (mm)', 'L (mm)', 'H Espiga (mm)', 'Presiones'],
        tableRows: [
          ['50', '150', '55', 'PN10 / PN16 / PN25'],
          ['63', '160', '63', 'PN10 / PN16 / PN25'],
          ['90', '228', '79', 'PN10 / PN16 / PN25'],
          ['110', '265', '100', 'PN10 / PN16 / PN25'],
          ['160', '305', '100', 'PN10 / PN16 / PN25'],
          ['200', '355', '112', 'PN10 / PN16 / PN25'],
          ['250', '420', '129', 'PN10 / PN16 / PN25'],
          ['315', '510', '150', 'PN10 / PN16 / PN25'],
          ['400', '600', '179', 'PN10 / PN16'],
          ['500', '610', '135', 'PN10 / PN16'],
          ['630', '710', '145', 'PN10 / PN16'],
          ['800', '900', '180', 'PN10 / PN16']
        ],
        svgKey: 'elbow45'
      },
      {
        id: '2.7',
        category: 'cat2',
        categoryName: 'HDPE Termofusión PE100',
        name: 'Tapón HDPE',
        shortDesc: 'Tapa final de cierre hermético por termofusión en resina PE100.',
        fullDesc: 'Tapón final semiesférico en polietileno PE100 diseñado para soportar la presión nominal completa de la línea en finales de tramo y pruebas hidrostáticas.',
        material: 'Polietileno PE100 Virgen',
        pressure: 'PN10 (SDR17) · PN16 (SDR11) · PN25 (SDR7.4)',
        dnRangeText: 'DN 50 mm a 800 mm',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm', 'DN 710 mm', 'DN 800 mm'],
        norms: [
          'Norma de fabricación ISO 4427-3',
          'Materia prima PE100',
          'Aplicación: Agua potable, minería, riego y saneamiento'
        ],
        tableHeaders: ['DN (mm)', 'L Total (mm)', 'H Espiga (mm)', 'Presiones'],
        tableRows: [
          ['50', '68', '55', 'PN10 / PN16 / PN25'],
          ['63', '84', '70', 'PN10 / PN16 / PN25'],
          ['90', '93', '84', 'PN10 / PN16 / PN25'],
          ['110', '98', '84', 'PN10 / PN16 / PN25'],
          ['160', '128', '102', 'PN10 / PN16 / PN25'],
          ['200', '142', '112', 'PN10 / PN16 / PN25'],
          ['250', '140', '128', 'PN10 / PN16 / PN25'],
          ['315', '160', '150', 'PN10 / PN16 / PN25'],
          ['400', '130', '100', 'PN10 / PN16'],
          ['500', '140', '115', 'PN10 / PN16'],
          ['630', '150', '115', 'PN10 / PN16'],
          ['800', '160', '125', 'PN16']
        ],
        svgKey: 'endCap'
      },

      // CATEGORÍA 3: BRIDAS, EMPAQUETADURAS Y ELECTROFUSIÓN
      {
        id: '3.1',
        category: 'cat3',
        categoryName: 'Bridas, Empaquetaduras y Electrofusión',
        name: 'Brida de Acero con Revestimiento PP',
        shortDesc: 'Alma de acero estructural encapsulada en Polipropileno anticorrosivo.',
        fullDesc: 'Brida loca de alta resistencia mecánica con núcleo interno de acero y revestimiento integral en polipropileno (PP). Ideal para minería, ambientes corrosivos y acoplamiento con Stub End HDPE.',
        material: 'Alma de Acero + Revestimiento Polipropileno (PP)',
        pressure: 'PN10 / PN16 / PN25 / PN40',
        dnRangeText: 'DN 50 mm a 630 mm',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm'],
        norms: [
          'Norma de fabricación DIN EN 1092-1 / DIN 2501',
          'Alma de acero con revestimiento integral de Polipropileno',
          'Aplicación: Agua potable, minería, riego, saneamiento e industria'
        ],
        tableHeaders: ['DN (mm)', 'D (mm)', 'K (mm)', 'B Int. (mm)', 'h (mm)', 'Pernos (n x d)'],
        tableRows: [
          ['50', '150', '98', '63', '16', '4 x Ø20'],
          ['63', '165', '121', '78', '20', '4 x Ø20'],
          ['90', '200', '152', '108', '22', '8 x Ø20'],
          ['110', '230', '191', '128', '22', '8 x Ø20'],
          ['160', '286', '241', '178', '26', '8 x Ø23'],
          ['200', '345', '298', '235', '28', '8 x Ø23'],
          ['250', '410', '362', '288', '30', '12 x Ø26'],
          ['315', '485', '432', '345', '35', '12 x Ø26'],
          ['400', '600', '540', '430', '40', '16 x Ø30'],
          ['500', '700', '635', '533', '45', '20 x Ø32'],
          ['630', '820', '749', '645', '50', '20 x Ø35']
        ],
        svgKey: 'ppSteelFlange'
      },
      {
        id: '3.2',
        category: 'cat3',
        categoryName: 'Bridas, Empaquetaduras y Electrofusión',
        name: 'Empaquetadura EPDM',
        shortDesc: 'Junta elastomérica de estanqueidad para bridas, rango térmico -45°C a 150°C.',
        fullDesc: 'Empaquetadura plana/perfilada fabricada en caucho Etileno Propileno Dieno tipo M (EPDM) para sellado hermético de uniones bridadas en agua potable, minería e industria.',
        material: 'Etileno Propileno Dieno tipo M (EPDM)',
        pressure: '10 Bar - 25 Bar (PN10 / PN16 / PN25)',
        dnRangeText: 'DN 50 mm a 800 mm',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm', 'DN 700 mm', 'DN 800 mm'],
        norms: [
          'Normas de fabricación ASTM D-1418 y ASTM D-2240',
          'Temperatura de trabajo: -45°C a 150°C',
          'Presión de trabajo: 10 bar a 25 bar'
        ],
        tableHeaders: ['DN (mm)', 'PN10', 'PN16', 'PN25', 'Rango Térmico'],
        tableRows: [
          ['50 - 90', 'Disponible', 'Disponible', 'Disponible', '-45°C a 150°C'],
          ['110 - 200', 'Disponible', 'Disponible', 'Disponible', '-45°C a 150°C'],
          ['225 - 315', 'Disponible', 'Disponible', 'Disponible', '-45°C a 150°C'],
          ['355 - 500', 'Disponible', 'Disponible', 'Disponible', '-45°C a 150°C'],
          ['560 - 800', 'Disponible', 'Disponible', 'Consultar', '-45°C a 150°C']
        ],
        svgKey: 'epdmGasket'
      },
      {
        id: '3.3',
        category: 'cat3',
        categoryName: 'Bridas, Empaquetaduras y Electrofusión',
        name: 'Acople Electrofusión',
        shortDesc: 'Manguito electrosoldable PE100 con pines de 4.7 mm e indicadores de fusión.',
        fullDesc: 'Acople de electrofusión fabricado en PE100 con resistencia eléctrica embebida de alta precisión, terminales de 4.7 mm y código de barras para parametrización automática en máquinas IWELD.',
        material: 'Polietileno PE100 + Resistencia Cobre',
        pressure: '10 - 16 Bar (100 - 160 mca)',
        dnRangeText: 'DN 25 mm a 800 mm',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['DN 25 mm', 'DN 32 mm', 'DN 40 mm', 'DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 180 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 630 mm', 'DN 710 mm', 'DN 800 mm'],
        norms: [
          'Aplicable a tubería DN ISO 4427',
          'Terminales de conexión estándar 4.7 mm',
          'Presión nominal 10 - 16 Bar (100 - 160 mca)'
        ],
        tableHeaders: ['DN (mm)', 'D Exterior (mm)', 'L Total (mm)', 'Terminal'],
        tableRows: [
          ['25', '35', '80', '4.7 mm'],
          ['32', '42', '87', '4.7 mm'],
          ['50', '62', '105', '4.7 mm'],
          ['63', '77', '110', '4.7 mm'],
          ['90', '107', '127', '4.7 mm'],
          ['110', '135', '142', '4.7 mm'],
          ['160', '190', '167', '4.7 mm'],
          ['200', '237', '190', '4.7 mm'],
          ['250', '297', '210', '4.7 mm'],
          ['315', '373', '250', '4.7 mm'],
          ['400', '473', '275', '4.7 mm'],
          ['500', '590', '300', '4.7 mm'],
          ['630', '742', '360', '4.7 mm'],
          ['800', '898', '450', '4.7 mm']
        ],
        svgKey: 'efCoupler'
      },
      {
        id: '3.4',
        category: 'cat3',
        categoryName: 'Bridas, Empaquetaduras y Electrofusión',
        name: 'Portabrida Electrofusión',
        shortDesc: 'Stub End electrosoldable con pin 4.7 mm para montaje rápido en zanja.',
        fullDesc: 'Portabrida (Stub End) con campana de electrofusión integrada en PE100, ideal para reparaciones o instalaciones en espacios reducidos donde no ingresa una máquina de termofusión a tope.',
        material: 'Polietileno PE100',
        pressure: '10 - 16 Bar (100 - 160 mca)',
        dnRangeText: 'DN 50 mm a 630 mm',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 280 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 450 mm', 'DN 500 mm', 'DN 560 mm', 'DN 630 mm'],
        norms: [
          'Aplicable a tubería DN ISO 4427',
          'Terminales de conexión 4.7 mm',
          'Presión nominal 10 - 16 Bar (100 - 160 mca)'
        ],
        tableHeaders: ['DN (mm)', 'D1 Valona (mm)', 'D2 Cuerpo (mm)', 'L1 (mm)', 'L Total (mm)'],
        tableRows: [
          ['50', '82', '60', '20', '75'],
          ['63', '90', '76', '20', '75'],
          ['90', '132', '107', '25', '85'],
          ['110', '160', '134', '25', '105'],
          ['160', '225', '192', '30', '120'],
          ['200', '275', '237', '35', '130'],
          ['250', '327', '297', '35', '150'],
          ['315', '430', '361', '40', '160'],
          ['400', '510', '455', '40', '150'],
          ['500', '615', '555', '50', '180'],
          ['630', '750', '688', '60', '220']
        ],
        svgKey: 'efFlangeAdaptor'
      },
      {
        id: '3.5',
        category: 'cat3',
        categoryName: 'Bridas, Empaquetaduras y Electrofusión',
        name: 'Codo 90° Electrofusión',
        shortDesc: 'Codo electrosoldable PE100 de doble campana con terminales 4.7 mm.',
        fullDesc: 'Codo de 90° de electrofusión en PE100 para cambios de dirección de alta confiabilidad sin requerir alineador hidráulico en zanja.',
        material: 'Polietileno PE100',
        pressure: '10 - 16 Bar (100 - 160 mca)',
        dnRangeText: 'DN 32 mm a 630 mm',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630'],
        options: ['DN 32 mm', 'DN 40 mm', 'DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 500 mm', 'DN 630 mm'],
        norms: [
          'Aplicable a tubería DN ISO 4427',
          'Terminales de conexión 4.7 mm',
          'Presión nominal 10 - 16 Bar (100 - 160 mca)'
        ],
        tableHeaders: ['DN (mm)', 'D (mm)', 'L1 (mm)', 'L2 (mm)', 'L Total (mm)'],
        tableRows: [
          ['32', '45', '60', '40', '85'],
          ['50', '62', '80', '49', '111'],
          ['63', '77', '95', '58', '135'],
          ['90', '107', '105', '52', '159'],
          ['110', '135', '115', '48', '183'],
          ['160', '190', '160', '65', '255'],
          ['200', '237', '195', '78', '315'],
          ['250', '297', '230', '83', '380'],
          ['315', '373', '285', '102', '475'],
          ['400', '473', '340', '120', '584'],
          ['500', '590', '400', '130', '675'],
          ['630', '700', '500', '150', '855']
        ],
        svgKey: 'efElbow90'
      },
      {
        id: '3.6',
        category: 'cat3',
        categoryName: 'Bridas, Empaquetaduras y Electrofusión',
        name: 'Tee 90° Electrofusión',
        shortDesc: 'Derivación en T electrosoldable PE100 con pines 4.7 mm.',
        fullDesc: 'Tee a 90° de electrofusión en PE100 para derivaciones rápidas y seguras en redes presurizadas de agua potable, riego y minería.',
        material: 'Polietileno PE100',
        pressure: '10 - 16 Bar (100 - 160 mca)',
        dnRangeText: 'DN 32 mm a 500 mm',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500'],
        options: ['DN 32 mm', 'DN 40 mm', 'DN 50 mm', 'DN 63 mm', 'DN 75 mm', 'DN 90 mm', 'DN 110 mm', 'DN 125 mm', 'DN 140 mm', 'DN 160 mm', 'DN 200 mm', 'DN 225 mm', 'DN 250 mm', 'DN 315 mm', 'DN 355 mm', 'DN 400 mm', 'DN 500 mm'],
        norms: [
          'Aplicable a tubería DN ISO 4427',
          'Terminales de conexión 4.7 mm',
          'Presión nominal 10 - 16 Bar (100 - 160 mca)'
        ],
        tableHeaders: ['DN (mm)', 'D1 (mm)', 'D2 (mm)', 'L1 (mm)', 'L Total (mm)'],
        tableRows: [
          ['32', '42', '32', '47', '110'],
          ['50', '62', '50.3', '75', '145'],
          ['63', '77', '63.3', '75', '165'],
          ['90', '107', '90.3', '90', '205'],
          ['110', '135', '110.3', '103', '230'],
          ['160', '190', '160.3', '120', '300'],
          ['200', '237', '200.3', '125', '355'],
          ['250', '297', '250.3', '157', '410'],
          ['315', '373', '315.3', '152', '505'],
          ['400', '473', '400', '160', '601'],
          ['500', '590', '500', '175', '730']
        ],
        svgKey: 'efTee90'
      },

      // CATEGORÍA 4: EQUIPOS DE SOLDADURA HDPE
      {
        id: '4.1',
        category: 'cat4',
        categoryName: 'Equipos de Soldadura HDPE',
        name: 'Equipos de Termofusión Hidráulicos',
        shortDesc: 'Máquinas de soldadura a tope de 4 mordazas (Modelos M160 hasta M500).',
        fullDesc: 'Equipos hidráulicos completos para termofusión a tope de tuberías y accesorios HDPE/PP. Incluyen chasis alineador de 4 mordazas, central hidráulica con manómetro, refrentador eléctrico y placa calefactora recubierta en PTFE.',
        material: 'Chasis Aluminio / Acero · Placa PTFE',
        pressure: 'Rango de trabajo: 40 mm hasta 500 mm',
        dnRangeText: 'Modelos M160, M200, M250, M315, M355, M400, M500',
        dnTags: ['50', '63', '90', '110', '160', '200', '250', '315', '400', '500'],
        options: ['Modelo M160 (40 - 160 mm)', 'Modelo M200 (50 - 200 mm)', 'Modelo M250 (50 - 250 mm)', 'Modelo M315 (63 - 315 mm)', 'Modelo M355 (60 - 355 mm)', 'Modelo M400 (75 - 400 mm)', 'Modelo M500 (90 - 500 mm)'],
        norms: [
          'Soldadura a tope conforme a estándares DVS 2207-1 / ISO 21307',
          'Incluye juego completo de reducciones de mordazas',
          'Soporte técnico y puesta en marcha por AQUAWORKS S.R.L.'
        ],
        tableHeaders: ['Modelo', 'Rango de Trabajo (mm)', 'Sistema', 'Aplicación'],
        tableRows: [
          ['M160', '40 mm - 160 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP'],
          ['M200', '50 mm - 200 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP'],
          ['M250', '50 mm - 250 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP'],
          ['M315', '63 mm - 315 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP'],
          ['M355', '60 mm - 355 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP'],
          ['M400', '75 mm - 400 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP'],
          ['M500', '90 mm - 500 mm', 'Hidráulico 4 Mordazas', 'Tuberías y accesorios HDPE/PP']
        ],
        svgKey: 'buttFusionMachine'
      },
      {
        id: '4.2',
        category: 'cat4',
        categoryName: 'Equipos de Soldadura HDPE',
        name: 'Equipos de Electrofusión IWELD',
        shortDesc: 'Procesadores inteligentes IWELD con escáner láser (Modelos EF200, EF315, EF1000).',
        fullDesc: 'Equipos automáticos de electrofusión marca IWELD con lector de código de barras, compensación automática por temperatura ambiente, registro de trazabilidad de soldaduras y conectores de 4.7 mm.',
        material: 'Carcasa Industrial Reforzada · Control Digital',
        pressure: 'Rango de trabajo: 20 mm hasta 1000 mm',
        dnRangeText: 'Modelos EF200, EF315, EF1000',
        dnTags: ['32', '50', '63', '90', '110', '160', '200', '250', '315', '400', '500', '630', '800'],
        options: ['IWELD EF200 (20 - 200 mm)', 'IWELD EF315 (20 - 315 mm)', 'IWELD EF1000 (20 - 1000 mm)'],
        norms: [
          'Compatible con accesorios de electrofusión ISO 4427 (Pin 4.7 mm)',
          'Incluye escáner óptico de códigos de barras y raspador manual',
          'Control automático de voltaje y tiempo de fusión'
        ],
        tableHeaders: ['Modelo IWELD', 'Rango de Soldadura (mm)', 'Conectores', 'Accesorios Incluidos'],
        tableRows: [
          ['EF200', '20 mm - 200 mm', '4.7 mm', 'Escáner código de barras + Maleta'],
          ['EF315', '20 mm - 315 mm', '4.7 mm', 'Escáner código de barras + Maleta'],
          ['EF1000', '20 mm - 1000 mm', '4.7 mm', 'Escáner código de barras + Maleta']
        ],
        svgKey: 'electrofusionMachine'
      },
      {
        id: '4.3',
        category: 'cat4',
        categoryName: 'Equipos de Soldadura HDPE',
        name: 'Pistola de Extrusión y Cuña Caliente',
        shortDesc: 'Extrusoras manuales PEX (3-5 mm) y soldadoras de geomembrana SC (0.5-3.0 mm).',
        fullDesc: 'Línea especializada para impermeabilización minera, tanques, reservorios y fabricación plástica: Pistolas de extrusión manual (PEX-1, PEX-2, PEX-3) y máquinas de cuña caliente para geomembranas HDPE/LLDPE (SC1, SC2, SC3).',
        material: 'Aleación Aluminio / Acero Inox · Control Digital PID',
        pressure: 'Geomembranas 0.5-3.0 mm / Cordón 3-5 mm',
        dnRangeText: 'PEX-1, PEX-2, PEX-3 y SC1, SC2, SC3',
        dnTags: [],
        options: ['Pistola Extrusión PEX-1 (Cordón 3 mm)', 'Pistola Extrusión PEX-2 (Cordón 4 mm)', 'Pistola Extrusión PEX-3 (Cordón 5 mm)', 'Cuña Caliente SC1 (Geomembrana 0.5 - 1.5 mm)', 'Cuña Caliente SC2 (Geomembrana 0.5 - 2.0 mm)', 'Cuña Caliente SC3 (Geomembrana 0.75 - 3.0 mm)'],
        norms: [
          'Ideal para minería, relaveras, reservorios y biodigestores',
          'Control digital independiente de temperatura de aire y masa fundida',
          'Zapatas de teflón intercambiables según geometría de junta'
        ],
        tableHeaders: ['Tipo de Equipo', 'Modelo', 'Rango de Trabajo / Espesor'],
        tableRows: [
          ['Pistola de Extrusión', 'PEX-1', 'Cordón de soldadura 3 mm'],
          ['Pistola de Extrusión', 'PEX-2', 'Cordón de soldadura 4 mm'],
          ['Pistola de Extrusión', 'PEX-3', 'Cordón de soldadura 5 mm'],
          ['Cuña Caliente Geomembrana', 'SC1', 'Espesor lámina 0.5 mm - 1.5 mm'],
          ['Cuña Caliente Geomembrana', 'SC2', 'Espesor lámina 0.5 mm - 2.0 mm'],
          ['Cuña Caliente Geomembrana', 'SC3', 'Espesor lámina 0.75 mm - 3.0 mm']
        ],
        svgKey: 'extruderWedgeWelder'
      }
    ];
