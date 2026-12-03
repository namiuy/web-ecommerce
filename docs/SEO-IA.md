# SEO para IA (GEO): que las IA encuentren y recomienden nami.com.uy

Documento de traspaso. Última actualización: 2026-12-03.

## Objetivo

Que ChatGPT, Gemini, Perplexity, Claude y Copilot encuentren www.nami.com.uy y lo recomienden cuando alguien pregunta por radiadores, aire acondicionado o repuestos de enfriamiento en Uruguay.

## Diagnóstico inicial (antes de los cambios)

- La portada de `web-autoparts` (que sirve www.nami.com.uy) solo tenía el cartel "Estamos haciendo mejoras continuas…". No decía qué vende Nami, ni dónde está, ni tenía meta description.
- Las fichas de producto cargaban los datos solo en el navegador. Los rastreadores de IA, que no ejecutan JavaScript, veían una página vacía.
- No existían `robots.txt`, `sitemap.xml` ni `llms.txt`.
- No había datos estructurados (schema.org).
- Afuera del sitio casi no hay información sobre NAMI. Lo único que aparecía era un directorio de empresas con "NAMI Ltda., 1986, Cerro Largo 1518".

## Qué se hizo

### Repo `web` (rama `seo-ia`, todavía sin merge a `main`)

| Commit | Cambio |
|---|---|
| `8c5443e` | Portada con contenido real (qué vende, servicios, locales, preguntas frecuentes). Fichas de producto renderizadas en el servidor (`getServerSideProps`) con title, description, canonical y JSON-LD `Product` + `BreadcrumbList`. JSON-LD `AutoPartsStore`, `WebSite` y `FAQPage`. `robots.txt`, `llms.txt` y `sitemap.xml` dinámico. `<html lang="es-UY">`. |
| `bcb311b` | La URL del sitio sale de `NEXT_PUBLIC_SITE_URL`, porque Amplify solo pasa al SSR las variables `NEXT_PUBLIC_`. El valor por defecto es `https://www.nami.com.uy`. |
| `ca5a7cf` | El sitemap usa `GET /api/productos/codigos-publicos`. Si ese endpoint falla, vuelve a armar la lista buscando por tipo de producto. |
| `757911e` | La ficha muestra todos los vehículos compatibles (campo `vehicles` de la API), también en la meta description y en el JSON-LD (`isAccessoryOrSparePartFor`). |
| `41db735` | El `.gitignore` ahora ignora `.turbo` y `*.tsbuildinfo` (faltaba un salto de línea). |

Archivos clave:
- `apps/web-autoparts/lib/seo.ts`: datos del negocio, constructores de JSON-LD, `SITE_URL`.
- `apps/web-autoparts/lib/mappers/autopart.ts`: mapper del producto, compartido por la API route y el SSR.
- `apps/web-autoparts/pages/index.tsx`, `pages/productos/[id].tsx`, `pages/sitemap.xml.ts`, `pages/_document.tsx`.
- `apps/web-autoparts/public/robots.txt` y `public/llms.txt`.
- `packages/ui/components/Head.tsx`: ahora acepta `description`, `canonical`, `image`, `jsonLd` y `noindex`. Es compatible con lo anterior: `web-nami` también lo usa y no cambia nada para esa app.

### Repo `api_autoparts_v2` (rama `seo-ia`, todavía sin desplegar)

| Commit | Cambio |
|---|---|
| `927b966` | `GET /api/productos/codigos-publicos` devuelve `{ total, codigos }` con todos los productos públicos (mismo criterio que la ficha: activo, `Publico = 1`, `PrecioLista > 0`). Tiene caché en memoria de 1 hora. |
| `cc34eb0` | `buscar-codigo` agrega el campo `vehicles` (marca, modelo, motor, año) con todos los vehículos compatibles. Es un campo nuevo: los existentes no cambian. |

Verificación hecha: `tsc --noEmit` sin errores y `py_compile` correcto. **No se probó contra la base de datos ni con `next build`.**

## Pasos para publicar

