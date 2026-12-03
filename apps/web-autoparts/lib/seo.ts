import getConfig from 'next/config'

/**
 * Datos y helpers de SEO / visibilidad para buscadores e IA (GEO).
 * Todo lo que se dice del negocio sale de pages/empresa.tsx y de next.config.js (branches, redes).
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nami.com.uy').replace(/\/$/, '')

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

export const BUSINESS_NAME = 'Nami Autopartes'

export const HOME_DESCRIPTION =
  'Repuestos de enfriamiento y aire acondicionado para vehículos en Montevideo desde 1986: radiadores, condensadores, compresores, electroventiladores, bombas de agua. Envíos a todo Uruguay.'

const getRuntime = () => {
  try {
    return getConfig()?.publicRuntimeConfig || {}
  } catch {
    return {}
  }
}

type Branch = {
  location: string
  address: string
  addressDetail?: string
  schedule?: string
  phone?: { number: number; text: string }[]
  whatsApp?: { number: number; text: string }
  position?: { lat: number; lng: number }
  mapUrl?: string
}

export const getBranches = (): Branch[] => getRuntime().branches || []

const sameAs = (): string[] => (getRuntime().socialNeworksItems || []).map((s: { href: string }) => s.href)

const toE164 = (n: number | string) => `+${String(n).replace(/^598(0)?/, '598')}`

const openingHours = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '12:30' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '13:30', closes: '18:00' },
]

/** Organization + un AutoPartsStore por sucursal. */
export const organizationJsonLd = () => {
  const branches = getBranches()
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoPartsStore',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS_NAME,
    legalName: 'NAMI Ltda.',
    url: SITE_URL,
    logo: absoluteUrl('/favicon-tools.ico'),
    description: HOME_DESCRIPTION,
    foundingDate: '1986',
    email: 'ventas@nami.com.uy',
    areaServed: { '@type': 'Country', name: 'Uruguay' },
    currenciesAccepted: 'UYU',
    knowsAbout: [
      'Radiadores',
      'Aire acondicionado automotor',
      'Sistemas de enfriamiento de motor',
      'Intercoolers',
      'Condensadores',
      'Electroventiladores',
      'Bombas de agua',
      'Inyección electrónica',
      'Herramientas de diagnóstico para talleres',
    ],
    brand: ['Behr', 'Valeo', 'Visconde', 'Delphi'].map(name => ({ '@type': 'Brand', name })),
    sameAs: sameAs(),
    department: branches.map((b, i) => ({
      '@type': 'AutoPartsStore',
      '@id': `${SITE_URL}/#sucursal-${i + 1}`,
      name: `${BUSINESS_NAME} – ${b.address}`,
      telephone: b.phone?.[0] ? toE164(b.phone[0].number) : undefined,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressLocality: b.location,
        addressRegion: 'Montevideo',
        addressCountry: 'UY',
      },
      geo: b.position ? { '@type': 'GeoCoordinates', latitude: b.position.lat, longitude: b.position.lng } : undefined,
      hasMap: b.mapUrl,
      openingHoursSpecification: openingHours,
    })),
  }
}

export const websiteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_NAME,
  inLanguage: 'es-UY',
  publisher: { '@id': `${SITE_URL}/#organization` },
})

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
})

/** Datos mínimos de un producto que se renderizan en el servidor. */
export type ProductSeo = {
  id: string
  name: string
  description: string
  image: string
  price: number
  category: string
  vehicleBrand: string
  applications: { brand: string; name: string; year: string; engine: string }[]
  supplier: string
}

export const productTitle = (p: ProductSeo) => `${p.name || p.category} – código ${p.id} | ${BUSINESS_NAME}`

const vehicleLabel = (a: ProductSeo['applications'][number]) => [a.brand, a.name, a.year].filter(Boolean).join(' ')

export const productDescription = (p: ProductSeo) => {
  const labels = Array.from(new Set(p.applications.map(vehicleLabel).filter(Boolean)))
  let vehicles = labels.slice(0, 3).join(', ')
  if (labels.length > 3) vehicles += ` y ${labels.length - 3} vehículos más`
  if (!vehicles) vehicles = p.vehicleBrand
  const parts = [
    `${p.category || 'Repuesto'}${vehicles ? ` para ${vehicles}` : ''}`,
    `código ${p.id}`,
    p.price > 0 ? `precio $ ${Math.round(p.price).toLocaleString('es-UY')} IVA incluido` : '',
    'Nami Autopartes, Montevideo. Envíos a todo Uruguay.',
  ].filter(Boolean)
  return parts.join(' · ')
}

export const productJsonLd = (p: ProductSeo) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  '@id': absoluteUrl(`/productos/${encodeURIComponent(p.id)}#product`),
  name: `${p.name || p.category} (${p.id})`,
  sku: p.id,
  mpn: p.id,
  description: productDescription(p),
  image: p.image ? [p.image] : undefined,
  category: p.category || undefined,
  brand: p.supplier ? { '@type': 'Brand', name: p.supplier } : undefined,
  isAccessoryOrSparePartFor: p.applications
    .filter(a => a.brand || a.name)
    .map(a => ({
      '@type': 'Vehicle',
      name: [a.brand, a.name].filter(Boolean).join(' '),
      brand: a.brand ? { '@type': 'Brand', name: a.brand } : undefined,
      model: a.name || undefined,
      vehicleModelDate: a.year || undefined,
      vehicleEngine: a.engine ? { '@type': 'EngineSpecification', name: a.engine } : undefined,
    })),
  offers:
    p.price > 0
      ? {
          '@type': 'Offer',
          url: absoluteUrl(`/productos/${encodeURIComponent(p.id)}`),
          price: Number(p.price).toFixed(2),
          priceCurrency: 'UYU',
          seller: { '@id': `${SITE_URL}/#organization` },
          areaServed: 'UY',
        }
      : undefined,
})

/** Convierte el producto mapeado (lib/mappers/autopart) a ProductSeo serializable. */
export const toProductSeo = (mapped: any): ProductSeo => ({
  id: String(mapped?.id || ''),
  name: String(mapped?.name || '').replace(/\s+/g, ' ').trim(),
  description: String(mapped?.description || ''),
  image: String(mapped?.image_url || ''),
  price: Number(mapped?.price) || 0,
  category: String(mapped?.category?.name || mapped?.product_type_name || ''),
  vehicleBrand: String(mapped?.brand?.name || ''),
  supplier: String(mapped?.supplier || '').trim(),
  applications: (mapped?.applications || []).map((a: any) => ({
    brand: String(a?.brand?.name || a?.brand || ''),
    name: String(a?.name || '').trim(),
    year: String(a?.year_range || ''),
    engine: String(a?.engine || ''),
  })),
})
