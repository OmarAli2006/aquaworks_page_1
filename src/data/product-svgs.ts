/**
 * Dibujos vectoriales técnicos del catálogo.
 * Se mantienen como strings SVG para renderizarse estáticamente en las tarjetas
 * y reutilizarse en la ficha técnica sin duplicar markup.
 */
export const SVGS = {
      gateValve: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="100" y1="8" x2="100" y2="152" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <line x1="25" y1="105" x2="175" y2="105" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <!-- Volante -->
          <rect x="62" y="16" width="76" height="6" rx="3" fill="#0B2545"/>
          <rect x="94" y="22" width="12" height="24" fill="#1363DF"/>
          <!-- Bonete y Cuerpo -->
          <path d="M78 46 H122 L130 68 H70 Z" fill="#E0F2FE" stroke="#0B2545" stroke-width="2"/>
          <rect x="52" y="68" width="96" height="74" rx="4" fill="#F8FAFC" stroke="#0B2545" stroke-width="2"/>
          <!-- Bridas laterales -->
          <rect x="42" y="62" width="10" height="86" rx="2" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <rect x="148" y="62" width="10" height="86" rx="2" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <!-- Cuña EPDM -->
          <path d="M90 76 H110 L106 132 H94 Z" fill="#0B2545"/>
          <text x="100" y="156" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">PN10/16 · EN1092-2</text>
        </svg>`,
      flangeAdaptorRestrained: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="20" y1="80" x2="180" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <!-- Brida -->
          <rect x="42" y="30" width="14" height="100" rx="2" fill="#1363DF" stroke="#0B2545" stroke-width="2"/>
          <!-- Cuerpo FFD -->
          <path d="M56 46 H125 L142 36 V124 L125 114 H56 Z" fill="#E0F2FE" stroke="#0B2545" stroke-width="2"/>
          <!-- Contrabrida y Anillo Latón -->
          <rect x="142" y="34" width="12" height="92" rx="2" fill="#0B2545"/>
          <polygon points="128,44 140,40 140,54 128,54" fill="#F59E0B"/>
          <polygon points="128,116 140,120 140,106 128,106" fill="#F59E0B"/>
          <!-- Pernos -->
          <line x1="120" y1="40" x2="162" y2="40" stroke="#0B2545" stroke-width="3"/>
          <line x1="120" y1="120" x2="162" y2="120" stroke="#0B2545" stroke-width="3"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">AUTOBLOCANTE HDPE</text>
        </svg>`,
      universalCouplingRestrained: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="15" y1="80" x2="185" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <!-- Cuerpo Central -->
          <rect x="52" y="42" width="96" height="76" rx="6" fill="#E0F2FE" stroke="#0B2545" stroke-width="2"/>
          <!-- Contrabridas Izq/Der -->
          <rect x="38" y="34" width="14" height="92" rx="2" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <rect x="148" y="34" width="14" height="92" rx="2" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <!-- Anillos dentados -->
          <rect x="52" y="42" width="8" height="12" fill="#F59E0B"/>
          <rect x="52" y="106" width="8" height="12" fill="#F59E0B"/>
          <rect x="140" y="42" width="8" height="12" fill="#F59E0B"/>
          <rect x="140" y="106" width="8" height="12" fill="#F59E0B"/>
          <!-- Pernos -->
          <line x1="30" y1="40" x2="72" y2="40" stroke="#0B2545" stroke-width="2.8"/>
          <line x1="128" y1="40" x2="170" y2="40" stroke="#0B2545" stroke-width="2.8"/>
          <line x1="30" y1="120" x2="72" y2="120" stroke="#0B2545" stroke-width="2.8"/>
          <line x1="128" y1="120" x2="170" y2="120" stroke="#0B2545" stroke-width="2.8"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">UNIÓN UNIVERSAL FFD</text>
        </svg>`,
      universalFlangeAdaptor: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="20" y1="80" x2="180" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <rect x="44" y="28" width="14" height="104" rx="2" fill="#1363DF" stroke="#0B2545" stroke-width="2"/>
          <path d="M58 46 H132 V114 H58 Z" fill="#F8FAFC" stroke="#0B2545" stroke-width="2"/>
          <rect x="132" y="34" width="12" height="92" rx="2" fill="#0B2545"/>
          <!-- Espárragos pasantes -->
          <line x1="36" y1="38" x2="154" y2="38" stroke="#0B2545" stroke-width="3"/>
          <line x1="36" y1="122" x2="154" y2="122" stroke="#0B2545" stroke-width="3"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">PVC / HDPE / GALV</text>
        </svg>`,
      steelFlange: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <!-- Vista Frontal -->
          <circle cx="72" cy="80" r="46" fill="#E2E8F0" stroke="#0B2545" stroke-width="2"/>
          <circle cx="72" cy="80" r="26" fill="#FFFFFF" stroke="#0B2545" stroke-width="2"/>
          <circle cx="72" cy="80" r="36" fill="none" stroke="#1363DF" stroke-width="1" stroke-dasharray="4 3"/>
          <circle cx="72" cy="44" r="3.5" fill="#0B2545"/><circle cx="72" cy="116" r="3.5" fill="#0B2545"/>
          <circle cx="36" cy="80" r="3.5" fill="#0B2545"/><circle cx="108" cy="80" r="3.5" fill="#0B2545"/>
          <circle cx="47" cy="55" r="3.5" fill="#0B2545"/><circle cx="97" cy="105" r="3.5" fill="#0B2545"/>
          <circle cx="97" cy="55" r="3.5" fill="#0B2545"/><circle cx="47" cy="105" r="3.5" fill="#0B2545"/>
          <!-- Corte Lateral -->
          <rect x="142" y="34" width="16" height="20" fill="#94A3B8" stroke="#0B2545" stroke-width="1.8"/>
          <rect x="142" y="106" width="16" height="20" fill="#94A3B8" stroke="#0B2545" stroke-width="1.8"/>
          <line x1="150" y1="26" x2="150" y2="134" stroke="#1363DF" stroke-width="1" stroke-dasharray="4 2"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">ACERO ZINCADO PN10/16</text>
        </svg>`,
      stubEnd: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="25" y1="80" x2="175" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <!-- Cuello y Valona HDPE -->
          <path d="M55 30 H72 V48 H155 V112 H72 V130 H55 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <rect x="55" y="58" width="100" height="44" fill="#F8FAFC"/>
          <line x1="55" y1="58" x2="155" y2="58" stroke="#0B2545" stroke-width="1.5"/>
          <line x1="55" y1="102" x2="155" y2="102" stroke="#0B2545" stroke-width="1.5"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">PE100 · ISO 4427-2</text>
        </svg>`,
      elbow90: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <path d="M55 30 H95 V75 C95 88 105 95 118 95 H155 V135 H110 C75 135 55 115 55 80 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <path d="M75 30 V78 C75 102 90 115 114 115 H155" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="100" y="150" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">CODO 90° PE100</text>
        </svg>`,
      tee90: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <path d="M35 45 H165 V82 H118 V130 H82 V82 H35 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <line x1="25" y1="63" x2="175" y2="63" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="6 3"/>
          <line x1="100" y1="63" x2="100" y2="138" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="6 3"/>
          <text x="100" y="152" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">TEE 90° IGUAL PE100</text>
        </svg>`,
      concentricReducer: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="20" y1="80" x2="180" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <path d="M40 58 H82 L114 38 H160 V122 H114 L82 102 H40 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <text x="60" y="50" font-size="8" font-family="monospace" fill="#0B2545">dn1</text>
          <text x="138" y="32" font-size="8" font-family="monospace" fill="#0B2545">dn</text>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">REDUCCIÓN CONCÉNTRICA</text>
        </svg>`,
      reducingTee: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <path d="M35 42 H165 V82 H112 V130 H88 V82 H35 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <line x1="25" y1="62" x2="175" y2="62" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="6 3"/>
          <line x1="100" y1="62" x2="100" y2="138" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="6 3"/>
          <text x="100" y="152" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">TEE REDUCCIÓN dn x dn1</text>
        </svg>`,
      elbow45: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <path d="M45 92 H92 L125 58 L150 83 L108 125 H45 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <path d="M38 108 H100 L142 66" fill="none" stroke="#38BDF8" stroke-width="1.4" stroke-dasharray="5 3"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">CODO 45° PE100</text>
        </svg>`,
      endCap: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="30" y1="80" x2="170" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <path d="M55 45 H125 C145 45 152 62 152 80 C152 98 145 115 125 115 H55 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">TAPÓN FINAL PE100</text>
        </svg>`,
      ppSteelFlange: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <circle cx="72" cy="80" r="46" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <circle cx="72" cy="80" r="36" fill="none" stroke="#94A3B8" stroke-width="4"/>
          <circle cx="72" cy="80" r="26" fill="#FFFFFF" stroke="#0B2545" stroke-width="2"/>
          <circle cx="72" cy="43" r="3.5" fill="#FFF"/><circle cx="72" cy="117" r="3.5" fill="#FFF"/>
          <circle cx="35" cy="80" r="3.5" fill="#FFF"/><circle cx="109" cy="80" r="3.5" fill="#FFF"/>
          <rect x="140" y="34" width="18" height="22" rx="2" fill="#1E293B" stroke="#0B2545" stroke-width="1.5"/>
          <rect x="144" y="38" width="10" height="14" fill="#CBD5E1"/>
          <rect x="140" y="104" width="18" height="22" rx="2" fill="#1E293B" stroke="#0B2545" stroke-width="1.5"/>
          <rect x="144" y="108" width="10" height="14" fill="#CBD5E1"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">ALMA ACERO + REV. PP</text>
        </svg>`,
      epdmGasket: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <circle cx="100" cy="76" r="48" fill="#0F172A" stroke="#1363DF" stroke-width="2"/>
          <circle cx="100" cy="76" r="27" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
          <circle cx="100" cy="76" r="38" fill="none" stroke="#64748B" stroke-width="1.5" stroke-dasharray="3 3"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">EPDM -45°C A 150°C</text>
        </svg>`,
      efCoupler: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="25" y1="80" x2="175" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <rect x="45" y="45" width="110" height="70" rx="4" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <!-- Bornes 4.7mm -->
          <rect x="65" y="33" width="12" height="12" fill="#0B2545"/>
          <rect x="123" y="33" width="12" height="12" fill="#0B2545"/>
          <!-- Resistencias internas -->
          <line x1="52" y1="53" x2="92" y2="53" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="108" y1="53" x2="148" y2="53" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="52" y1="107" x2="92" y2="107" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="108" y1="107" x2="148" y2="107" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">ELECTROFUSIÓN PIN 4.7mm</text>
        </svg>`,
      efFlangeAdaptor: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <line x1="25" y1="80" x2="175" y2="80" stroke="#1363DF" stroke-width="1" stroke-dasharray="6 3"/>
          <path d="M55 30 H74 V46 H148 V114 H74 V130 H55 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <rect x="115" y="34" width="12" height="12" fill="#0B2545"/>
          <line x1="85" y1="54" x2="140" y2="54" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="85" y1="106" x2="140" y2="106" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 2"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">PORTABRIDA EF 4.7mm</text>
        </svg>`,
      efElbow90: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <path d="M52 28 H98 V72 C98 85 108 92 120 92 H158 V136 H112 C74 136 52 114 52 78 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <rect x="40" y="42" width="12" height="10" fill="#0B2545"/>
          <rect x="132" y="136" width="10" height="12" fill="#0B2545"/>
          <text x="100" y="155" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">CODO 90° EF 4.7mm</text>
        </svg>`,
      efTee90: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <path d="M35 42 H165 V82 H120 V128 H80 V82 H35 Z" fill="#1E293B" stroke="#0B2545" stroke-width="2"/>
          <rect x="48" y="30" width="10" height="12" fill="#0B2545"/>
          <rect x="142" y="30" width="10" height="12" fill="#0B2545"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">TEE 90° EF 4.7mm</text>
        </svg>`,
      buttFusionMachine: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <!-- Bastidor hidráulico -->
          <rect x="25" y="112" width="150" height="12" rx="2" fill="#0B2545"/>
          <line x1="35" y1="75" x2="165" y2="75" stroke="#64748B" stroke-width="4"/>
          <!-- Mordazas -->
          <rect x="40" y="44" width="14" height="68" rx="3" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <rect x="68" y="44" width="14" height="68" rx="3" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <rect x="118" y="44" width="14" height="68" rx="3" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <rect x="146" y="44" width="14" height="68" rx="3" fill="#1363DF" stroke="#0B2545" stroke-width="1.8"/>
          <!-- Placa calefactora -->
          <rect x="96" y="38" width="8" height="74" rx="2" fill="#F59E0B"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">TERMOFUSIÓN M160–M500</text>
        </svg>`,
      electrofusionMachine: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <!-- Unidad IWELD -->
          <rect x="52" y="34" width="96" height="86" rx="8" fill="#F59E0B" stroke="#0B2545" stroke-width="2"/>
          <rect x="64" y="46" width="72" height="24" rx="3" fill="#0B2545"/>
          <rect x="68" y="50" width="64" height="16" fill="#38BDF8" fill-opacity="0.3"/>
          <!-- Teclado y cables -->
          <rect x="66" y="78" width="32" height="30" rx="3" fill="#E2E8F0"/>
          <circle cx="122" cy="92" r="10" fill="#0B2545"/>
          <path d="M52 95 H28 V124" fill="none" stroke="#0B2545" stroke-width="3"/>
          <path d="M148 95 H172 V124" fill="none" stroke="#0B2545" stroke-width="3"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">IWELD EF200–EF1000</text>
        </svg>`,
      extruderWedgeWelder: `
        <svg viewBox="0 0 200 160" class="w-full h-full">
          <!-- Cuerpo Extrusora / Cuña -->
          <rect x="55" y="45" width="75" height="44" rx="6" fill="#1363DF" stroke="#0B2545" stroke-width="2"/>
          <path d="M130 58 L168 72 L130 82 Z" fill="#F59E0B" stroke="#0B2545" stroke-width="1.8"/>
          <path d="M62 45 V30 H92" fill="none" stroke="#0B2545" stroke-width="5" stroke-linecap="round"/>
          <circle cx="78" cy="104" r="12" fill="#0B2545"/>
          <circle cx="115" cy="104" r="12" fill="#0B2545"/>
          <text x="100" y="148" font-size="8" font-family="monospace" fill="#475569" text-anchor="middle">EXTRUSIÓN PEX / CUÑA SC</text>
        </svg>`
    } as const;
