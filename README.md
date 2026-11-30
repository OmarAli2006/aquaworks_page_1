# AQUAWORKS S.R.L. — Catálogo Técnico 2026

Sitio estático construido con Astro 6 + Tailwind CSS 4, pensado para desplegarse en Vercel. Unifica la página principal y el catálogo completo de 21 productos en una sola experiencia: filtros, fichas técnicas, cotización por WhatsApp/email y formularios de servicios de termofusión y electrofusión.

## Comandos

```bash
npm install
npm run dev      # desarrollo
npm run check    # validación Astro/TypeScript
npm run build    # genera dist/
npm run preview  # previsualiza dist/
```

## Despliegue en Vercel

1. Importar el repositorio en Vercel. El proyecto ya incluye `vercel.json` con:
   - framework: Astro
   - build: `npm run build`
   - salida: `dist`
2. Definir `SITE_URL` con el dominio final, por ejemplo `https://aquaworks.com.bo`.
   Si no se define, se usa ese mismo dominio como fallback.
3. El sitio es 100 % estático: no requiere funciones serverless ni base de datos.

## Estructura

- `src/data/catalog.ts`: fuente única de los 21 productos, tablas, normas y opciones.
- `src/data/product-svgs.ts`: dibujos técnicos SVG reutilizados en tarjetas y fichas.
- `src/data/services.ts`: metadatos y campos de los servicios de fusión.
- `src/components/`: Header, Hero, Catalog, ProductCard, CatalogModal, QuoteDrawer, Services, ServiceCard, Sectors, Standards y Footer.
- `src/scripts/`: filtros, ficha técnica, cotización persistida en localStorage y formularios.
- `src/layouts/Layout.astro`: SEO, Open Graph, JSON-LD, fuentes self-hosted y contenedor de avisos.
- `public/`: favicon, apple-touch-icon, OG image y manifest.
- `src/pages/robots.txt.ts`: robots + sitemap.

## Criterios de contenido aplicados

- Se conservaron los 21 productos y sus tablas del catálogo original.
- Se corrigieron identificadores y normas detectadas en la revisión:
  - `GSJ500-7` → `GJS 500-7`
  - `GJS400-15` → `GJS 400-15`
  - Norma de accesorios HDPE → `ISO 4427-3`
  - Dimensiones de brida `405/460` → `400/455`
  - Formato de presión `PN` unificado.
- **Validación pendiente:** las tablas dimensionales se mantienen tal como fueron suministradas. Antes de una revisión comercial, validar con fabricante las medidas `H1/H2` de reducciones y las perforaciones de bridas. La nota también está documentada en `src/data/catalog.ts`.

## Pruebas realizadas

- `npm run check`: 0 errores.
- `npm run build`: build estático correcto, sitemap y robots generados.
- Pruebas de integración en navegador (29/29): render de 21 tarjetas, filtros por categoría/búsqueda, estado sin resultados, ficha técnica, cierre con ESC, foco del modal, alta de producto, persistencia en localStorage, drawer de cotización, alta de servicio y menú móvil.

## Archivos HTML originales

Los dos HTML originales se conservan fuera del proyecto en:

`/home/omar/Documentos/aquaworks_html_export/`

Allí también se copia el `index.html` final generado. El proyecto ya no contiene los HTML heredados en la raíz; `dist/index.html` es el artefacto de build.

## Notas

- El catálogo principal original no incluía el JavaScript del catálogo; los datos completos se recuperaron de la copia funcional y se unificaron en `src/data/catalog.ts`.
- Los precios no se muestran: la cotización se confirma por WhatsApp/email, tal como en el material original.
- Las fuentes Inter y Plus Jakarta Sans se sirven localmente desde Fontsource.
