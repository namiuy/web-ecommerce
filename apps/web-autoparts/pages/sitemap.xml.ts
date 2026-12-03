import { GetServerSideProps } from 'next';
import { getProductTypes, getPublicCodes, searchProducts } from '../lib/services/product.service';
import { SITE_URL } from '../lib/seo';

/**
 * Sitemap dinámico: páginas fijas + fichas de producto.
 * Usa GET /api/productos/codigos-publicos de api_autoparts_v2 (todo el catálogo público en una consulta).
 * Si ese endpoint no responde (p. ej. todavía no desplegado), cae a una búsqueda por tipo de producto.
 * Se cachea 24 h en el CDN para no golpear el backend.
 */

const STATIC_PATHS = ['/', '/productos', '/empresa', '/contacto'];
const MAX_PRODUCTS = 45000; // el límite de un sitemap es 50.000 URLs
const PER_TYPE_LIMIT = 1000;

const xmlEscape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const DEADLINE_MS = 20000; // límite total para no exceder el timeout de la función SSR
const CONCURRENCY = 5;

const withTimeout = <T,>(p: Promise<T>, ms: number): Promise<T> =>
  Promise.race([p, new Promise<T>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);

const getProductCodesBySearch = async (): Promise<string[]> => {
  const codes = new Set<string>();
  const started = Date.now();
  try {
    const types = ((await withTimeout(getProductTypes(), 8000)) || []).map(String);
    for (let i = 0; i < types.length && codes.size < MAX_PRODUCTS; i += CONCURRENCY) {
      const remaining = DEADLINE_MS - (Date.now() - started);
      if (remaining <= 1000) break;
      const batch = types.slice(i, i + CONCURRENCY);
      const results = await Promise.allSettled(batch.map(t => withTimeout(searchProducts(t, PER_TYPE_LIMIT), remaining)));
      for (const r of results) {
        if (r.status !== 'fulfilled' || !Array.isArray(r.value)) continue;
        for (const item of r.value) {
          const code = (item?.code || item?.Codigo || '').toString().trim();
          if (code) codes.add(code);
        }
      }
    }
  } catch (e: any) {
    console.error('[sitemap] product listing failed', e?.message);
  }
  return Array.from(codes).slice(0, MAX_PRODUCTS);
};

const getProductCodes = async (): Promise<string[]> => {
  try {
    const res = await getPublicCodes();
    const codes = (res?.codigos || []).map(c => String(c).trim()).filter(Boolean);
    if (codes.length > 0) return Array.from(new Set(codes)).slice(0, MAX_PRODUCTS);
  } catch (e: any) {
    console.error('[sitemap] codigos-publicos failed, using search fallback', e?.message);
  }
  return getProductCodesBySearch();
};

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const codes = await getProductCodes();
  const urls = [
    ...STATIC_PATHS.map(p => `${SITE_URL}${p}`),
    ...codes.map(c => `${SITE_URL}/productos/${encodeURIComponent(c)}`),
  ];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => `  <url><loc>${xmlEscape(u)}</loc></url>`).join('\n') +
    '\n</urlset>\n';

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.write(body);
  res.end();
  return { props: {} };
};

const Sitemap = () => null;
export default Sitemap;
