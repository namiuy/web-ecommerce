import { GaPage, Head, Box } from 'ui';
import { NavBar, Footer } from '../../components';
import { useRouter } from 'next/router';
import { GetServerSideProps, NextPage } from 'next';
import { getCartEnabled } from 'shared';
import { Autopart } from 'shared/entities/autopart';
import { AutopartDetailTemplate } from '../../components/AutopartDetailTemplate';
import { getProductByCode } from '../../lib/services/product.service';
import { mapAutopartToProduct } from '../../lib/mappers/autopart';
import {
  ProductSeo,
  absoluteUrl,
  breadcrumbJsonLd,
  productDescription,
  productJsonLd,
  productTitle,
  toProductSeo,
} from '../../lib/seo';

const cartEnabled = getCartEnabled();

type Props = {
  product: Autopart | null;
  seo: ProductSeo | null;
};

const AutopartDetailPage: NextPage<Props> = ({ product, seo }) => {
  const router = useRouter();
  const id = router.query?.id?.toString();

  if (!id) {
    return <></>;
  }

  const path = `/productos/${encodeURIComponent(id)}`;

  return (
    <GaPage page="ProductDetail">
      <>
        <Box>
          {seo ? (
            <Head
              title={productTitle(seo)}
              description={productDescription(seo)}
              canonical={absoluteUrl(path)}
              image={seo.image || undefined}
              jsonLd={[
                productJsonLd(seo),
                breadcrumbJsonLd([
                  { name: 'Inicio', path: '/' },
                  { name: 'Productos', path: '/productos' },
                  { name: `${seo.category || 'Repuesto'} ${seo.id}`, path },
                ]),
              ]}
            />
          ) : (
            <Head canonical={absoluteUrl(path)} />
          )}
          <NavBar />
          <AutopartDetailTemplate
            id={id}
            initialData={product || undefined}
            actions={cartEnabled ? ['add_to_cart'] : ['whatsapp_request']}
          />
        </Box>
        <Footer />
      </>
    </GaPage>
  );
};

export const getServerSideProps: GetServerSideProps<Props> = async ({ params, res }) => {
  const id = params?.id?.toString();
  if (!id) return { notFound: true };

  try {
    const raw = await getProductByCode(id);
    if (!raw || (Array.isArray(raw) && raw.length === 0)) return { notFound: true };
    const mapped = mapAutopartToProduct(Array.isArray(raw) ? raw[0] : raw);
    // JSON round-trip: getServerSideProps sólo acepta valores serializables (created_at es Date)
    const product = JSON.parse(JSON.stringify(mapped)) as Autopart;
    // Cache en el CDN: 1 hora, sirviendo la versión vieja mientras se regenera
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return { props: { product, seo: toProductSeo(mapped) } };
  } catch (error: any) {
    if (error?.status === 404) return { notFound: true };
    // Si el backend falla, la página sigue funcionando como antes (carga en el navegador)
    console.error('[productos/[id]] SSR fetch failed', error?.message);
    return { props: { product: null, seo: null } };
  }
};

export default AutopartDetailPage;
