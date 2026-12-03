import { useRouter } from 'next/router';
import { NextPage } from 'next';
import { Head } from 'ui';
import { AutopartsTemplate } from '../../components/AutopartsTemplate';
import { NavBar } from '../../components';
import { getAutopartPropsFromRouter } from 'shared';
import { BusquedaTotalSearch } from '../../components/busqueda-total';
import { absoluteUrl } from '../../lib/seo';

const SEO = {
  title: 'Buscar repuestos de radiadores y aire acondicionado por vehículo | Nami Autopartes',
  description:
    'Buscá radiadores, condensadores, compresores, intercoolers y más por texto, código o marca y modelo de tu vehículo. Precios con IVA y envíos a todo Uruguay.',
  canonical: absoluteUrl('/productos'),
};

const AutopartsPage: NextPage = () => {
  const { query, isReady } = useRouter();

  if (!isReady) {
    return (
      <>
        <Head {...SEO} />
        <NavBar />
      </>
    );
  }

  const props = getAutopartPropsFromRouter(query);
  const hasDimsParams = !!props?.dims;

  return (
    <>
      <Head {...SEO} />
      <NavBar />
      {hasDimsParams ? <AutopartsTemplate {...props} /> : <BusquedaTotalSearch />}
    </>
  );
};

export default AutopartsPage;