1. **API:** desplegar la rama `seo-ia` (`scp` y reinicio según el CLAUDE.md de la API). Probar:
   - `curl https://api-autoparts-v2.nami.com.uy/api/productos/codigos-publicos`: `total` tiene que dar alrededor de 7.000.
   - `/api/productos/buscar-codigo/{código de un producto con varios modelos}`: tiene que traer la lista `vehicles`.
2. **Web local:** `cd apps/web-autoparts && npm run build && npm run dev`. Revisar `/`, `/robots.txt`, `/llms.txt`, `/sitemap.xml` y una ficha. Con "Ver código fuente" tienen que aparecer el código, el precio y `application/ld+json`.
3. **Web:** merge de `seo-ia` a `main`; Amplify despliega solo.
4. **Producción:** revisar `https://www.nami.com.uy/sitemap.xml` (miles de URLs) y una ficha con "Ver código fuente".

El orden entre API y web no importa: la web tiene respaldo si la API todavía no tiene los cambios.

## Pendientes

### Técnicos
- [ ] **Dominio canónico:** el código usa `https://www.nami.com.uy`, pero `next.config.js` enlaza a `https://nami.com.uy`. Elegir uno, redirigir el otro con un 301 y, si el elegido es sin `www`, cargar `NEXT_PUBLIC_SITE_URL` en Amplify.
- [ ] **Error en la configuración:** en `next.config.js` → `shippingMethods`, "Retiro en el comercio" dice *Joanicó 3256*, que es la dirección de Robotec, no la de Nami.
- [ ] **Título de la ficha:** usa el primer vehículo (`TipoProducto + marca + modelo`). Si el producto tiene muchos vehículos, evaluar un título más general.
- [ ] **Páginas de categoría indexables** (ejemplo: `/radiadores`, `/radiadores/chevrolet`). Hoy el buscador de `/productos` funciona solo en el navegador. Son las páginas que más responden preguntas del tipo "¿dónde compro un radiador para un Corsa?".
- [ ] **Agregar `lastmod` al sitemap** si la base tiene una fecha de modificación de los productos.
- [ ] **Páginas de los otros sitios** (`herramientas`, `clima`, `electrico`, que salen de `web-nami`): aplicar lo mismo (Head con descripción, JSON-LD, robots, llms, sitemap).

### Fuera del código
- [ ] **Google Search Console y Bing Webmaster Tools:** verificar el dominio y dar de alta `sitemap.xml`. Bing alimenta a ChatGPT y Copilot.
- [ ] **Google Business Profile** de los dos locales: datos iguales a los del sitio, fotos y pedir reseñas a los clientes.
- [ ] **Redes y directorios** con los mismos datos: nombre, dirección, teléfonos, horario y "desde 1986".
- [ ] **Medir:** cada mes, preguntarles a ChatGPT, Perplexity, Gemini y Claude cosas como "¿dónde compro un radiador para un Chevrolet Corsa en Montevideo?" y anotar si aparece Nami. En GA4, mirar el tráfico que viene de chatgpt.com, perplexity.ai, gemini.google.com y copilot.microsoft.com.

## Datos del negocio usados (confirmar)

- Empresa familiar, en el rubro desde 1986. Nació como distribuidora de Radiadores El Imán (Luis Panasco S.A.).
- Marcas que distribuye: Behr, Valeo, Visconde y Delphi.
- Locales: Bvar. Artigas 3397 casi Gral. Flores y Cerro Largo 1518 esquina Piedra Alta. Lunes a viernes de 8:00 a 12:30 y de 13:30 a 18:00.
- Envíos: Montevideo y Área Metropolitana a domicilio; interior por transporte.
- Precios en UYU con IVA incluido.

Las fuentes son `pages/empresa.tsx` y `next.config.js` (`branches`, `shippingMethods`). Los textos de la portada y de las preguntas frecuentes están en `apps/web-autoparts/pages/index.tsx`.

## Cómo seguir en Claude Code

Abrir Claude Code en la carpeta `web` (o en `namiuy/empresa` para tener la web y la API juntas) y pedir, por ejemplo:

> Leé docs/SEO-IA.md y seguí con los pendientes técnicos, empezando por las páginas de categoría indexables.
