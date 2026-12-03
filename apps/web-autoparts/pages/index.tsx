import { Box, Container, Head, Text, GaPage } from 'ui';
import { Heading, SimpleGrid, Link, UnorderedList, ListItem } from '@chakra-ui/react';
import { NavBar, Footer } from '../components';
import { NextPage } from 'next';
import {
  HOME_DESCRIPTION,
  SITE_URL,
  getBranches,
  organizationJsonLd,
  websiteJsonLd,
  faqJsonLd,
} from '../lib/seo';

const MejoraBanner = () => (
  <Box
    bg="linear-gradient(135deg, #1a365d 0%, #2a4365 50%, #2c5282 100%)"
    color="white"
    py={{ base: '1.5rem', md: '2rem' }}
    px={{ base: '1.5rem', md: '3rem' }}
    borderRadius="lg"
    textAlign="center"
    mx={{ base: '1rem', md: '2rem' }}
    mt="1rem"
  >
    <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold" mb="0.5rem">
      Estamos haciendo mejoras continuas todos los dias
    </Text>
    <Text fontSize={{ base: 'sm', md: 'md' }} opacity={0.9}>
      Si encuentra alguna dificultad le agradecemos nos avise a{' '}
      <Box as="a" href="mailto:ventas@nami.com.uy" color="cyan.200" fontWeight="bold" textDecoration="underline">
        ventas@nami.com.uy
      </Box>
    </Text>
  </Box>
);

const PRODUCT_LINES = [
  'Radiadores de agua y de aceite',
  'Intercoolers',
  'Condensadores y compresores de aire acondicionado',
  'Electroventiladores y viscosos',
  'Bombas de agua',
  'Insumos de inyección electrónica',
  'Herramientas de diagnóstico y equipamiento para talleres',
];

const FAQS = [
  {
    q: '¿Qué vende Nami Autopartes?',
    a: 'Repuestos para sistemas de enfriamiento y aire acondicionado de vehículos livianos y pesados: radiadores, intercoolers, condensadores, compresores, electroventiladores, viscosos, bombas de agua y radiadores de aceite, además de insumos de inyección electrónica y herramientas de diagnóstico para talleres.',
  },
  {
    q: '¿Dónde está Nami Autopartes?',
    a: 'Tenemos dos locales en Montevideo: Bvar. Artigas 3397 casi Gral. Flores, y Cerro Largo 1518 esquina Piedra Alta. Atendemos de lunes a viernes de 8:00 a 12:30 y de 13:30 a 18:00.',
  },
  {
    q: '¿Hacen envíos?',
    a: 'Sí. Enviamos a domicilio en Montevideo y Área Metropolitana, y al interior del país por la empresa de transporte que el cliente indique.',
  },
  {
    q: '¿Cómo encuentro el repuesto para mi vehículo?',
    a: 'En la sección Productos se puede buscar por texto, por código del repuesto, o eligiendo tipo de producto, marca y modelo del vehículo. También se puede consultar por WhatsApp.',
  },
  {
    q: '¿Los precios incluyen IVA?',
    a: 'Sí, los precios publicados están en pesos uruguayos e incluyen IVA.',
  },
  {
    q: '¿Qué marcas trabajan?',
    a: 'Somos representantes y distribuidores de marcas como Behr, Valeo, Visconde y Delphi, entre otras.',
  },
];

const HomePage: NextPage = () => {
  const branches = getBranches();
  return (
    <GaPage page="Home">
      <>
        <Head
          title="Nami Autopartes | Radiadores, aire acondicionado y repuestos de enfriamiento en Montevideo"
          description={HOME_DESCRIPTION}
          canonical={`${SITE_URL}/`}
          jsonLd={[organizationJsonLd(), websiteJsonLd(), faqJsonLd(FAQS)]}
        />
        <NavBar />
        <Container p="0" mb="2rem">
          <Box as="section" mx={{ base: '1rem', md: '2rem' }} mt="2rem">
            <Heading as="h1" size="lg" mb="1rem">
              Nami Autopartes: radiadores, aire acondicionado y repuestos de enfriamiento para vehículos en Montevideo
            </Heading>
            <Text mb="1rem">
              Desde 1986 vendemos y reparamos repuestos de sistemas de enfriamiento y aire acondicionado para vehículos livianos y pesados. Somos una
              empresa familiar uruguaya que nació como distribuidora de Radiadores El Imán y hoy representa y distribuye marcas como Behr, Valeo,
              Visconde y Delphi. Hacemos envíos a todo Uruguay.
            </Text>
            <Link href="/productos" color="blue.600" fontWeight="bold">
              Buscar repuestos por vehículo, código o tipo de producto →
            </Link>
          </Box>

          <Box as="section" mx={{ base: '1rem', md: '2rem' }} mt="2rem">
            <Heading as="h2" size="md" mb="0.75rem">
              Qué vendemos
            </Heading>
            <UnorderedList spacing="0.25rem">
              {PRODUCT_LINES.map(line => (
                <ListItem key={line}>{line}</ListItem>
              ))}
            </UnorderedList>
          </Box>

          <Box as="section" mx={{ base: '1rem', md: '2rem' }} mt="2rem">
            <Heading as="h2" size="md" mb="0.75rem">
              Servicios
            </Heading>
            <UnorderedList spacing="0.25rem">
              <ListItem>Reparación y mantenimiento de radiadores y sistemas de enfriamiento.</ListItem>
              <ListItem>Instalación de aire acondicionado en vehículos 0 km y reparación de equipos.</ListItem>
              <ListItem>Servicio postventa de equipamiento para talleres: elevadores, scanners, balanceadoras y alineadoras.</ListItem>
            </UnorderedList>
          </Box>

          <Box as="section" mx={{ base: '1rem', md: '2rem' }} mt="2rem">
            <Heading as="h2" size="md" mb="0.75rem">
              Locales en Montevideo
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing="1rem">
              {branches.map(b => (
                <Box key={b.address} as="address" fontStyle="normal" p="1rem" borderWidth="1px" borderRadius="md">
                  <Text fontWeight="bold">
                    {b.address}
                    {b.addressDetail ? `, ${b.addressDetail}` : ''} – {b.location}
                  </Text>
                  {b.schedule && <Text>{b.schedule}</Text>}
                  {b.phone && b.phone.length > 0 && <Text>Teléfono: {b.phone.map(p => p.text).join(' / ')}</Text>}
                  {b.whatsApp && <Text>WhatsApp: {b.whatsApp.text}</Text>}
                </Box>
              ))}
            </SimpleGrid>
            <Text mt="0.75rem">
              Correo: <Link href="mailto:ventas@nami.com.uy">ventas@nami.com.uy</Link>
            </Text>
          </Box>

          <Box as="section" mx={{ base: '1rem', md: '2rem' }} mt="2rem">
            <Heading as="h2" size="md" mb="0.75rem">
              Preguntas frecuentes
            </Heading>
            {FAQS.map(f => (
              <Box key={f.q} mb="1rem">
                <Heading as="h3" size="sm" mb="0.25rem">
                  {f.q}
                </Heading>
                <Text>{f.a}</Text>
              </Box>
            ))}
          </Box>

          <MejoraBanner />
        </Container>
        <Footer />
      </>
    </GaPage>
  );
};

export default HomePage;
