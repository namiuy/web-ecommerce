import HeadNext from 'next/head';
import getConfig from 'next/config';

const {
  publicRuntimeConfig: { appName },
} = getConfig();

type Props = {
  title?: string;
  /** Meta description: texto corto (≈150-160 caracteres) que resume la página para buscadores e IA. */
  description?: string;
  /** URL canónica absoluta de la página. */
  canonical?: string;
  /** Imagen para compartir (Open Graph). */
  image?: string;
  /** Datos estructurados schema.org (uno o varios objetos JSON-LD). */
  jsonLd?: object | object[];
  /** Evita que la página se indexe (carrito, perfil, etc.). */
  noindex?: boolean;
};

export const Head = ({ title, description, canonical, image, jsonLd, noindex }: Props) => {
  if (!title) {
    title = appName;
  }
  const jsonLdItems = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  return (
    <HeadNext>
      <title>{title}</title>
      <link rel="icon" href="/favicon.ico" />
      {description && <meta name="description" content={description} key="description" />}
      {canonical && <link rel="canonical" href={canonical} key="canonical" />}
      {noindex && <meta name="robots" content="noindex, follow" key="robots" />}
      <meta property="og:type" content="website" key="og:type" />
      <meta property="og:locale" content="es_UY" key="og:locale" />
      {appName && <meta property="og:site_name" content={appName} key="og:site_name" />}
      <meta property="og:title" content={title} key="og:title" />
      {description && <meta property="og:description" content={description} key="og:description" />}
      {canonical && <meta property="og:url" content={canonical} key="og:url" />}
      {image && <meta property="og:image" content={image} key="og:image" />}
      {jsonLdItems.map((item, i) => (
        <script
          key={`jsonld-${i}`}
          type="application/ld+json"
          // JSON.stringify + escape de "<" para que el contenido no pueda cerrar la etiqueta <script>
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </HeadNext>
  );
};
