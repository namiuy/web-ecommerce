import { NextPage } from 'next';
import { ContactTemplate, GaPage, Head } from 'ui';
import { absoluteUrl, organizationJsonLd } from '../lib/seo';
import { NavBar } from '../components';

const ContactPage: NextPage = () => (
  <GaPage page="Contact">
    <>
      <Head
        title="Contacto | Nami Autopartes – Montevideo"
        description="Locales en Bvar. Artigas 3397 y Cerro Largo 1518, Montevideo. Lunes a viernes de 8:00 a 12:30 y de 13:30 a 18:00. Teléfono, WhatsApp y ventas@nami.com.uy."
        canonical={absoluteUrl('/contacto')}
        jsonLd={organizationJsonLd()}
      />
      <NavBar fixed />
      <ContactTemplate />
    </>
  </GaPage>
);

export default ContactPage;
